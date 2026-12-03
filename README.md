Caution Coffee and Supply (Rehaul)

Hello, this is my quiz 1 and 2 submission. For context, the startup I chose is Caution Coffee and Supply, a specialty café, roastery, and coffee supply/equipment store in Angeles City, Pampanga (Angeles–Magalang Rd, Pulung Cacutud).

I built a rehaul of the website as a React Single-Page Application (SPA) because standard multi-page or template-heavy storefronts often feel clunky, slow to navigate, or cluttered when browsing beans, bar supplies, and equipment. The goal here was to keep the interface clean, direct, and easy to use using dark charcoal, warm ivory text, caution-yellow accents, Cormorant Garamond and Plus Jakarta Sans fonts, and plain Bootstrap styling without bloated extras.

Routes and Screens:

- Home: The main landing view introducing Caution Coffee and Supply, its theme, and quick access to the offerings and shopping flow.
- Catalog: Displays products (coffee beans, café supplies, and equipment/leasing) with category filtering, option/size selection, pricing in `₱`, and Add to Cart actions.
- Services: Outlines the roastery, supply, and equipment/bar support services offered by Caution Coffee and Supply.
- About: Covers the startup's background in Angeles City, Pampanga, what it focuses on, and the team behind it.
- Contact: Shows store location/contact details and an inquiry section for orders, supplies, or equipment questions.
- Fallback: Redirects unknown routes back to `/` so users don't get stuck on a broken path.
- Cart Drawer & Checkout View: Clicking the yellow cart icon in the header opens the slide-out cart drawer where you can change quantities, remove items, check the subtotal, and open the checkout view (contact, `Ship` or `Pickup` delivery, payment method, billing address option, optional tip, and total summary).

Disclaimer: This project was created as an academic/quiz web development build and is not an official commercial storefront operated by Caution Coffee and Supply.

How to Clone, Install, and Run: (Windows)
1. Install Git and Node.js (LTS).
2. Clone the repo and enter the folder:
   git clone https://github.com/Jemimah97/caution-coffee-rehaul.git
   cd caution-coffee-rehaul
3. Install packages and start the dev server:
   npm install
   npm run dev
4. Open the local URL shown in the terminal.

How to Clone, Install, and Run: (macOS)
1. Install Git and Node.js (LTS).
2. Clone the repo and enter the folder:
   git clone https://github.com/Jemimah97/caution-coffee-rehaul.git
   cd caution-coffee-rehaul
3. Install packages and start the dev server:
   npm install
   npm run dev
4. Open the local URL shown in the terminal.