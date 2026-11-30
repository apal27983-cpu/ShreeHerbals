/**
 * Centralized Product Catalogue for Shree Herbals.
 *
 * HOW TO MANAGE PRODUCTS:
 * - Edit any existing product object below to update its name, description,
 *   category, images, ingredients, features, howToUse, or precautions.
 * - Add a new product by copying one of the blocks below, giving it a unique `id`,
 *   and placing its photos in `public/images/product-<id>/`.
 * - Remove a product by deleting its object from the `products` array.
 * - If fewer than 4 images exist for a product, the gallery automatically
 *   displays the available photos and shows clean botanical placeholders for the remaining slots.
 */

export const products = [
  {
    id: 1,
    name: "Ojas – A Herbal Body Elixir (After Bath Oil)",
    shortDescription:
      "A rich nourishing body oil for soft, supple and moisturized skin (100 ml).",
    description:
      "Ojas – A Herbal Body Elixir (After Bath Oil) by Shree Herbals is a rich nourishing body oil crafted for soft, supple and moisturized skin. Net Vol.: 100 ml.",
    category: "Bath & Body Care",
    images: [
      "/images/product-1/image-1.jpg",
      "/images/product-1/image-2.jpg",
      "/images/product-1/image-3.jpg",
      "/images/product-1/image-4.jpg",
    ],
    ingredients: [
      "Coconut Oil",
      "Almond Oil",
      "Jojoba Oil",
      "Sesame Oil",
      "Mustard Oil",
      "Olive Oil",
      "Essential Oil",
      "Rose Petals Powder",
      "Rosemary Leaves",
    ],
    features: [
      "Nourish • Moisturize • Glow",
      "Deep Nourishment",
      "Natural Goodness",
      "Healthy Glow",
      "Net Vol.: 100 ml",
    ],
    howToUse: "Use before or after your bath for an extra touch of care.",
    precautions: "For External Use Only. Avoid Contact with Eyes.",
  },
  {
    id: 2,
    name: "Kesh Tailam (Hair Oil)",
    shortDescription:
      "Handmade herbal hair oil (केश तैलम्) lovingly crafted by Shree Herbals.",
    description:
      "Kesh Tailam (केश तैलम् / Hair Oil) is a handmade herbal hair oil thoughtfully prepared in small batches by Shree Herbals.",
    category: "Hair Care",
    images: [
      "/images/product-2/image-1.jpg",
      "/images/product-2/image-2.jpg",
      "/images/product-2/image-3.jpg",
      "/images/product-2/image-4.jpg",
    ],
    ingredients: [],
    features: ["Handmade Herbal Hair Oil"],
    howToUse: "",
    precautions: "",
  },
  {
    id: 3,
    name: "Nabhi Tailam (Navel Oil)",
    shortDescription:
      "Traditional handmade herbal navel oil (नाभि तैलम्) by Shree Herbals. Unisex product.",
    description:
      "Nabhi Tailam (नाभि तैलम् / Navel Oil) is a handmade unisex herbal formulation by Shree Herbals for morning and evening topical navel massage.",
    category: "Traditional Wellness",
    images: [
      "/images/product-3/image-1.jpg",
      "/images/product-3/image-2.jpg",
      "/images/product-3/image-3.jpg",
      "/images/product-3/image-4.jpg",
    ],
    ingredients: [],
    features: ["Unisex Product", "Traditional Herbal Formulation"],
    howToUse:
      "Apply 4 drops in the navel morning and evening (4 बूंदे नाभि में सुबह/शाम). Massage clockwise on stomach.",
    precautions: "Avoid use during pregnancy.",
  },
  {
    id: 4,
    name: "Mukh Tailam (Face Oil)",
    shortDescription:
      "Handmade herbal facial oil (मुख तैलम्) crafted for evening skincare by Shree Herbals.",
    description:
      "Mukh Tailam (मुख तैलम् / Face Oil) is a handmade botanical facial oil prepared in small batches by Shree Herbals for a gentle bedtime skincare ritual.",
    category: "Facial Skincare",
    images: [
      "/images/product-4/image-1.jpg",
      "/images/product-4/image-2.jpg",
      "/images/product-4/image-3.jpg",
      "/images/product-4/image-4.jpg",
    ],
    ingredients: [],
    features: ["Handmade Herbal Face Oil"],
    howToUse: "Apply a few drops before bed.",
    precautions: "",
  },
  {
    id: 5,
    name: "Nikhar Ubtan (Herbal Face Pack)",
    shortDescription:
      "Handmade herbal face pack ubtan (निखार उबटन) by Shree Herbals. Unisex product.",
    description:
      "Nikhar Ubtan (निखार उबटन / Herbal Face Pack) is a traditional handmade unisex herbal face pack by Shree Herbals, suited for both dry and oily skin routines.",
    category: "Herbal Face Pack",
    images: [
      "/images/product-5/image-1.jpg",
      "/images/product-5/image-2.jpg",
      "/images/product-5/image-3.jpg",
      "/images/product-5/image-4.jpg",
    ],
    ingredients: [],
    features: ["Unisex Product", "Suitable for Dry & Oily Skin"],
    howToUse:
      "For Dry Skin: mix with Milk. For Oily Skin: mix with Rose Water.",
    precautions: "",
  },
];

export function getProductById(id) {
  const numericId = Number(id);
  return products.find((item) => item.id === numericId);
}
