/**
 * Centralized Gifting Data for Shri Herbals (Wedding Return Favours,
 * Corporate Gifting, Customised Gift Hampers, Gallery Photos & Video).
 *
 * HOW TO ADD OR REPLACE GIFTING ASSETS:
 * - Place gifting photos inside `public/gifting/images/`
 * - Place your 20–25s MP4 video at `public/gifting/video/gifting-showcase.mp4`
 *   (and optional poster image at `public/gifting/images/video-poster.jpg`).
 */

export const GIFTING_INFO = {
  eyebrow: "Thoughtful Gifting by Shri Herbals",
  mainHeading: "Make Every Occasion Naturally Special.",
  subheading:
    "Thoughtfully curated gifting experiences, beautifully customised with natural herbal products, plants, and meaningful little details.",
  supportingDescription:
    "From wedding celebrations to corporate occasions, Shri Herbals brings you thoughtfully customised gifting solutions. Create memorable hampers featuring our handmade herbal products, beautiful plants, and other items of your choice.",
  categories: [
    {
      id: "wedding-favours",
      title: "Wedding Return Favours",
      shortText:
        "Handmade packaging, natural jute potlis, personalised thank-you tags, and herbal combinations.",
    },
    {
      id: "corporate-gifting",
      title: "Corporate Gifting",
      shortText:
        "Thoughtful natural gift sets with personalised corporate tags for clients, teams, and events.",
    },
    {
      id: "custom-hampers",
      title: "Customised Gift Hampers",
      shortText:
        "Combine our handmade herbal products with plants and other items tailored to your occasion.",
    },
  ],
};

export const WEDDING_FAVOURS = {
  heading: "Wedding Return Favours",
  description:
    "Add a thoughtful touch to your special celebrations with beautifully curated wedding return favours. Choose from elegant handmade packaging, personalised tags, natural herbal products, and customised gifting combinations.",
  highlights: [
    "Transparent premium gift bags",
    "Natural jute potli packaging",
    "Personalised thank-you tags",
    "Small decorative gifting arrangements",
    "Customised herbal gift combinations",
  ],
  previewImages: [
    {
      src: "/gifting/images/wedding-favour-1.jpg",
      alt: "Shri Herbals wedding return favour arrangement with handmade packaging and personalised tag",
      caption: "Wedding Return Favour Showcase 1",
    },
    {
      src: "/gifting/images/wedding-favour-2.jpg",
      alt: "Shri Herbals wedding return favour in natural jute potli and decorative herbal gift presentation",
      caption: "Wedding Return Favour Showcase 2",
    },
  ],
};

export const CORPORATE_GIFTING = {
  heading: "Corporate Gifting",
  description:
    "Make your business relationships more meaningful with thoughtful and personalised corporate gifts. Shri Herbals offers customised gifting combinations for companies, employees, clients, business events, and special occasions.",
  highlights: [
    "Premium herbal gift hampers",
    "Natural product gift sets",
    "Elegant packaging",
    "Personalised corporate tags",
    "Customised gifting combinations",
  ],
  previewImages: [
    {
      src: "/gifting/images/corporate-gift-1.jpg",
      alt: "Shri Herbals single transparent corporate gift bag with natural jute potlis and botanical desk setting",
      caption: "Corporate Gift Bag Presentation",
    },
    {
      src: "/gifting/images/corporate-gift-2.jpg",
      alt: "Shri Herbals bulk corporate gifting collection arranged with natural jute potlis and personalised brand tags",
      caption: "Bulk Corporate Gifting Set",
    },
  ],
};

export const CUSTOM_HAMPERS = {
  eyebrow: "Customised Gift Hampers",
  headline: "Your Gifts, Your Choice.",
  description:
    "Create your own customised gift hamper by combining our natural handmade herbal products with beautiful plants or any other gifting items of your choice. We bring your gifting ideas to life with thoughtful presentation and personalised packaging.",
  availabilityNote:
    "Discuss your preferred combinations, packaging styles, and customisation requirements directly with us. Combination and item availability is confirmed upon enquiry.",
  previewImage: {
    src: "/gifting/images/custom-hamper-1.jpg",
    alt: "Shri Herbals customised gift hamper combining handmade herbal products and botanical elements",
    caption: "Customised Gift Hamper Arrangement",
  },
};

export const GIFTING_GALLERY = {
  heading: "Explore Our Gifting Creations",
  subheading:
    "Real gifting arrangements, wedding return favours, and personalised hamper presentations crafted by Shri Herbals.",
  photos: [
    {
      id: "wedding-1",
      src: "/gifting/images/wedding-favour-1.jpg",
      alt: "Wedding return favour gift arrangement by Shri Herbals",
      title: "Wedding Return Favour",
      category: "Wedding Favours",
    },
    {
      id: "wedding-2",
      src: "/gifting/images/wedding-favour-2.jpg",
      alt: "Natural jute potli and personalised thank-you tag wedding favour by Shri Herbals",
      title: "Jute Potli & Thank-You Tag Favour",
      category: "Wedding Favours",
    },
    {
      id: "corporate-1",
      src: "/gifting/images/corporate-gift-1.jpg",
      alt: "Corporate herbal gift bag presentation by Shri Herbals",
      title: "Corporate Gift Bag",
      category: "Corporate Gifting",
    },
    {
      id: "corporate-2",
      src: "/gifting/images/corporate-gift-2.jpg",
      alt: "Bulk corporate gifting bags arranged by Shri Herbals",
      title: "Corporate Gifting Collection",
      category: "Corporate Gifting",
    },
    {
      id: "hamper-1",
      src: "/gifting/images/custom-hamper-1.jpg",
      alt: "Customised botanical gift hamper with herbal products and plant by Shri Herbals",
      title: "Customised Botanical Hamper",
      category: "Custom Hampers",
    },
  ],
  video: {
    src: "/gifting/video/Shri%20Herbals%20Video.mp4",
    poster: "/gifting/images/video-poster.jpg",
    title: "Shri Herbals Gifting Showcase",
    description:
      "A short 20–25 second walkthrough of our wedding return favours, handmade packaging, and customised hampers.",
  },
};

export const GIFTING_CTA = {
  heading: "Let's Create Something Special Together.",
  description:
    "Planning a wedding, celebrating a special occasion, or looking for thoughtful corporate gifts? Get in touch with us to discuss your customised gifting requirements.",
  whatsappMessage:
    "Hello Shri Herbals! I am interested in customised wedding return favours/corporate gifting. I would like to know more about your gifting options.",
};
