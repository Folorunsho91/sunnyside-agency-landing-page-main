# 🌐 Creative Agency Landing Page

A fully responsive **landing page** for a creative agency (inspired by Sunnyside).  
This project demonstrates modern front‑end development practices, including **semantic HTML5**, **responsive CSS with custom properties**, and **vanilla JavaScript interactivity**.

---

## 📖 Table of Contents

- [Overview](#-overview)
- [Project Structure](#-project-structure)
- [Technologies Used](#-technologies-used)
- [CSS Highlights](#-css-highlights)
- [JavaScript Functionality](#-javascript-functionality)
- [Features](#-features)
- [Installation & Usage](#-installation--usage)
- [Progressive Web App (PWA)](#-progressive-web-app-pwa)
- [Preview](#-preview)
- [Future Improvements](#-future-improvements)

---

## 📋 Overview

The landing page highlights:

- A **hero section** with navigation and call‑to‑action
- **Feature sections** with alternating text and imagery
- **Service highlights** (Graphic Design & Photography)
- **Client testimonials**
- An **image gallery**
- A **footer** with navigation and social links

---

## 📂 Project Structure

project-root/ │── index.html # Main HTML file │── css/ │ ├── style.css # Core styling │ └── media.css # Additional responsive rules │── images/ # Logos, hero images, gallery, profile photos │── script.js # JavaScript for mobile navigation │── manifest.webmanifest # PWA manifest

---

## 🏗️ Technologies Used

- **HTML5** → Semantic structure, accessibility, SEO‑friendly tags
- **CSS3** → Custom properties (CSS variables), Flexbox, Grid, responsive typography, hover effects, media queries
- **JavaScript (ES6)** → DOM manipulation for mobile navigation toggle
- **Google Fonts** → _Barlow_ (sans‑serif) and _Fraunces_ (serif)
- **PWA Support** → Manifest file, icons for multiple platforms

---

## 🎨 CSS Highlights

- **Design System with Variables**  
  Defined in `:root` for colors, typography, and spacing:
  ```css
  --primary-yellow-500: hsl(51, 100%, 49%);
  --neutral-grey-600: hsl(213, 9%, 39%);
  --h1-font-size: clamp(5.2rem, 2.5rem + 3vw, 6.8rem);
  - Responsive Typography using clamp() for fluid scaling.
  --Layout:
  --Flexbox for navigation, footer, and testimonials.
  ```
- CSS Grid for features and gallery.
- Interactive Styles:
- Hover states for links and social icons.
- Underline effects on feature links using ::after.
- Media Queries:
- Multiple breakpoints (1280px, 1024px, 768px, 600px, 400px) for adaptive layouts.
- Mobile‑first adjustments (hamburger menu, stacked testimonials, smaller gallery grids).

## 🚀 Features

- Responsive Design: Works seamlessly across desktop, tablet, and mobile
- Accessible Navigation: Clear structure with semantic tags
- Modern Typography: Uses Google Fonts with fluid scaling
- Interactive Elements: Hover effects, animated link highlights, mobile nav toggle
- PWA Ready: Includes manifest and icons for installable web app support

## 🛠️ Installation & Usage

- Clone the repository:
  git clone https://github.com/your-username/creative-agency-landing.git
- Navigate into the project folder:
  cd creative-agency-landing
- Open index.html in your browser

## 📱 Progressive Web App (PWA)

- Includes manifest.webmanifest for installable web app support
- Provides favicon, Apple touch icon, and Android icon
