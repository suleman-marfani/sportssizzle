# SportSizzle — Setup & Vercel Deployment Guide

## Files in This Project
```
sportsizzle/
├── index.html    ← Main website
├── style.css     ← All styles
├── script.js     ← All JavaScript (products, cart, checkout)
└── README.md     ← This guide
```

---

## STEP 1: Customize Your Details

Open `script.js` in VS Code and change these at the very top:

```javascript
const CONFIG = {
  storeEmail: "sportsizzle.orders@gmail.com",   // ← YOUR Gmail address
  whatsappNumber: "923001234567",                // ← YOUR WhatsApp (92 + number, no +)
  storeName: "SportSizzle",
  currency: "Rs"
};
```

---

## STEP 2: Test Locally in VS Code

1. Open VS Code
2. Open the `sportsizzle` folder: **File → Open Folder**
3. Install the **Live Server** extension (search in Extensions tab)
4. Right-click `index.html` → click **"Open with Live Server"**
5. Your browser will open at `http://127.0.0.1:5500`

---

## STEP 3: Deploy to Vercel (FREE)

### Option A — Drag & Drop (Easiest, no account needed for Git)

1. Go to **https://vercel.com** and create a free account (use your Gmail)
2. On the dashboard, click **"Add New Project"**
3. Scroll down and click **"Deploy a folder"** or use the **drag-and-drop** option
4. Drag your entire `sportsizzle` folder onto the Vercel page
5. Click **Deploy**
6. Vercel gives you a live URL like: `https://sportsizzle.vercel.app`
7. Done! ✅

### Option B — Via GitHub (Recommended for updates)

1. Create a free account at **https://github.com**
2. Create a new repository called `sportsizzle`
3. Upload your 3 files (`index.html`, `style.css`, `script.js`)
4. Go to **https://vercel.com** → Sign in with GitHub
5. Click **"New Project"** → Select your `sportsizzle` repository
6. Click **Deploy**
7. Every time you update files on GitHub, Vercel auto-deploys ✅

---

## STEP 4: Custom Domain (Optional)

In Vercel dashboard → Your project → **Settings → Domains**
- Add your domain (e.g. `sportsizzle.pk`) if you have one
- Vercel provides free HTTPS/SSL automatically

---

## How Orders Work

When a customer places an order:

1. **COD (Cash on Delivery):** Their email app opens with the full order pre-filled. They send it to your Gmail. You receive the order and call them to confirm.

2. **EasyPaisa / JazzCash:** Customer enters Transaction ID. Email app opens with details.

3. **Bank Transfer:** Same as EasyPaisa with bank reference.

4. **WhatsApp button** on success screen sends the full order to your WhatsApp too.

### Want Automatic Email (no email app needed)?

Sign up free at **https://emailjs.com**:
1. Create account → Add "Email Service" (connect your Gmail)
2. Create an Email Template
3. Get your `Service ID`, `Template ID`, `Public Key`
4. In `script.js`, find the `placeOrder()` function and add EmailJS
   - Full guide: https://www.emailjs.com/docs/tutorial/overview/

---

## Updating Products

Open `script.js` and find the `PRODUCTS` array. Each product looks like:

```javascript
{
  id: 1,
  name: "Pro English Willow Bat",
  cat: "cricket",          // cricket | tennis | accessories
  price: 12500,            // price in Rs
  emoji: "🏏",             // emoji shown if image fails
  img: "URL_TO_IMAGE",     // free image URL from unsplash.com
  specs: "Description here",
  popular: true            // shows first when sorted by Popular
}
```

To add a new product, copy one block, change the `id` (must be unique), and update the details.

For free product images, go to **https://unsplash.com**, search your product, open an image, right-click → Copy image address.

---

## Need Help?

WhatsApp: +92 300 123 4567
Email: sportsizzle.orders@gmail.com
