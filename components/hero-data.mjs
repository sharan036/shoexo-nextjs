// All names and source imagery come from the supplied Shoexo template.
// The shorter stage labels and color palettes are presentation choices.
const copy = {
  "original-banner": [
    "Walk Better, Live Better Daily",
    "Step into confidence with premium footwear crafted for timeless style. Explore versatile designs for every day."
  ],
  "product-1": [
    "Fresh Prints, Everyday Style",
    "Bring a playful floral touch to your everyday wardrobe with casual sneakers made for effortless styling."
  ],
  "product-2": [
    "Relax Into Everyday Style",
    "Slip into understated beige sandals with a decorative cutout design. Pair them with your favorite relaxed looks."
  ],
  "product-3": [
    "Ready for Every Stride",
    "Give your active wardrobe a sporty update with blue running shoes and a streamlined silhouette."
  ],
  "product-4": [
    "Little Steps, Big Style",
    "Brighten their everyday outfits with playful floral garden clogs and cheerful colors."
  ],
  "product-5": [
    "Timeless Style, Bold Steps",
    "Complete your wardrobe with classic black ankle boots, a versatile choice for casual and dressed-up looks."
  ],
  "product-6": [
    "Everyday Looks, Refined",
    "Discover neutral-toned casual sneakers that pair effortlessly with your favorite everyday essentials."
  ],
  "product-7": [
    "Dress Up Every Occasion",
    "Add a refined finishing touch to your outfit with elegant bow details and a block-heel silhouette."
  ],
  "product-8": [
    "Retro Style, Fresh Energy",
    "Bring a pop of orange to your wardrobe with retro-inspired canvas sneakers and classic casual styling."
  ],
  "product-9": [
    "Easygoing Everyday Style",
    "Keep your casual outfits fresh with classic blue slip sneakers and a simple, versatile silhouette."
  ]
};

export const slides = [
  ['original-banner', 'Premium Footwear', 'Premium Footwear', '#d5c7b7', '#f5eee5', '#b09a80', '#fffaf3', '#252e38'],
  ['product-1', 'Floral Print Casual Sneakers', 'Floral Sneakers', '#b6c9c1', '#e9f2ec', '#8ba99b', '#f6fff9', '#253d35'],
  ['product-2', 'Beige Comfort Slide Sandals', 'Comfort Slides', '#d2bda5', '#f6eadb', '#ad9478', '#fff9ef', '#403329'],
  ['product-3', 'Performance Running Shoes', 'Running Shoes', '#98c0d4', '#e0f1f8', '#6999b1', '#f2fbff', '#20394c'],
  ['product-4', 'Kids Floral Garden Clogs', 'Garden Clogs', '#a8c5ae', '#e3f0df', '#7fa188', '#f5fff0', '#2b4432'],
  ['product-5', 'Classic Black Ankle Boots', 'Ankle Boots', '#6d7177', '#b7b8ba', '#484d54', '#e7e8ea', '#171e27'],
  ['product-6', 'Premium Casual Sneakers', 'Casual Sneakers', '#d1ae9c', '#f7e9df', '#b18c77', '#fff8f2', '#48372d'],
  ['product-7', 'Elegant Bow Block Heels', 'Block Heels', '#c6b5ad', '#f1e6e1', '#aa8e82', '#fff7f2', '#45342f'],
  ['product-8', 'Retro Orange Canvas Sneakers', 'Retro Canvas', '#e7a17f', '#ffdfc6', '#c77952', '#fff3e5', '#512c1a'],
  ['product-9', 'Classic Blue Slip Sneakers', 'Blue Sneakers', '#8fa4bf', '#dde8f6', '#657e9f', '#f2f7ff', '#273a55'],
].map(([id, name, label, bgA, bgB, bgDeep, glow, ink]) => ({id, name, label, bgA, bgB, bgDeep, glow, ink, subtitle: copy[id][0], description: copy[id][1], image: `/images/animated-hero/${id}.webp`}));
export const clampIndex = (index, length = slides.length) => Math.max(0, Math.min(length - 1, index));
