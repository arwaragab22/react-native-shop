import { writeFileSync } from "node:fs";
import { categoryBlueprints } from "./catalog.mjs";

const queries = {
  "t-shirts": ["t-shirt apparel filemime:image/jpeg", "tee shirt clothing filemime:image/jpeg"],
  shirts: ["dress shirt clothing filemime:image/jpeg", "oxford shirt fashion filemime:image/jpeg"],
  blouses: ["blouse fashion filemime:image/jpeg", "silk blouse clothing filemime:image/jpeg"],
  knitwear: ["wool sweater fashion filemime:image/jpeg", "cardigan clothing filemime:image/jpeg"],
  hoodies: ["hoodie sweatshirt filemime:image/jpeg", "hooded sweatshirt clothing filemime:image/jpeg"],
  jackets: ["leather jacket clothing filemime:image/jpeg", "denim jacket fashion filemime:image/jpeg"],
  coats: ["wool overcoat fashion filemime:image/jpeg", "trench coat clothing filemime:image/jpeg"],
  blazers: ["blazer jacket fashion filemime:image/jpeg", "suit jacket clothing filemime:image/jpeg"],
  jeans: ["blue jeans denim filemime:image/jpeg", "denim jeans fashion filemime:image/jpeg"],
  trousers: ["tailored trousers fashion filemime:image/jpeg", "dress pants clothing filemime:image/jpeg"],
  shorts: ["shorts apparel fashion filemime:image/jpeg", "bermuda shorts clothing filemime:image/jpeg"],
  skirts: ["midi skirt fashion filemime:image/jpeg", "pleated skirt clothing filemime:image/jpeg"],
  dresses: ["evening dress fashion filemime:image/jpeg", "summer dress clothing filemime:image/jpeg"],
  jumpsuits: ["jumpsuit fashion clothing filemime:image/jpeg", "boiler suit clothing filemime:image/jpeg"],
  activewear: ["leggings sportswear filemime:image/jpeg", "running outfit athletic filemime:image/jpeg"],
  loungewear: ["loungewear clothing filemime:image/jpeg", "bathrobe clothing filemime:image/jpeg"],
  sleepwear: ["pajamas clothing filemime:image/jpeg", "nightdress sleepwear filemime:image/jpeg"],
  swimwear: ["swimsuit fashion filemime:image/jpeg", "bikini swimwear filemime:image/jpeg"],
  sneakers: ["sneakers shoes fashion filemime:image/jpeg", "running shoes filemime:image/jpeg"],
  boots: ["leather boots fashion filemime:image/jpeg", "ankle boots shoes filemime:image/jpeg"],
  sandals: ["sandals shoes fashion filemime:image/jpeg", "heeled sandals filemime:image/jpeg"],
  bags: ["leather handbag fashion filemime:image/jpeg", "tote bag fashion filemime:image/jpeg"],
  hats: ["wool hat fashion filemime:image/jpeg", "straw hat clothing filemime:image/jpeg"],
  accessories: ["silk scarf fashion filemime:image/jpeg", "sunglasses fashion filemime:image/jpeg", "leather belt fashion filemime:image/jpeg"],
};

const blocked =
  /fruit collection|diagram|logo|icon|map\b|flag\b|stamp\b|coin\b|screenshot|counterfeit|football|battlefield|concert|factory|cuff link|label|illustration|drawing|sketch|anime|itasha|uniform staff|store sells/i;
const wanted =
  /shirt|tee|blouse|sweater|cardigan|hoodie|jacket|coat|blazer|jean|trouser|pant|short|skirt|dress|jumpsuit|legging|athletic|robe|pajama|night|swim|sneaker|shoe|boot|sandal|bag|handbag|tote|hat|scarf|sunglass|belt|jewelry|necklace|earring|watch/i;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function search(query, offset) {
  const url =
    "https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrlimit=20&prop=imageinfo&iiprop=url|mime&format=json&gsroffset=" +
    offset +
    "&gsrsearch=" +
    encodeURIComponent(query);
  await sleep(1200);
  let response = await fetch(url, {
    headers: { "User-Agent": "ShopCoCatalog/1.0 (local catalog seed)" },
  });
  if (response.status === 429) {
    await sleep(20000);
    response = await fetch(url, {
      headers: { "User-Agent": "ShopCoCatalog/1.0 (local catalog seed)" },
    });
  }
  if (!response.ok) return [];
  const data = await response.json();
  return Object.values(data.query?.pages || {})
    .map((page) => {
      const info = page.imageinfo?.[0];
      if (!info || !info.mime?.startsWith("image/")) return null;
      if (blocked.test(page.title) || !wanted.test(page.title)) return null;
      return info.url.split("?")[0];
    })
    .filter(Boolean);
}

async function collect(queryList, needed) {
  const found = [];
  for (const query of queryList) {
    for (const offset of [0, 20, 40]) {
      if (found.length >= needed) return found;
      const batch = await search(query, offset);
      for (const url of batch) {
        if (!found.includes(url)) found.push(url);
      }
    }
  }
  return found;
}

const images = {};
for (const category of categoryBlueprints) {
  const needed = category.productCount + 1;
  images[category.slug] = await collect(queries[category.slug], needed + 4);
  console.log(`${category.slug}: ${images[category.slug].length}/${needed}`);
}

const overflow = await collect(
  ["fashion clothing filemime:image/jpeg", "wardrobe clothes filemime:image/jpeg"],
  80,
);
images.overflow = overflow;
writeFileSync(new URL("./verified-images.json", import.meta.url), JSON.stringify(images, null, 2));
console.log(`overflow ${overflow.length}`);
