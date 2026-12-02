# Shri Herbals — Product Catalogue Website

**Tagline:** *Naturally Handmade, Thoughtfully Crafted.*  
**Founder:** Ranu Garg

A lightweight, responsive product showcase website built with React, Vite, Tailwind CSS, React Router, and Lucide Icons. There is no backend, database, login, or shopping cart—all product details live in a single easy-to-edit file.

---

## 1. Quick Start: Running the Website Locally

Make sure [Node.js](https://nodejs.org/) (v18 or newer) is installed on your computer.

1. Open a terminal inside the `ShreeHerbals` project folder.
2. Install dependencies (only needed once):
   ```bash
   npm install
   ```
3. Start the local preview server:
   ```bash
   npm run dev
   ```
4. Open the local URL shown in the terminal (usually `http://localhost:5173`) in your browser.

To create a production build:
```bash
npm run build
```
The compiled static site will be saved inside the `dist/` folder.

---

## 2. Adding Your Brand Logo & Product Photos

### A. Brand Logo (Used Without Modification)
The original logo image is saved at:
```text
public/images/logo.jpg
```
- The website displays `logo.jpg` as-is (`object-contain`, with no color filters, cropping, or overlays).
- If you ever replace it with a `.png` or `.svg` file, update `logoPath` in `src/data/brand.js`:
  ```js
  logoPath: "/images/your-logo-file.png",
  ```

### B. Replacing Product Images (Including Ojas After Bath Oil)
Each product looks for up to 4 photos in its own folder inside `public/images/`:
- **Product 1 (Ojas After Bath Oil):**
  - `public/images/product-1/image-1.jpg` *(primary photo)*
  - `public/images/product-1/image-2.jpg`
  - `public/images/product-1/image-3.jpg`
  - `public/images/product-1/image-4.jpg`
- **Product 2:** `public/images/product-2/image-1.jpg` … `image-4.jpg`
- **Product 3:** `public/images/product-3/image-1.jpg` … `image-4.jpg`
- **Product 4:** `public/images/product-4/image-1.jpg` … `image-4.jpg`
- **Product 5:** `public/images/product-5/image-1.jpg` … `image-4.jpg`

**Tips:**
- Simply save your photo with the exact filename above (for example, `public/images/product-1/image-1.jpg`) and it will appear automatically.
- If a product currently has only 1 photo, that photo will display on the product card and main gallery, while the remaining thumbnail slots will automatically show clean botanical placeholders.
- If your photo is `.png` or `.webp` instead of `.jpg`, update the matching file extension inside `src/data/products.js`.

---

## 3. Editing Product Descriptions & Details

All product text lives in one file: **`src/data/products.js`**.

Open `src/data/products.js` in any text editor (such as Notepad, VS Code, or TextEdit) and update any field:

```js
{
  id: 1,
  name: "Ojas After Bath Oil",
  shortDescription: "One or two sentences shown on the homepage card.",
  description: "Full description shown on the product detail page.",
  category: "Bath & Body Care",
  images: [
    "/images/product-1/image-1.jpg",
    "/images/product-1/image-2.jpg",
    "/images/product-1/image-3.jpg",
    "/images/product-1/image-4.jpg",
  ],
  ingredients: ["Ingredient 1", "Ingredient 2"],
  features: ["Key feature 1", "Key feature 2"],
  howToUse: "Explain how to apply or use the product.",
  precautions: "Optional safety note (leave as \"\" if not needed).",
}
```

Save the file and the website updates immediately.

---

## 4. Adding or Removing Products

Open **`src/data/products.js`**:

- **To add a new product:**
  1. Create a folder such as `public/images/product-6/` and place `image-1.jpg` (and optional `image-2.jpg` to `image-4.jpg`) inside it.
  2. Copy one of the existing product `{ ... }` blocks inside `products` in `src/data/products.js`, paste it at the end of the array (before the closing `]`), give it a new unique `id` (e.g., `id: 6`), and update its text and image paths.
- **To remove a product:**
  - Delete its `{ ... },` block from the `products` array in `src/data/products.js`.

---

## 5. Updating Gifting Photos & Showcase Video (`/gifting`)

All Wedding Return Favours, Corporate Gifting, Customised Gift Hampers, and gallery items are managed in **`src/data/gifting.js`**, with separate media folders:

- **Gifting Photographs:** Place your photographs inside `public/gifting/images/`:
  - `wedding-favour-1.jpg`
  - `wedding-favour-2.jpg`
  - `corporate-gift-1.jpg`
  - `corporate-gift-2.jpg`
  - `custom-hamper-1.jpg`
  - Optional video thumbnail poster: `video-poster.jpg`
- **Gifting Showcase Video (20–25 sec MP4):** Place your original video at:
  - `public/gifting/video/gifting-showcase.mp4`

Until a photo or video file is added, the website automatically renders clean botanical placeholders with zero broken links.

---

## 6. Updating Contact Details

All brand contact information (phone, email, Instagram, tagline) is stored in **`src/data/brand.js`**. Editing it there updates the header, contact section, product enquiry box, gifting CTA, and footer everywhere at once.

---

## 7. Deploying to Vercel or Netlify

Both `vercel.json` and `public/_redirects` are already included so direct links like `/product/1` work properly after deployment.

### Option A: Deploy with Vercel
1. Push this project folder to a GitHub repository (or install the Vercel CLI with `npm i -g vercel`).
2. Go to [vercel.com](https://vercel.com), click **Add New → Project**, and import your repository.
3. Vercel automatically detects **Vite**:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**.

### Option B: Deploy with Netlify
1. Run `npm run build` locally (or connect your GitHub repo on [netlify.com](https://www.netlify.com)).
2. If deploying via drag-and-drop: drag the generated **`dist/`** folder onto Netlify Drop (`app.netlify.com/drop`).
3. If connecting via Git:
   - **Build Command:** `npm run build`
   - **Publish Directory:** `dist`
