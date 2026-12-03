import { readFileSync, existsSync } from "node:fs";
import { initializeApp } from "firebase/app";
import { getFirestore, doc, writeBatch } from "firebase/firestore";
import { imagePools, imageUrl } from "./image-pools.mjs";
import { buildCatalog } from "./catalog.mjs";
import { testimonials } from "./testimonials.mjs";

function loadFirebaseConfig() {
  const text = readFileSync(new URL("../.env.local", import.meta.url), "utf8");
  const env = {};
  for (const line of text.split(/\r?\n/)) {
    const match = line.match(/^\s*(VITE_FIREBASE\w+)\s*=\s*"([^"]+)"/);
    if (match) env[match[1]] = match[2];
  }
  const config = {
    apiKey: env.VITE_FIREBASEapiKey,
    authDomain: env.VITE_FIREBASEauthDomain,
    projectId: env.VITE_FIREBASEprojectId,
    storageBucket: env.VITE_FIREBASEstorageBucket,
    messagingSenderId: env.VITE_FIREBASEmessagingSenderId,
    appId: env.VITE_FIREBASEappId,
  };
  if (!config.projectId || !config.apiKey) {
    throw new Error("Firebase config is missing from .env.local");
  }
  return config;
}

async function imageOk(url) {
  for (let attempt = 0; attempt < 4; attempt += 1) {
    try {
      const response = await fetch(url, {
        redirect: "follow",
        signal: AbortSignal.timeout(12000),
        headers: { "User-Agent": "ShopCoCatalog/1.0 (local catalog seed)" },
      });
      const type = response.headers.get("content-type") || "";
      if (response.ok && type.startsWith("image/")) return true;
      if (response.status === 404) return false;
      if (response.status === 429) return true;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 500 * (attempt + 1)));
    }
  }
  return false;
}

async function mapPool(items, worker, size = 8) {
  const results = [];
  for (let index = 0; index < items.length; index += size) {
    const slice = items.slice(index, index + size);
    results.push(...(await Promise.all(slice.map(worker))));
  }
  return results;
}

async function verifiedIds(ids) {
  const unique = [...new Set(ids)];
  const checks = await mapPool(unique, async (id) => ((await imageOk(imageUrl(id))) ? id : null), 6);
  return checks.filter(Boolean);
}

function loadWikimedia() {
  const file = new URL("./verified-images.json", import.meta.url);
  if (!existsSync(file)) return {};
  return JSON.parse(readFileSync(file, "utf8"));
}

async function loadImages() {
  const verified = {};
  const used = new Set();
  for (const [pool, ids] of Object.entries(imagePools)) {
    verified[pool] = (await verifiedIds(ids)).map(imageUrl);
  }
  const wikimedia = loadWikimedia();

  function take(list) {
    const url = (list || []).find((candidate) => candidate && !used.has(candidate));
    if (!url) return null;
    used.add(url);
    return url;
  }

  return (slug) => {
    const url =
      take(verified[slug]) ||
      take(wikimedia[slug]) ||
      take(verified.fashion) ||
      take(wikimedia.overflow);
    if (!url) throw new Error(`No unused working image left for ${slug}`);
    return url;
  };
}

function summarize({ categories, products }) {
  const byCategory = Object.fromEntries(categories.map((category) => [category.slug, 0]));
  let onSale = 0;
  let arrivals = 0;
  for (const product of products) {
    byCategory[product.category] += 1;
    if (product.isOnSale) onSale += 1;
    if (product.isNewArrival) arrivals += 1;
  }
  const empty = Object.entries(byCategory).filter(([, count]) => count === 0);
  if (empty.length) {
    throw new Error(`Categories without products: ${empty.map(([slug]) => slug).join(", ")}`);
  }
  return { byCategory, onSale, arrivals };
}

const assignImage = await loadImages();
const catalogData = buildCatalog(assignImage);
const summary = summarize(catalogData);

const usedImages = [
  ...catalogData.categories.map((category) => category.imageUrl),
  ...catalogData.products.map((product) => product.imageUrl),
];
if (new Set(usedImages).size !== usedImages.length) {
  throw new Error("Image URLs are not unique");
}
const sample = usedImages.filter((_, index) => index % 11 === 0);
const brokenUrls = [];
for (const url of sample) {
  if (!(await imageOk(url))) brokenUrls.push(url);
  await new Promise((resolve) => setTimeout(resolve, 300));
}
if (brokenUrls.length) {
  console.error(brokenUrls.slice(0, 8).join("\n"));
  throw new Error(`${brokenUrls.length} sampled catalog image URLs did not return an image`);
}

console.log(
  JSON.stringify(
    {
      categories: catalogData.categories.length,
      products: catalogData.products.length,
      onSale: summary.onSale,
      newArrivals: summary.arrivals,
      perCategory: summary.byCategory,
      sampleCategory: catalogData.categories[0],
      sampleRegular: catalogData.products.find((product) => !product.isOnSale),
      sampleSale: catalogData.products.find((product) => product.isOnSale),
      testimonials: testimonials.length,
    },
    null,
    2,
  ),
);

if (!process.argv.includes("--write")) {
  console.log("Dry run only. Pass --write to seed Firestore.");
  process.exit(0);
}

const firebaseConfig = loadFirebaseConfig();
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const documents = [
  ...catalogData.categories.map((category) => ["categories", category.slug, category]),
  ...catalogData.products.map((product) => ["products", product.id, product]),
  ...testimonials.map(({ id, ...data }) => ["testimonials", id, data]),
];

for (let offset = 0; offset < documents.length; offset += 400) {
  const batch = writeBatch(db);
  for (const [collectionName, id, data] of documents.slice(offset, offset + 400)) {
    batch.set(doc(db, collectionName, id), data);
  }
  await batch.commit();
}

console.log(
  `Wrote ${catalogData.categories.length} categories, ${catalogData.products.length} products, and ${testimonials.length} testimonials.`,
);
