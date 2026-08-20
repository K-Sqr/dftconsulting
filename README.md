# DFT Consulting — Next.js Edition

An elegant, premium React application built on Next.js, explicitly designed for high-net-worth small business owners.

## Tech Stack
- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Styling**: Tailwind CSS v4
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Typography**: Google Fonts (Cormorant Garamond for elegant serif headers, Inter for ultra-clean body text).

## Getting Started

1. Open your terminal in this directory (`dft-consulting-next`).
2. Install the dependencies (already done for you during creation, but if you need to reinstall):
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Design Decisions

- **Floating Aesthetics**: Removed all heavy, "boxy" borders and bands of color. The hero section now breathes with expansive negative space.
- **Elegant Typography**: `Cormorant Garamond` brings a refined, high-end editorial feel that instantly signals "premium", while `Inter` ensures maximum readability for complex financial text.
- **Sophisticated Palette Integration**: The original colors (Navy, Deep Navy, Rust, Gold, Cream) are preserved but used subtly. Rust is kept for deliberate accents, and Gold is used for elegant hairlines and decorative numbering.
- **Smooth Animations**: Implementing `Framer Motion` for staggered list reveals, soft fade-ups on scroll, and seamless hover transitions.
- **Asymmetric Balance**: Services and About sections now overlap or sit in offset grids, leaning into the premium portfolio aesthetics seen on high-end agency and personal brand sites.

## Editing Content
All content lives in `src/app/page.tsx`. Search for the text you want to change.
The bio is marked with `PLACEHOLDER BIO, REPLACE`.

## Deployment
You can deploy this effortlessly on [Vercel](https://vercel.com/):
1. Push this folder to a GitHub repository.
2. Import the repository in Vercel.
3. Vercel will automatically detect Next.js and build it.
