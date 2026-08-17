# Terona High Jewellery | Modern E-Commerce Experience

A premium, luxury editorial web application built for the House of Terona. This project pushes the boundaries of modern web design with fluid typography, immersive parallax effects, and butter-smooth scrolling animations powered by GSAP.

![Terona Preview](public/assets/brand-story.png)

## 💎 Features

- **High-End Editorial Design:** Typography-driven layouts utilizing `Bodoni Moda` and a sophisticated color palette (Emerald Green, Red Satin, Gold/Beige, and Deep Black).
- **Advanced GSAP Animations:** Custom animation hooks including `FadeInUp`, `SlideInRight`, `ParallaxLayer`, and staggered reveal effects synced precisely to scroll position.
- **Fluid Smooth Scrolling:** Integrated `Lenis` for a hardware-accelerated, frictionless scrolling experience.
- **Hyper-Responsive Layouts:** Meticulously optimized for all screen sizes, from mobile devices to ultra-wide desktop monitors, ensuring no horizontal scrollbar blowouts.
- **Dynamic Interactions:** Magnetic buttons, cursor-following glows, ambient noise overlays, and interactive hover states.

## 🚀 Tech Stack

- **Framework:** [React](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Animations:** [GSAP (GreenSock Animation Platform)](https://gsap.com/) + `ScrollTrigger`
- **Smooth Scrolling:** [Lenis](https://lenis.studiofreight.com/)
- **Icons:** [Lucide React](https://lucide.dev/)

## 📁 Project Structure

- `src/components/` - The core building blocks of the UI.
  - `Hero.jsx` - Parallax red satin hero with elegant typography.
  - `CollectionsSection.jsx` - Split-screen sticky scroll reveal.
  - `EditorialSection.jsx` - Brand story with right-slide images.
  - `FAQSection.jsx` & `ContactSection.jsx` - Interactive accordions and hover-state maps.
  - `Footer.jsx` - Cascading bottom navigation.
- `src/utils/animations.jsx` - Centralized GSAP custom animation hooks and wrappers.
- `src/lib/gsap-setup.js` - Global GSAP and ScrollTrigger configuration.

## 🛠️ Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/shubhranshux/jewellery-store-website.git
   ```

2. Navigate to the project directory:
   ```bash
   cd jewellery-store-website
   ```

3. Install the dependencies:
   ```bash
   npm install
   ```

### Development Server

Start the development server with Hot Module Replacement (HMR):

```bash
npm run dev
```

### Production Build

To build the application for production:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## 📝 License

This project is proprietary and built specifically for the Terona brand. All rights reserved.
