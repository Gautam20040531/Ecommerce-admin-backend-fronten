# 🚀 MERN Stack Ecommerce Project Setup & Testing Guide

This guide provides a comprehensive step-by-step walkthrough to get all three modules of the **Minitos Ecommerce** platform running and tested on your local Windows system.

---

## 📂 Project Architecture Overview

The codebase is split into three main modules:
*   **Backend (`EcommerceBackend`)**: Node.js & Express API, interacting with MongoDB, Cloudinary, and Razorpay.
*   **Admin Frontend (`EcommerceAdmin`)**: React + Vite admin dashboard (running on Vite's default dev server).
*   **Client Storefront (`Ecommece`)**: React + Create React App client storefront.

---

## 1. ⚙️ Step 1: Setting up the Backend (`EcommerceBackend`)

The backend requires several environment variables to connect to your database and external services (Cloudinary & Razorpay).

### A. Create a `.env` File
Create a new file named `.env` inside the `EcommerceBackend/` folder:
📂 Path: [EcommerceBackend/.env](file:///i:/STARTUP%20DAMO%20PROJICT/Ecommerce%20admin%20&%20backend%20&%20fronten/EcommerceBackend/.env)

Add the following environment variables (replace with your actual credentials):

```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_signing_secret_here

# Cloudinary Setup (For uploading banners and ads)
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

# Razorpay Setup (For payment processing)
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

> [!NOTE]
> *   If `JWT_SECRET` is left undefined, it will fallback to `"secretkey"`.
> *   Redis is present in config (`reddis.js`) but is currently **not active/imported** in the server files, so local Redis setup is **not** required.

### B. Install Dependencies & Launch
Open your terminal (PowerShell / Command Prompt), navigate to the backend directory, and run:

```bash
cd "i:\STARTUP DAMO PROJICT\Ecommerce admin & backend & fronten\EcommerceBackend"
npm install
npm run dev
```

### C. Verify Server Health
Once the server starts up successfully, open your browser and navigate to:
🌐 [http://localhost:3000/](http://localhost:3000/)

If running correctly, the page will display:
```text
You are connected
```
The terminal log will also output the list of all available active endpoints (e.g. `/api/category`, `/api/product`).

---

## 2. 🛡️ Step 2: Setting up the Admin Panel (`EcommerceAdmin`)

The admin dashboard is configured using React, TailwindCSS, and Vite.

### A. API Base URL Configurations
By default, the Admin panel has its APIs hardcoded to production servers:
*   In `ProductData.jsx`: `https://ecommercebackend-zniy.onrender.com/api/product`
*   In `Category.jsx`: `https://ecommercebackend-zniy.onrender.com/api/category`
*   In `SubCategoryCSv.jsx` / `CategoryCsv.jsx`: `https://backend.minutos.shop/api`
*   In `AdsBanner.jsx`: `https://backend.minutos.shop/api/ads`

If you want to test with your **local** running backend, you should update these URLs to `http://localhost:3000/api` in their respective files.

### B. Install Dependencies & Launch
Open another terminal tab or window, and run:

```bash
cd "i:\STARTUP DAMO PROJICT\Ecommerce admin & backend & fronten\EcommerceAdmin"
npm install
npm run dev
```

### C. Verify Admin Dashboard
Vite will start the dev server (typically on port `5173`). Open:
🌐 [http://localhost:5173/](http://localhost:5173/)

*   Verify that you can view pages, tables, and lists.
*   Try navigating to the **Products** and **Categories** sections to verify if products fetch successfully.

---

## 3. 🛍️ Step 3: Setting up the Customer Storefront (`Ecommece`)

The client-side storefront is a standard React app built using `react-scripts`.

### A. Install Dependencies & Launch
Open a third terminal tab or window, and run:

```bash
cd "i:\STARTUP DAMO PROJICT\Ecommerce admin & backend & fronten\Ecommece"
npm install
npm start
```

### B. Verify Storefront
React will start the dev server (typically on port `3000` or `3001` if `3000` is used by the backend). Open:
🌐 [http://localhost:3000/](http://localhost:3000/) (or the port shown in your terminal)

*   Verify the landing pages, slider banners, and categories load properly.
*   Interact with cards and try navigating through different sections like sweets, mithai, chocolates, etc.

---

## 🧪 E2E Manual Testing Checklist

When you are ready to test the end-to-end integration:

| Step | Action | Expected Outcome | Status |
|---|---|---|---|
| **1** | Run `EcommerceBackend` & check `http://localhost:3000` | Browser shows "You are connected" | 🟩 |
| **2** | Add a Category in the Admin Panel (`http://localhost:5173/`) | Category is created successfully in DB | 🟩 |
| **3** | Add a Product in the Admin Panel | Product is created successfully and linked to Category | 🟩 |
| **4** | Open Customer Storefront (`http://localhost:3000`) | New Category and Product appear on the landing page | 🟩 |
| **5** | Add Product to Cart & Login | OTP / login triggers correctly and proceeds to checkout | 🟩 |
