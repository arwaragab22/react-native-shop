const sizes = {
  apparel: ["XS", "S", "M", "L", "XL"],
  denim: ["26", "28", "30", "32", "34", "36"],
  shoe: ["6", "7", "8", "9", "10", "11"],
  one: ["One Size"],
};

const descriptions = [
  (item) =>
    `${item.name} is cut from ${item.fabric} and shaped for ${item.occasion}.`,
  (item) =>
    `${item.brand} made the ${item.name} in ${item.fabric}, with a finish meant for ${item.occasion}.`,
  (item) =>
    `The ${item.name} uses ${item.fabric} and a clean silhouette for ${item.occasion}.`,
  (item) =>
    `${item.name} pairs ${item.fabric} with a fit intended for ${item.occasion}.`,
];

function money(value) {
  return Math.round(value * 100) / 100;
}

/**
 * Compact rows:
 * [name, brand, price, rating, dressStyle, sizeKey, colors, fabric, occasion, isNewArrival, salePercent]
 */
const catalog = [
  {
    name: "T-Shirts",
    slug: "t-shirts",
    products: [
      ["Meridian Heavyweight Crew Tee", "Marlow & Co", 36, 4.6, "Casual", "apparel", ["Black", "Ecru"], "heavyweight organic cotton jersey", "everyday layering", false, 0],
      ["Harbor Sun-Faded Pocket Tee", "Northline", 32, 4.4, "Casual", "apparel", ["Sage", "Sand"], "sun-faded cotton", "warm-weather weekends", true, 20],
      ["Cinder Boxy Studio Tee", "Sable Studio", 42, 4.7, "Casual", "apparel", ["Charcoal", "White"], "compact cotton jersey", "an easy studio uniform", false, 0],
      ["Lumen Stripe Boatneck Tee", "Atelier Rue", 38, 4.3, "Casual", "apparel", ["Navy", "Ivory"], "fine striped cotton", "tucked-in warm days", false, 15],
      ["Oak Ribbed Cotton Tee", "Field & Form", 34, 4.5, "Casual", "apparel", ["Rust", "Cream"], "ribbed cotton", "light layers under a jacket", false, 0],
      ["Vela Seam-Detail Training Tee", "Brisk", 40, 4.2, "Sport", "apparel", ["Black", "Cobalt"], "quick-dry knit", "training and travel days", true, 0],
      ["Pebble Garment-Dye Tee", "Copper Lane", 44, 4.8, "Casual", "apparel", ["Moss", "Clay"], "garment-dyed cotton", "soft weekend wear", false, 25],
      ["Arlo Supima V-Neck Tee", "Kinfolk Supply", 30, 4.1, "Casual", "apparel", ["White", "Blush"], "supima cotton", "under shirts and alone", false, 0],
      ["Solace Longline Lounge Tee", "Halden", 48, 4.6, "Lounge", "apparel", ["Heather Grey", "Ink"], "brushed cotton", "slow mornings at home", false, 10],
      ["Ivy Court Plain Crew Tee", "Mira Lane", 28, 4.0, "Casual", "apparel", ["Olive", "Sky"], "midweight cotton", "a no-logo daily tee", true, 0],
    ],
  },
  {
    name: "Shirts",
    slug: "shirts",
    products: [
      ["Marlow Oxford Cloth Shirt", "Marlow & Co", 78, 4.7, "Business", "apparel", ["White", "Sky"], "oxford cotton", "workdays that still need a collar", false, 0],
      ["Northline Chambray Work Shirt", "Northline", 84, 4.5, "Casual", "apparel", ["Indigo", "Stone"], "chambray", "weekends and open-collar Fridays", false, 20],
      ["Sable Studio Camp Collar Shirt", "Sable Studio", 92, 4.6, "Casual", "apparel", ["Olive", "Sand"], "linen-cotton", "warm evenings", true, 0],
      ["Atelier Rue Poplin Shirt", "Atelier Rue", 88, 4.4, "Formal", "apparel", ["Ivory", "Pale Blue"], "crisp poplin", "dinners and daytime meetings", false, 0],
      ["Field Flannel Overshirt", "Field & Form", 96, 4.8, "Casual", "apparel", ["Forest", "Rust"], "brushed flannel", "cool mornings over a tee", false, 15],
      ["Copper Lane Stripe Popover", "Copper Lane", 74, 4.2, "Casual", "apparel", ["Navy", "White"], "striped cotton", "easy half-button days", false, 0],
      ["Halden Travel Stretch Shirt", "Halden", 98, 4.3, "Business", "apparel", ["Slate", "White"], "stretch cotton", "long days between cities", true, 25],
      ["Kinfolk Supply Band Collar Shirt", "Kinfolk Supply", 86, 4.5, "Casual", "apparel", ["Ecru", "Black"], "washed cotton", "a cleaner take on a casual shirt", false, 0],
      ["Mira Lane Silk-Touch Blouse Shirt", "Mira Lane", 110, 4.6, "Party", "apparel", ["Champagne", "Black"], "silk-touch viscose", "evening plans", false, 30],
      ["Brisk Grid Check Shirt", "Brisk", 72, 4.1, "Casual", "apparel", ["Blue", "Grey"], "checked cotton", "smart-casual weekends", false, 0],
    ],
  },
  {
    name: "Blouses",
    slug: "blouses",
    products: [
      ["Rue Pintuck Cotton Blouse", "Atelier Rue", 96, 4.6, "Business", "apparel", ["White", "Blush"], "pintuck cotton", "office days with a soft collar", false, 0],
      ["Mira Lane Wrap Blouse", "Mira Lane", 108, 4.7, "Formal", "apparel", ["Black", "Ivory"], "fluid viscose", "meetings and early dinners", true, 15],
      ["Sable Tie-Neck Blouse", "Sable Studio", 118, 4.5, "Formal", "apparel", ["Burgundy", "Cream"], "matte crepe", "a polished neckline", false, 0],
      ["Lumen Pleat Front Blouse", "Lumen", 102, 4.4, "Business", "apparel", ["Powder", "Navy"], "lightweight crepe", "day-to-evening workwear", false, 20],
      ["Halden Smocked Yoke Blouse", "Halden", 94, 4.3, "Casual", "apparel", ["Sage", "White"], "cotton voile", "warm afternoons", false, 0],
      ["Ivy Court Lace Trim Blouse", "Ivy Court", 124, 4.8, "Party", "apparel", ["Ivory", "Black"], "cotton with lace trim", "celebrations", false, 25],
      ["Copper Eyelet Sleeve Blouse", "Copper Lane", 112, 4.2, "Casual", "apparel", ["Chalk", "Tan"], "cotton eyelet", "sunny lunches", true, 0],
      ["Kinfolk Volume Sleeve Blouse", "Kinfolk Supply", 116, 4.6, "Formal", "apparel", ["Olive", "Black"], "washed silk blend", "a statement sleeve without shine", false, 0],
      ["Marlow Hidden-Placket Blouse", "Marlow & Co", 98, 4.5, "Business", "apparel", ["Sky", "White"], "stretch poplin", "a clean work blouse", false, 10],
      ["Northline Peasant Blouse", "Northline", 88, 4.1, "Casual", "apparel", ["Terracotta", "Cream"], "gauze cotton", "market days and travel", false, 0],
    ],
  },
  {
    name: "Knitwear",
    slug: "knitwear",
    products: [
      ["Harbor Wool Crewneck", "Northline", 128, 4.7, "Casual", "apparel", ["Camel", "Navy"], "lambswool", "cool-weather layering", false, 0],
      ["Sable Cashmere Polo Knit", "Sable Studio", 210, 4.8, "Business", "apparel", ["Greige", "Black"], "cashmere", "a softer alternative to a shirt", true, 0],
      ["Field Cable Cardigan", "Field & Form", 146, 4.6, "Casual", "apparel", ["Oat", "Forest"], "wool-cotton cable", "weekends and desk days", false, 20],
      ["Marlow Merino Turtleneck", "Marlow & Co", 132, 4.5, "Formal", "apparel", ["Black", "Ivory"], "fine merino", "under blazers", false, 0],
      ["Atelier Rue Cropped Cardigan", "Atelier Rue", 138, 4.4, "Casual", "apparel", ["Butter", "Cocoa"], "soft wool blend", "high-waist trousers", false, 15],
      ["Lumen Open Stitch Sweater", "Lumen", 120, 4.2, "Casual", "apparel", ["Seafoam", "Cream"], "cotton open knit", "spring evenings", true, 0],
      ["Copper Lane Shawl Collar Knit", "Copper Lane", 164, 4.7, "Lounge", "apparel", ["Rust", "Charcoal"], "brushed wool", "fireside and travel", false, 25],
      ["Kinfolk Rib Polo Sweater", "Kinfolk Supply", 142, 4.3, "Business", "apparel", ["Navy", "Ecru"], "merino rib", "smart casual offices", false, 0],
      ["Halden Boatneck Knit", "Halden", 136, 4.5, "Casual", "apparel", ["Sky", "Sand"], "cotton-merino", "shoulder seasons", false, 0],
      ["Ivy Court Pearl Button Cardigan", "Ivy Court", 158, 4.6, "Formal", "apparel", ["Blush", "Black"], "fine knit wool", "dresses and tailored trousers", false, 30],
    ],
  },
  {
    name: "Hoodies",
    slug: "hoodies",
    products: [
      ["Brisk Fleece Pullover Hoodie", "Brisk", 68, 4.5, "Sport", "apparel", ["Black", "Grey"], "cotton fleece", "warm-ups and weekends", false, 0],
      ["Northline Zip Hoodie", "Northline", 84, 4.6, "Casual", "apparel", ["Navy", "Olive"], "brushed fleece", "layering over a tee", true, 15],
      ["Sable Heavyweight Hoodie", "Sable Studio", 98, 4.8, "Casual", "apparel", ["Charcoal", "Ecru"], "heavy cotton fleece", "cold city days", false, 0],
      ["Marlow Washed Zip Hoodie", "Marlow & Co", 92, 4.4, "Casual", "apparel", ["Faded Black", "Sand"], "washed fleece", "travel layers", false, 20],
      ["Field Thermal-Lined Hoodie", "Field & Form", 110, 4.3, "Casual", "apparel", ["Forest", "Rust"], "fleece with thermal lining", "early hikes and errands", false, 0],
      ["Copper Lane Cropped Hoodie", "Copper Lane", 76, 4.2, "Lounge", "apparel", ["Mocha", "Cream"], "soft fleece", "high-waist trousers at home", true, 0],
      ["Halden Oversized Hoodie", "Halden", 88, 4.7, "Lounge", "apparel", ["Heather", "Ink"], "brushed cotton", "slow Sundays", false, 25],
      ["Kinfolk Contrast Hoodie", "Kinfolk Supply", 80, 4.1, "Casual", "apparel", ["Cobalt", "Black"], "midweight fleece", "a sharper casual layer", false, 0],
      ["Vela Studio Half-Zip Hoodie", "Vela", 104, 4.5, "Sport", "apparel", ["Slate", "White"], "stretch fleece", "cool-down walks", false, 10],
      ["Pebble Garment Dye Hoodie", "Pebble", 90, 4.6, "Casual", "apparel", ["Clay", "Sage"], "garment-dyed fleece", "everyday outer layers", false, 0],
    ],
  },
  {
    name: "Jackets",
    slug: "jackets",
    products: [
      ["Northline Waxed Field Jacket", "Northline", 228, 4.7, "Casual", "apparel", ["Olive", "Tobacco"], "waxed cotton", "wet weekends", false, 0],
      ["Sable Leather Trucker Jacket", "Sable Studio", 320, 4.8, "Casual", "apparel", ["Black", "Brown"], "full-grain leather", "evening layers", true, 0],
      ["Marlow Denim Trucker Jacket", "Marlow & Co", 168, 4.5, "Casual", "apparel", ["Indigo", "Ecru"], "rigid denim", "over knits and tees", false, 20],
      ["Field Quilted Shirt Jacket", "Field & Form", 186, 4.6, "Casual", "apparel", ["Forest", "Sand"], "quilted nylon", "shoulder-season walks", false, 0],
      ["Brisk Track Jacket", "Brisk", 124, 4.3, "Sport", "apparel", ["Black", "Cobalt"], "smooth stretch nylon", "training days", false, 15],
      ["Copper Lane Suede Bomber", "Copper Lane", 274, 4.4, "Party", "apparel", ["Tan", "Black"], "suede", "night plans", false, 0],
      ["Halden Packable Wind Jacket", "Halden", 142, 4.2, "Sport", "apparel", ["Slate", "Red"], "lightweight nylon", "travel and sudden rain", true, 25],
      ["Atelier Rue Cropped Jacket", "Atelier Rue", 198, 4.6, "Formal", "apparel", ["Ivory", "Black"], "cotton twill", "dresses and wide trousers", false, 0],
      ["Kinfolk Chore Jacket", "Kinfolk Supply", 176, 4.5, "Casual", "apparel", ["Stone", "Navy"], "cotton canvas", "work-inspired weekends", false, 10],
      ["Lumen Satin Evening Jacket", "Lumen", 236, 4.1, "Party", "apparel", ["Champagne", "Black"], "satin-faced cotton", "dinners", false, 0],
    ],
  },
  {
    name: "Coats",
    slug: "coats",
    products: [
      ["Northline Wool Overcoat", "Northline", 340, 4.8, "Formal", "apparel", ["Camel", "Charcoal"], "wool melton", "cold-weather tailoring", false, 0],
      ["Sable Double-Breasted Coat", "Sable Studio", 390, 4.7, "Formal", "apparel", ["Black", "Camel"], "heavy wool", "city winters", true, 0],
      ["Field Hooded Parka", "Field & Form", 298, 4.6, "Casual", "apparel", ["Olive", "Black"], "weatherproof shell", "wet commutes", false, 20],
      ["Marlow Trench Coat", "Marlow & Co", 276, 4.5, "Business", "apparel", ["Stone", "Navy"], "cotton gabardine", "rainy workdays", false, 0],
      ["Halden Wrap Coat", "Halden", 312, 4.4, "Formal", "apparel", ["Camel", "Ivory"], "wool blend", "long lines over knitwear", false, 15],
      ["Copper Lane Teddy Coat", "Copper Lane", 264, 4.3, "Casual", "apparel", ["Cream", "Chocolate"], "plush pile", "cold weekends", false, 0],
      ["Ivy Court Belted Coat", "Ivy Court", 328, 4.6, "Formal", "apparel", ["Burgundy", "Black"], "wool coating", "dresses in winter", true, 25],
      ["Atelier Rue Cocoon Coat", "Atelier Rue", 356, 4.2, "Party", "apparel", ["Greige", "Black"], "soft wool", "evening outerwear", false, 0],
      ["Kinfolk Mac Coat", "Kinfolk Supply", 248, 4.5, "Casual", "apparel", ["Khaki", "Navy"], "cotton mac cloth", "spring rain", false, 10],
      ["Lumen Short Wool Coat", "Lumen", 286, 4.4, "Business", "apparel", ["Grey", "Camel"], "compact wool", "above-the-knee tailoring", false, 0],
    ],
  },
  {
    name: "Blazers",
    slug: "blazers",
    products: [
      ["Marlow Unstructured Blazer", "Marlow & Co", 188, 4.6, "Business", "apparel", ["Navy", "Stone"], "wool-cotton", "offices that skip the tie", false, 0],
      ["Sable Peak Lapel Blazer", "Sable Studio", 246, 4.8, "Formal", "apparel", ["Black", "Midnight"], "wool hopsack", "dinners and presentations", true, 0],
      ["Atelier Rue Linen Blazer", "Atelier Rue", 204, 4.5, "Casual", "apparel", ["Sand", "Olive"], "linen", "warm-weather tailoring", false, 20],
      ["Halden Double-Breasted Blazer", "Halden", 232, 4.4, "Formal", "apparel", ["Charcoal", "Ivory"], "stretch wool", "a sharper jacket", false, 0],
      ["Mira Lane Fitted Blazer", "Mira Lane", 198, 4.7, "Business", "apparel", ["Black", "Blush"], "stretch suiting", "trousers and dresses", false, 15],
      ["Kinfolk Corduroy Blazer", "Kinfolk Supply", 176, 4.3, "Casual", "apparel", ["Tobacco", "Forest"], "cotton corduroy", "textured weekends", false, 0],
      ["Field Travel Blazer", "Field & Form", 214, 4.2, "Business", "apparel", ["Navy", "Grey"], "wrinkle-resistant wool", "flights and meetings", true, 25],
      ["Copper Lane Velvet Blazer", "Copper Lane", 228, 4.6, "Party", "apparel", ["Emerald", "Black"], "cotton velvet", "evening invitations", false, 0],
      ["Lumen Check Blazer", "Lumen", 192, 4.1, "Business", "apparel", ["Blue Check", "Grey Check"], "checked wool", "patterned workwear", false, 10],
      ["Ivy Court Collarless Blazer", "Ivy Court", 210, 4.5, "Formal", "apparel", ["Ivory", "Black"], "compact crepe", "modern evening tailoring", false, 0],
    ],
  },
  {
    name: "Jeans",
    slug: "jeans",
    products: [
      ["Marlow Straight Selvedge Jean", "Marlow & Co", 128, 4.7, "Casual", "denim", ["Indigo", "Black"], "selvedge denim", "daily denim that fades slowly", false, 0],
      ["Northline Relaxed Jean", "Northline", 118, 4.5, "Casual", "denim", ["Mid Blue", "Ecru"], "washed denim", "easy weekends", false, 20],
      ["Sable High-Rise Straight Jean", "Sable Studio", 138, 4.8, "Casual", "denim", ["Vintage Blue", "Black"], "comfort-stretch denim", "a cleaner high rise", true, 0],
      ["Field Workwear Jean", "Field & Form", 142, 4.4, "Casual", "denim", ["Rinse", "Brown"], "sturdy denim", "boots and chore jackets", false, 0],
      ["Halden Wide-Leg Jean", "Halden", 134, 4.6, "Casual", "denim", ["Light Blue", "Ecru"], "soft denim", "full-length volume", false, 15],
      ["Copper Lane Cropped Jean", "Copper Lane", 112, 4.2, "Casual", "denim", ["Stone", "Indigo"], "lightweight denim", "ankle boots and sandals", false, 0],
      ["Atelier Rue Kick-Flare Jean", "Atelier Rue", 146, 4.3, "Party", "denim", ["Black", "Indigo"], "stretch denim", "heels and evening tops", true, 25],
      ["Kinfolk Loose Jean", "Kinfolk Supply", 124, 4.5, "Casual", "denim", ["Washed Black", "Blue"], "loose denim", "oversized shirts", false, 0],
      ["Mira Lane Slim Jean", "Mira Lane", 116, 4.1, "Business", "denim", ["Dark Indigo", "Black"], "clean stretch denim", "blazers on casual Fridays", false, 10],
      ["Pebble Barrel Jean", "Pebble", 132, 4.4, "Casual", "denim", ["Ecru", "Olive"], "cotton denim", "a rounded leg", false, 0],
    ],
  },
  {
    name: "Trousers",
    slug: "trousers",
    products: [
      ["Marlow Pleat Wool Trouser", "Marlow & Co", 148, 4.6, "Formal", "apparel", ["Charcoal", "Navy"], "wool flannel", "tailored workwear", false, 0],
      ["Sable Crepe Straight Trouser", "Sable Studio", 156, 4.7, "Business", "apparel", ["Black", "Stone"], "stretch crepe", "all-day offices", true, 0],
      ["Field Cotton Chino", "Field & Form", 98, 4.5, "Casual", "apparel", ["Khaki", "Olive"], "cotton twill", "weekends that still look neat", false, 15],
      ["Atelier Rue Wide Trouser", "Atelier Rue", 164, 4.4, "Formal", "apparel", ["Ivory", "Black"], "fluid wool", "a long elegant line", false, 0],
      ["Halden Drawstring Trouser", "Halden", 128, 4.3, "Lounge", "apparel", ["Greige", "Navy"], "soft twill", "travel days", false, 20],
      ["Mira Lane Tailored Crop Trouser", "Mira Lane", 142, 4.6, "Business", "apparel", ["Black", "Camel"], "compact suiting", "ankle boots", true, 0],
      ["Copper Lane Corduroy Trouser", "Copper Lane", 136, 4.2, "Casual", "apparel", ["Rust", "Forest"], "cotton corduroy", "cold-weather texture", false, 0],
      ["Kinfolk Pleatless Trouser", "Kinfolk Supply", 152, 4.5, "Formal", "apparel", ["Navy", "Grey"], "tropical wool", "warm offices", false, 25],
      ["Lumen Satin Bias Trouser", "Lumen", 168, 4.1, "Party", "apparel", ["Champagne", "Black"], "bias-cut satin", "evening dressing", false, 0],
      ["Northline Hiking-Inspired Pant", "Northline", 118, 4.4, "Sport", "apparel", ["Olive", "Stone"], "stretch canvas", "city walks and trails", false, 10],
    ],
  },
  {
    name: "Shorts",
    slug: "shorts",
    products: [
      ["Northline Trail Short", "Northline", 64, 4.5, "Sport", "apparel", ["Olive", "Stone"], "stretch ripstop", "warm hikes", false, 0],
      ["Marlow Tailored Short", "Marlow & Co", 78, 4.4, "Business", "apparel", ["Navy", "Stone"], "cotton-linen", "smart warm-weather dressing", false, 0],
      ["Brisk Running Short", "Brisk", 48, 4.3, "Sport", "apparel", ["Black", "Cobalt"], "lightweight woven", "runs and gym sessions", true, 20],
      ["Sable Pleated Short", "Sable Studio", 92, 4.6, "Casual", "apparel", ["Cream", "Black"], "fluid twill", "a longer tailored short", false, 0],
      ["Field Chino Short", "Field & Form", 58, 4.2, "Casual", "apparel", ["Khaki", "Navy"], "cotton chino", "everyday summer", false, 15],
      ["Halden Bermuda Short", "Halden", 74, 4.5, "Casual", "apparel", ["White", "Stripe"], "cotton twill", "knee-length ease", false, 0],
      ["Copper Lane Denim Short", "Copper Lane", 68, 4.1, "Casual", "denim", ["Indigo", "Ecru"], "denim", "weekends", true, 0],
      ["Atelier Rue Linen Short", "Atelier Rue", 86, 4.4, "Casual", "apparel", ["Sand", "Sage"], "linen", "hot afternoons", false, 25],
      ["Mira Lane High-Rise Short", "Mira Lane", 72, 4.3, "Casual", "apparel", ["Black", "White"], "stretch cotton", "tucked shirts", false, 0],
      ["Vela Court Short", "Vela", 54, 4.0, "Sport", "apparel", ["White", "Navy"], "performance knit", "tennis and training", false, 10],
    ],
  },
  {
    name: "Skirts",
    slug: "skirts",
    products: [
      ["Mira Lane Pencil Skirt", "Mira Lane", 98, 4.6, "Business", "apparel", ["Black", "Navy"], "stretch suiting", "workwear with a clean line", false, 0],
      ["Atelier Rue Midi Slip Skirt", "Atelier Rue", 112, 4.7, "Party", "apparel", ["Champagne", "Black"], "satin-back crepe", "evening tops", true, 0],
      ["Sable Pleated Midi Skirt", "Sable Studio", 128, 4.5, "Formal", "apparel", ["Ivory", "Cocoa"], "lightweight wool", "movement without bulk", false, 20],
      ["Ivy Court Full Skirt", "Ivy Court", 118, 4.4, "Party", "apparel", ["Floral", "Black"], "cotton poplin", "dressed-up afternoons", false, 0],
      ["Halden Column Skirt", "Halden", 104, 4.3, "Business", "apparel", ["Stone", "Black"], "compact crepe", "blazers and knit tops", false, 15],
      ["Lumen Wrap Skirt", "Lumen", 96, 4.2, "Casual", "apparel", ["Olive", "Cream"], "linen blend", "warm days", true, 0],
      ["Copper Lane Denim Skirt", "Copper Lane", 88, 4.1, "Casual", "denim", ["Indigo", "Black"], "denim", "tees and ankle boots", false, 0],
      ["Kinfolk Bias Skirt", "Kinfolk Supply", 122, 4.6, "Formal", "apparel", ["Greige", "Black"], "fluid viscose", "a soft drape", false, 25],
      ["Marlow A-Line Skirt", "Marlow & Co", 92, 4.5, "Business", "apparel", ["Navy", "Camel"], "wool blend", "everyday tailoring", false, 0],
      ["Field Utility Skirt", "Field & Form", 108, 4.0, "Casual", "apparel", ["Khaki", "Olive"], "cotton canvas", "a practical midi", false, 10],
    ],
  },
  {
    name: "Dresses",
    slug: "dresses",
    products: [
      ["Atelier Rue Column Dress", "Atelier Rue", 168, 4.7, "Formal", "apparel", ["Black", "Ivory"], "compact crepe", "dinners and ceremonies", false, 0],
      ["Mira Lane Shirt Dress", "Mira Lane", 142, 4.6, "Business", "apparel", ["White", "Navy"], "cotton poplin", "workdays that want one piece", true, 0],
      ["Sable Slip Dress", "Sable Studio", 156, 4.8, "Party", "apparel", ["Black", "Champagne"], "satin crepe", "evening plans", false, 20],
      ["Ivy Court Day Dress", "Ivy Court", 134, 4.4, "Casual", "apparel", ["Floral", "Sage"], "cotton lawn", "lunches and garden parties", false, 0],
      ["Lumen Knit Dress", "Lumen", 128, 4.5, "Lounge", "apparel", ["Black", "Camel"], "fine knit", "travel and easy evenings", false, 15],
      ["Halden Wrap Dress", "Halden", 148, 4.3, "Business", "apparel", ["Burgundy", "Navy"], "jersey crepe", "meetings with movement", false, 0],
      ["Copper Lane Tiered Dress", "Copper Lane", 138, 4.2, "Casual", "apparel", ["Terracotta", "Cream"], "cotton gauze", "warm weekends", true, 25],
      ["Marlow Tailored Sheath", "Marlow & Co", 176, 4.6, "Formal", "apparel", ["Navy", "Black"], "stretch suiting", "presentations", false, 0],
      ["Kinfolk Smocked Midi Dress", "Kinfolk Supply", 152, 4.1, "Party", "apparel", ["Olive", "Black"], "cotton poplin", "celebrations", false, 10],
      ["Northline Utility Dress", "Northline", 146, 4.4, "Casual", "apparel", ["Khaki", "Indigo"], "cotton twill", "practical warm-weather dressing", false, 0],
    ],
  },
  {
    name: "Jumpsuits",
    slug: "jumpsuits",
    products: [
      ["Sable Tailored Jumpsuit", "Sable Studio", 188, 4.6, "Formal", "apparel", ["Black", "Ivory"], "stretch crepe", "one-piece evening dressing", false, 0],
      ["Field Canvas Boiler Suit", "Field & Form", 164, 4.5, "Casual", "apparel", ["Olive", "Stone"], "cotton canvas", "weekends with pockets", true, 0],
      ["Atelier Rue Wide-Leg Jumpsuit", "Atelier Rue", 198, 4.7, "Party", "apparel", ["Black", "Sand"], "fluid viscose", "dinners", false, 20],
      ["Marlow Utility Jumpsuit", "Marlow & Co", 176, 4.4, "Casual", "apparel", ["Navy", "Khaki"], "cotton twill", "travel days", false, 0],
      ["Mira Lane Sleeve Jumpsuit", "Mira Lane", 184, 4.3, "Business", "apparel", ["Black", "White"], "compact suiting", "a sharper one-piece", false, 15],
      ["Halden Halter Jumpsuit", "Halden", 172, 4.2, "Party", "apparel", ["Black", "Emerald"], "crepe", "warm evenings", false, 0],
      ["Copper Lane Denim Jumpsuit", "Copper Lane", 158, 4.1, "Casual", "denim", ["Indigo", "Ecru"], "denim", "weekends", true, 25],
      ["Lumen Lounge Jumpsuit", "Lumen", 148, 4.5, "Lounge", "apparel", ["Greige", "Black"], "soft knit", "easy days at home and out", false, 0],
      ["Kinfolk Short-Sleeve Jumpsuit", "Kinfolk Supply", 168, 4.4, "Casual", "apparel", ["Olive", "Black"], "linen blend", "hot afternoons", false, 10],
      ["Ivy Court Belted Jumpsuit", "Ivy Court", 192, 4.6, "Formal", "apparel", ["Navy", "Ivory"], "wool blend", "events that need polish", false, 0],
    ],
  },
  {
    name: "Activewear",
    slug: "activewear",
    products: [
      ["Brisk Pace Running Tight", "Brisk", 78, 4.6, "Sport", "apparel", ["Black", "Graphite"], "compressive knit", "runs and studio work", false, 0],
      ["Vela Studio Legging", "Vela", 84, 4.7, "Sport", "apparel", ["Black", "Burgundy"], "supportive stretch", "training sessions", true, 0],
      ["Brisk Tempo Singlet", "Brisk", 42, 4.3, "Sport", "apparel", ["White", "Cobalt"], "featherweight mesh", "warm runs", false, 15],
      ["Vela Form Sports Bra", "Vela", 48, 4.5, "Sport", "apparel", ["Black", "Sand"], "performance knit", "medium-impact training", false, 0],
      ["Northline Trail Half-Zip", "Northline", 96, 4.4, "Sport", "apparel", ["Olive", "Black"], "stretch grid fleece", "cool trail mornings", false, 20],
      ["Field Training Short", "Field & Form", 58, 4.2, "Sport", "apparel", ["Black", "Stone"], "woven stretch", "gym floors and courts", false, 0],
      ["Brisk Race Day Jacket", "Brisk", 132, 4.6, "Sport", "apparel", ["Black", "Signal Red"], "lightweight shell", "windy runs", true, 0],
      ["Vela Align Tank", "Vela", 46, 4.1, "Sport", "apparel", ["White", "Sage"], "soft stretch", "yoga and recovery", false, 25],
      ["Halden Court Skirt", "Halden", 72, 4.3, "Sport", "apparel", ["White", "Navy"], "performance woven", "court sports", false, 0],
      ["Kinfolk Recovery Crew", "Kinfolk Supply", 64, 4.4, "Sport", "apparel", ["Heather", "Black"], "brushed jersey", "after training", false, 10],
    ],
  },
  {
    name: "Loungewear",
    slug: "loungewear",
    products: [
      ["Halden Brushed Lounge Set Top", "Halden", 68, 4.6, "Lounge", "apparel", ["Oat", "Ink"], "brushed cotton", "slow mornings", false, 0],
      ["Lumen Wide Lounge Pant", "Lumen", 74, 4.5, "Lounge", "apparel", ["Greige", "Black"], "soft French terry", "weekends at home", true, 0],
      ["Sable Cashmere-Blend Robe", "Sable Studio", 186, 4.8, "Lounge", "one", ["Camel", "Grey"], "cashmere blend", "cold evenings indoors", false, 15],
      ["Marlow Terry Polo", "Marlow & Co", 82, 4.3, "Lounge", "apparel", ["Navy", "Ecru"], "cotton terry", "easy afternoons", false, 0],
      ["Pebble Relaxed Sweatpant", "Pebble", 78, 4.4, "Lounge", "apparel", ["Heather", "Olive"], "fleece-back cotton", "home and short errands", false, 20],
      ["Copper Lane Knit Lounge Short", "Copper Lane", 54, 4.2, "Lounge", "apparel", ["Sand", "Black"], "fine cotton knit", "warm nights", false, 0],
      ["Kinfolk Shawl Cardigan", "Kinfolk Supply", 118, 4.6, "Lounge", "one", ["Oat", "Charcoal"], "soft wool blend", "reading chairs", true, 0],
      ["Ivy Court Satin Camisole", "Ivy Court", 64, 4.1, "Lounge", "apparel", ["Blush", "Black"], "washable satin", "light layers at home", false, 25],
      ["Northline Cabin Sweatshirt", "Northline", 88, 4.5, "Lounge", "apparel", ["Forest", "Cream"], "heavy terry", "cabin weekends", false, 0],
      ["Atelier Rue Fluid Lounge Trouser", "Atelier Rue", 96, 4.4, "Lounge", "apparel", ["Ivory", "Black"], "viscose knit", "a dressed version of staying in", false, 10],
    ],
  },
  {
    name: "Sleepwear",
    slug: "sleepwear",
    products: [
      ["Halden Cotton Sleep Shirt", "Halden", 62, 4.6, "Lounge", "apparel", ["White", "Stripe"], "washed cotton", "warm nights", false, 0],
      ["Lumen Pajama Set", "Lumen", 98, 4.7, "Lounge", "apparel", ["Navy", "Sage"], "cotton poplin", "a full night's sleep", true, 0],
      ["Ivy Court Long Nightdress", "Ivy Court", 88, 4.5, "Lounge", "apparel", ["Ivory", "Blush"], "cotton lawn", "cool bedrooms", false, 15],
      ["Sable Silk-Touch Pajama", "Sable Studio", 142, 4.8, "Lounge", "apparel", ["Black", "Champagne"], "silk-touch satin", "a quieter luxury sleep set", false, 0],
      ["Marlow Flannel Sleep Pant", "Marlow & Co", 54, 4.3, "Lounge", "apparel", ["Check", "Navy"], "brushed flannel", "cold seasons", false, 20],
      ["Mira Lane Cami and Short Set", "Mira Lane", 72, 4.4, "Lounge", "apparel", ["Blush", "White"], "modal jersey", "summer sleep", false, 0],
      ["Kinfolk Robe", "Kinfolk Supply", 110, 4.2, "Lounge", "one", ["Oat", "Charcoal"], "washed linen", "mornings after a shower", true, 0],
      ["Copper Lane Henley Sleep Top", "Copper Lane", 58, 4.1, "Lounge", "apparel", ["Heather", "Forest"], "thermal cotton", "chilly rooms", false, 25],
      ["Pebble Cool-Night Sleep Short", "Pebble", 42, 4.0, "Lounge", "apparel", ["Sky", "Sand"], "soft jersey", "hot nights", false, 0],
      ["Atelier Rue Piped Pajama", "Atelier Rue", 124, 4.6, "Lounge", "apparel", ["Ivory", "Navy"], "cotton sateen", "a tailored sleep set", false, 10],
    ],
  },
  {
    name: "Swimwear",
    slug: "swimwear",
    products: [
      ["Vela Square-Neck Swimsuit", "Vela", 78, 4.6, "Casual", "apparel", ["Black", "Terracotta"], "recycled nylon", "pools and sea days", false, 0],
      ["Lumen High-Waist Bikini", "Lumen", 72, 4.5, "Casual", "apparel", ["Sage", "Cream"], "quick-dry swim fabric", "beach weekends", true, 0],
      ["Brisk Training Swim Brief", "Brisk", 42, 4.3, "Sport", "apparel", ["Navy", "Black"], "chlorine-resistant nylon", "laps", false, 15],
      ["Northline Board Short", "Northline", 68, 4.4, "Sport", "apparel", ["Olive", "Navy"], "quick-dry woven", "surf and shore", false, 0],
      ["Mira Lane Wrap Swimsuit", "Mira Lane", 92, 4.7, "Party", "apparel", ["Black", "Print"], "sculpting swim knit", "resort evenings", false, 20],
      ["Halden Rib Swim Top", "Halden", 48, 4.2, "Casual", "apparel", ["White", "Black"], "ribbed swim fabric", "mix-and-match swim", false, 0],
      ["Copper Lane Sarong", "Copper Lane", 46, 4.1, "Casual", "one", ["Sand", "Terracotta"], "lightweight cotton", "cover-ups", true, 0],
      ["Ivy Court One-Shoulder Swimsuit", "Ivy Court", 96, 4.6, "Party", "apparel", ["Emerald", "Black"], "compressive swim knit", "poolside events", false, 25],
      ["Sable Minimal Swim Bottom", "Sable Studio", 44, 4.4, "Casual", "apparel", ["Black", "Chocolate"], "matte swim fabric", "a simple swim base", false, 0],
      ["Atelier Rue Cover-Up Shirt", "Atelier Rue", 84, 4.3, "Casual", "apparel", ["White", "Stripe"], "cotton gauze", "walking back from the water", false, 10],
    ],
  },
  {
    name: "Sneakers",
    slug: "sneakers",
    products: [
      ["Brisk Court Leather Sneaker", "Brisk", 128, 4.6, "Casual", "shoe", ["White", "Black"], "smooth leather", "daily miles in the city", false, 0],
      ["Vela Knit Runner", "Vela", 142, 4.7, "Sport", "shoe", ["Black", "Grey"], "engineered knit", "training runs", true, 0],
      ["Northline Trail Sneaker", "Northline", 156, 4.5, "Sport", "shoe", ["Olive", "Stone"], "suede and mesh", "light trails", false, 15],
      ["Marlow Minimal Leather Sneaker", "Marlow & Co", 138, 4.4, "Business", "shoe", ["White", "Navy"], "leather", "smart-casual offices", false, 0],
      ["Field Canvas Court Shoe", "Field & Form", 86, 4.2, "Casual", "shoe", ["Ecru", "Green"], "cotton canvas", "warm months", false, 20],
      ["Sable Studio Low Sneaker", "Sable Studio", 168, 4.8, "Casual", "shoe", ["Black", "Taupe"], "nappa leather", "a quieter luxury sneaker", false, 0],
      ["Halden Retro Runner", "Halden", 134, 4.3, "Sport", "shoe", ["Silver", "Navy"], "mesh and suede", "everyday pace", true, 25],
      ["Copper Lane Gum-Sole Sneaker", "Copper Lane", 118, 4.1, "Casual", "shoe", ["Tan", "White"], "suede", "weekends", false, 0],
      ["Kinfolk Slip-On Sneaker", "Kinfolk Supply", 108, 4.4, "Casual", "shoe", ["Grey", "Black"], "washed suede", "easy on-and-off days", false, 10],
      ["Pebble Platform Sneaker", "Pebble", 124, 4.0, "Casual", "shoe", ["White", "Blush"], "leather and mesh", "a little extra height", false, 0],
    ],
  },
  {
    name: "Boots",
    slug: "boots",
    products: [
      ["Northline Leather Hiker", "Northline", 198, 4.7, "Casual", "shoe", ["Brown", "Black"], "full-grain leather", "wet sidewalks and trails", false, 0],
      ["Field Chelsea Boot", "Field & Form", 186, 4.6, "Business", "shoe", ["Black", "Tan"], "pull-up leather", "trousers and denim", true, 0],
      ["Sable Knee Boot", "Sable Studio", 248, 4.8, "Formal", "shoe", ["Black", "Chocolate"], "calf leather", "coats and dresses", false, 15],
      ["Marlow Desert Boot", "Marlow & Co", 164, 4.4, "Casual", "shoe", ["Sand", "Olive"], "suede", "shoulder seasons", false, 0],
      ["Copper Lane Western Boot", "Copper Lane", 232, 4.3, "Party", "shoe", ["Tan", "Black"], "leather", "evening denim", false, 20],
      ["Halden Lug Chelsea", "Halden", 176, 4.5, "Casual", "shoe", ["Black", "Burgundy"], "leather with a lug sole", "rainy commutes", false, 0],
      ["Ivy Court Heeled Ankle Boot", "Ivy Court", 214, 4.2, "Party", "shoe", ["Black", "Burgundy"], "leather", "dresses", true, 0],
      ["Kinfolk Shearling Boot", "Kinfolk Supply", 226, 4.6, "Casual", "shoe", ["Chestnut", "Black"], "leather and shearling", "cold weekends", false, 25],
      ["Atelier Rue Sock Boot", "Atelier Rue", 208, 4.1, "Formal", "shoe", ["Black", "Taupe"], "stretch leather", "a close ankle line", false, 0],
      ["Brisk Weather Boot", "Brisk", 168, 4.4, "Sport", "shoe", ["Black", "Olive"], "waterproof leather", "storm days", false, 10],
    ],
  },
  {
    name: "Sandals",
    slug: "sandals",
    products: [
      ["Lumen Leather Slide", "Lumen", 78, 4.4, "Casual", "shoe", ["Tan", "Black"], "leather", "hot sidewalks", false, 0],
      ["Mira Lane Heeled Sandal", "Mira Lane", 128, 4.6, "Party", "shoe", ["Black", "Nude"], "leather", "dresses and evenings", true, 0],
      ["Field Sport Sandal", "Field & Form", 92, 4.5, "Sport", "shoe", ["Black", "Olive"], "webbing and rubber", "water and trails", false, 15],
      ["Atelier Rue Strappy Sandal", "Atelier Rue", 118, 4.3, "Party", "shoe", ["Gold", "Black"], "metallic leather", "summer events", false, 0],
      ["Halden Fisherman Sandal", "Halden", 108, 4.2, "Casual", "shoe", ["Brown", "Black"], "leather", "linen trousers", false, 20],
      ["Sable Minimal Heel", "Sable Studio", 146, 4.7, "Formal", "shoe", ["Black", "Sand"], "nappa leather", "a quiet dress sandal", false, 0],
      ["Copper Lane Woven Sandal", "Copper Lane", 98, 4.1, "Casual", "shoe", ["Natural", "Black"], "woven leather", "vacations", true, 0],
      ["Ivy Court Slingback Sandal", "Ivy Court", 136, 4.5, "Party", "shoe", ["Ivory", "Black"], "leather", "garden parties", false, 25],
      ["Marlow City Slide", "Marlow & Co", 84, 4.4, "Casual", "shoe", ["Black", "White"], "molded footbed and leather", "commutes in the heat", false, 0],
      ["Kinfolk Toe-Loop Sandal", "Kinfolk Supply", 88, 4.0, "Casual", "shoe", ["Tan", "Silver"], "leather", "easy summer days", false, 10],
    ],
  },
  {
    name: "Bags",
    slug: "bags",
    products: [
      ["Sable Structured Tote", "Sable Studio", 228, 4.7, "Business", "one", ["Black", "Tan"], "full-grain leather", "workdays that carry a laptop", false, 0],
      ["Marlow Everyday Tote", "Marlow & Co", 148, 4.5, "Casual", "one", ["Canvas", "Navy"], "cotton canvas and leather", "markets and offices", false, 15],
      ["Atelier Rue Shoulder Bag", "Atelier Rue", 186, 4.6, "Party", "one", ["Black", "Burgundy"], "smooth leather", "evenings out", true, 0],
      ["Northline Daypack", "Northline", 132, 4.4, "Sport", "one", ["Olive", "Black"], "recycled nylon", "commutes and day hikes", false, 0],
      ["Field Weekender", "Field & Form", 214, 4.8, "Casual", "one", ["Tan", "Olive"], "waxed canvas", "overnight trips", false, 20],
      ["Mira Lane Crossbody", "Mira Lane", 124, 4.3, "Casual", "one", ["Black", "Blush"], "pebbled leather", "hands-free days", false, 0],
      ["Halden Bucket Bag", "Halden", 156, 4.2, "Party", "one", ["Cream", "Black"], "soft leather", "weekends", true, 25],
      ["Kinfolk Brief", "Kinfolk Supply", 198, 4.5, "Business", "one", ["Brown", "Black"], "leather", "meetings", false, 0],
      ["Lumen Mini Bag", "Lumen", 98, 4.1, "Party", "one", ["Silver", "Black"], "metallic leather", "nights out", false, 10],
      ["Copper Lane Market Basket", "Copper Lane", 86, 4.4, "Casual", "one", ["Natural", "Black"], "leather and straw", "summer errands", false, 0],
    ],
  },
  {
    name: "Hats",
    slug: "hats",
    products: [
      ["Northline Wool Beanie", "Northline", 36, 4.5, "Casual", "one", ["Charcoal", "Forest"], "merino wool", "cold commutes", false, 0],
      ["Field Canvas Cap", "Field & Form", 32, 4.4, "Casual", "one", ["Olive", "Stone"], "cotton canvas", "sun on weekends", true, 0],
      ["Marlow Felt Fedora", "Marlow & Co", 78, 4.2, "Formal", "one", ["Brown", "Black"], "wool felt", "coats in cooler months", false, 15],
      ["Sable Cashmere Beanie", "Sable Studio", 68, 4.7, "Casual", "one", ["Camel", "Black"], "cashmere", "a softer winter hat", false, 0],
      ["Halden Bucket Hat", "Halden", 42, 4.3, "Casual", "one", ["Ecru", "Navy"], "cotton twill", "bright days", false, 20],
      ["Atelier Rue Straw Hat", "Atelier Rue", 64, 4.6, "Party", "one", ["Natural", "Black Band"], "straw", "garden events", false, 0],
      ["Brisk Run Cap", "Brisk", 28, 4.1, "Sport", "one", ["Black", "White"], "performance mesh", "runs in the sun", true, 0],
      ["Copper Lane Fisherman Beanie", "Copper Lane", 38, 4.4, "Casual", "one", ["Oat", "Navy"], "wool rib", "coastal cold", false, 0],
      ["Ivy Court Beret", "Ivy Court", 46, 4.0, "Formal", "one", ["Black", "Burgundy"], "wool", "coats and tailored looks", false, 25],
      ["Kinfolk Sun Visor", "Kinfolk Supply", 30, 4.2, "Sport", "one", ["White", "Khaki"], "cotton", "courts and walks", false, 0],
    ],
  },
  {
    name: "Accessories",
    slug: "accessories",
    products: [
      ["Sable Leather Belt", "Sable Studio", 68, 4.6, "Business", "apparel", ["Black", "Brown"], "leather", "tailored trousers", false, 0],
      ["Marlow Woven Belt", "Marlow & Co", 48, 4.3, "Casual", "apparel", ["Tan", "Navy"], "leather", "chinos and dresses", false, 0],
      ["Lumen Silk Scarf", "Lumen", 86, 4.7, "Formal", "one", ["Ivory", "Burgundy"], "silk twill", "coats and blouses", true, 15],
      ["Northline Wool Scarf", "Northline", 58, 4.5, "Casual", "one", ["Camel", "Grey"], "lambswool", "winter collars", false, 0],
      ["Ivy Court Drop Earrings", "Ivy Court", 42, 4.4, "Party", "one", ["Gold", "Silver"], "plated metal", "evening necklines", false, 20],
      ["Atelier Rue Chain Necklace", "Atelier Rue", 64, 4.2, "Party", "one", ["Gold", "Silver"], "metal chain", "a single fine necklace", false, 0],
      ["Kinfolk Signet Ring", "Kinfolk Supply", 54, 4.1, "Casual", "one", ["Silver", "Gold"], "polished metal", "everyday hands", true, 0],
      ["Halden Round Sunglasses", "Halden", 78, 4.6, "Casual", "one", ["Tortoise", "Black"], "acetate", "bright streets", false, 25],
      ["Sable Rectangular Sunglasses", "Sable Studio", 96, 4.5, "Formal", "one", ["Black", "Honey"], "acetate", "a sharper frame", false, 0],
      ["Field Merino Socks", "Field & Form", 18, 4.3, "Casual", "apparel", ["Charcoal", "Oat"], "merino wool", "boots and sneakers", false, 0],
      ["Brisk Crew Sock Pack", "Brisk", 22, 4.4, "Sport", "apparel", ["White", "Black"], "cushioned cotton", "training shoes", false, 10],
      ["Copper Lane Bandana", "Copper Lane", 24, 4.0, "Casual", "one", ["Indigo", "Rust"], "cotton", "necks and bags", false, 0],
    ],
  },
];

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function buildCatalog(assignImage) {
  const names = new Set();
  const categories = [];
  const products = [];
  let index = 0;

  for (const group of catalog) {
    const categoryImage = assignImage(group.slug, true);
    categories.push({
      name: group.name,
      slug: group.slug,
      imageUrl: categoryImage,
    });

    for (const row of group.products) {
      const [
        name,
        brand,
        price,
        rating,
        dressStyle,
        sizeKey,
        color,
        fabric,
        occasion,
        isNewArrival,
        salePercent,
      ] = row;

      if (names.has(name)) {
        throw new Error(`Duplicate product name: ${name}`);
      }
      names.add(name);

      const isOnSale = salePercent > 0;
      const product = {
        id: slugify(name),
        name,
        description: descriptions[index % descriptions.length]({
          name,
          brand,
          fabric,
          occasion,
        }),
        brand,
        price,
        rating,
        category: group.slug,
        dressStyle,
        size: sizes[sizeKey],
        color,
        isNewArrival,
        isOnSale,
        imageUrl: assignImage(group.slug, false),
        createdAt: new Date(Date.UTC(2023, 5, 1) + index * 36 * 60 * 60 * 1000).toISOString(),
      };

      if (isOnSale) {
        product.discountPercentage = salePercent;
        product.discountPrice = money(price * (1 - salePercent / 100));
        const expected = money(price * (1 - salePercent / 100));
        if (product.discountPrice !== expected) {
          throw new Error(`Discount math failed for ${name}`);
        }
      }

      products.push(product);
      index += 1;
    }
  }

  return { categories, products };
}

export const categoryBlueprints = catalog.map((group) => ({
  name: group.name,
  slug: group.slug,
  productCount: group.products.length,
}));
