# NextZen Boilerplate – Performance Meets Simplicity

**NextZen Boilerplate** is a modern starter template built with **Next.js 15+** and **Tailwind CSS v4+**, designed for speed, simplicity, and flexibility. It comes with a clean folder structure, SEO-friendly setup, and pre-built components, making it the perfect starting point for websites, portfolios, blogs, or SaaS applications.

With performance-focused optimizations, responsive design, and easy customization, you can launch projects faster without spending time on initial setup. Whether you’re a beginner or an experienced developer, **NextZen Boilerplate** gives you a solid foundation to build beautiful, scalable, and production-ready websites with ease.

## 📌 Features

- ⚡ **Next.js 15** – App Router + Server Components
- 🎨 **Tailwind CSS** – Utility-first CSS framework
- 🔍 **SEO Optimized** – Pre-configured meta tags, `robots.txt`, `sitemap.xml`
- 📄 **Pre-built Static Pages** – Privacy Policy, Terms of Service, About Us, Contact
- 📊 **Analytics Ready** – Google Analytics integration
- 💰 **Google AdSense Ready** – Built-in AdSense script support
- 📂 **Clean & Scalable Folder Structure**
- 🌐 **Social Sharing Optimized** – Open Graph & Twitter meta tags
- 🔒 `.htaccess` file for shared hosting deployments
- ✅ **TypeScript** + ESLint + Prettier setup

## 📁 Folder Structure

```
public/
 ├── assets/images/      # Favicons, OG Images, Touch Icons
 ├── .htaccess           # Shared hosting configuration
 └── ads.txt             # AdSense Ads file

src/
 ├── app/                # App Router pages
 │   ├── about-us/
 │   ├── contact-us/
 │   ├── privacy-policy/
 │   ├── terms-of-service/
 │   ├── layout.tsx
 │   ├── not-found.tsx
 │   ├── page.tsx
 │   ├── robots.ts
 │   └── sitemap.ts
 │
 ├── components/         # Components
 │   ├── layout/
 │   └── sections/
 │
 ├── lib/                # Utilities
 │   ├── adsense.tsx
 │   ├── analytics.tsx
 │   └── seo.ts
 │
 └── styles/
     └── index.css       # Tailwind styles
```

## 🚀 Getting Started

### 1️⃣ Clone the repository

```bash
git clone https://github.com/mukeshkushwahae/nextzen-boilerplate
cd nextzen-boilerplate
```

### 2️⃣ Install dependencies

```bash
npm install
# or
yarn install
```

### 3️⃣ Run the development server

```bash
npm run dev
# or
yarn dev
```

### 4️⃣ Build for production

```bash
npm run build
npm run start
```

## 🔧 Environment Variables

Copy `.env.example` to `.env.local` and update values:

```env
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
NEXT_PUBLIC_GA_ID=G-XXXXXXX
NEXT_PUBLIC_ADSENSE_ID=ca-pub-XXXXXXX
```

## 📈 SEO & Performance

- ✅ **robots.txt** – Controls crawler access
- ✅ **sitemap.xml** – Helps search engines discover pages
- ✅ **Meta Tags** – Preloaded with dynamic and static tags
- ✅ **Open Graph & Twitter Cards** – Social sharing optimization
- ✅ **Favicons** – Multiple sizes for all devices

## 📜 License

This project is licensed under the [MIT License](https://github.com/mukeshkushwahae/nextzen-boilerplate/blob/main/LICENSE.md).

## 💬 Contributing

We welcome contributions!

1. Fork the repo
2. Create a new branch
3. Commit changes
4. Open a Pull Request

## 📢 Author

Created by **[Mukesh Kushwaha](https://github.com/mukeshkushwahae)**  
GitHub Repo → [NextZen Boilerplate](https://github.com/mukeshkushwahae/nextzen-boilerplate)

### 🌟 If you like this project, consider giving it a **star** on GitHub!
