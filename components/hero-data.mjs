// All names and source imagery come from the supplied Shoexo template.
// The shorter stage labels and color palettes are presentation choices.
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
].map(([id, name, label, bgA, bgB, bgDeep, glow, ink]) => ({id, name, label, bgA, bgB, bgDeep, glow, ink, image: `/images/animated-hero/${id}.webp`}));
export const clampIndex = (index, length = slides.length) => Math.max(0, Math.min(length - 1, index));
