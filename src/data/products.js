/**
 * Centralized Product Catalogue for Shri Herbals.
 *
 * HOW TO MANAGE PRODUCTS:
 * - Edit any existing product object below to update its name, tagline, price, quantity,
 *   description, category, images, ingredients, suitableFor, features, howToUse, or precautions.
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
    tagline: "",
    price: 215,
    quantity: "100 ml",
    shortDescription:
      "A rich nourishing body oil for soft, supple and moisturized skin (100 ml).",
    description:
      "Ojas – A Herbal Body Elixir (After Bath Oil) by Shri Herbals is a rich nourishing body oil crafted for soft, supple and moisturized skin. Net Vol.: 100 ml.",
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
    ingredientsDescription: "",
    suitableFor: "",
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
    tagline: "Stronger Roots, Healthier Hair",
    price: 280,
    quantity: "100 ml",
    shortDescription:
      "Helps with dryness and frizziness and also reduces hair fall. A non-sticky hair oil that maintains natural shine.",
    description:
      "Helps with dryness and frizziness and also reduces hair fall. It is a non-sticky hair oil that maintains natural shine.",
    category: "Hair Care",
    images: [
      "/images/product-2/image-1.jpg",
      "/images/product-2/image-2.jpg",
      "/images/product-2/image-3.jpg",
      "/images/product-2/image-4.jpg",
    ],
    ingredients: [],
    ingredientsDescription:
      "A blend of carrier and essential oils like coconut, almond, olive, jojoba and mustard oils, along with handpicked and home-dried herbs and leaves like curry leaves, mehendi leaves, rosemary leaves and many more.",
    suitableFor: "",
    features: ["Handmade Herbal Hair Oil"],
    howToUse: "",
    precautions: "",
  },
  {
    id: 3,
    name: "Nabhi Tailam (Navel Oil)",
    tagline: "A Gentle Natural Blend for Your Inner Balance.",
    price: 290,
    quantity: "100 ml",
    shortDescription:
      "Supports overall body well-being. Traditionally used for gut-related issues. May help with joint stiffness and pain.",
    description:
      "Supports overall body well-being. Traditionally used for gut-related issues. May help with joint stiffness and pain.",
    category: "Traditional Wellness",
    images: [
      "/images/product-3/image-1.jpg",
      "/images/product-3/image-2.jpg",
      "/images/product-3/image-3.jpg",
      "/images/product-3/image-4.jpg",
    ],
    ingredients: [],
    ingredientsDescription:
      "Coconut oil, almond oil, mustard oil, lemongrass oil, ajwain and many more Ayurvedic herbs.",
    suitableFor: "",
    features: ["Unisex Product", "Traditional Herbal Formulation"],
    howToUse:
      "Apply 4 drops in the navel morning and evening (4 बूंदे नाभि में सुबह/शाम). Massage clockwise on stomach.",
    precautions: "Avoid use during pregnancy.",
  },
  {
    id: 4,
    name: "Mukh Tailam (Face Oil)",
    tagline: "Healthy Skin, Naturally You.",
    price: 105,
    quantity: "5 ml",
    shortDescription:
      "Gives a natural glow without looking oily or sticky. Nourishes deeply, suits even oily skin, and evens out patchy skin tone.",
    description:
      "It gives a natural glow to the skin without looking oily or sticky. Nourishes deeply with herbal ingredients. This is an oil that suits even oily skin. It also enhances skin texture and evens out patchy skin tone.",
    category: "Facial Skincare",
    images: [
      "/images/product-4/image-1.jpg",
      "/images/product-4/image-2.jpg",
      "/images/product-4/image-3.jpg",
      "/images/product-4/image-4.jpg",
    ],
    ingredients: [],
    ingredientsDescription:
      "A lovely blend of carrier and essential oils that suit all skin types, along with home-dried rose petals powder and many more skin-friendly herbs.",
    suitableFor: "",
    features: ["Handmade Herbal Face Oil"],
    howToUse: "Apply a few drops before bed.",
    precautions: "",
  },
  {
    id: 5,
    name: "Nikhar Ubtan (Herbal Face Pack)",
    tagline: "Naturally Beautiful Skin, The Herbal Way.",
    price: 125,
    quantity: "50 gm",
    shortDescription:
      "Helps in removing tan and brightens the skin. Helps with acne-prone and pigmented skin.",
    description:
      "Helps in removing tan and brightens the skin. Helps with acne-prone and pigmented skin.",
    category: "Herbal Face Pack",
    images: [
      "/images/product-5/image-1.jpg",
      "/images/product-5/image-2.jpg",
      "/images/product-5/image-3.jpg",
      "/images/product-5/image-4.jpg",
    ],
    ingredients: [],
    ingredientsDescription:
      "Multani Mitti Powder, Sandalwood Powder, Licorice Powder, Rose Petals Powder, Rosemary Leaves Powder and many more herbs.",
    suitableFor: "All skin types",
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
