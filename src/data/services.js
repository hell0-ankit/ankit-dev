const s = (slug, title, summary, bestFor, benefits, tags, need) => ({ slug, title, summary, bestFor, benefits, tags, need, image: `/images/${slug}.svg` });

export const services = [
  s("custom-website", "Custom Business Website", "A fast, secure website built from scratch to match your unique business brand.", "Brands and professionals who want custom design, fast loading and no theme restrictions.",
    ["Design made for your brand", "Fast, lightweight pages", "No theme limitations"], ["Custom Design", "Mobile Ready", "Fast Load"], "Your logo, content and a few websites you like."),
  s("cms-website", "CMS Website (WordPress)", "An easy-to-manage website where you can update pages and content yourself anytime.", "Local businesses, institutes and coaches who want to get online quickly on a smaller budget.",
    ["Easy dashboard", "Edit text, photos and blogs yourself", "Quicker, budget-friendly launch"], ["WordPress", "Easy Edit", "Blog Ready"], "Your page list, text, photos and any domain or hosting you already have."),
  s("custom-ecommerce", "Custom E-Commerce Store", "A tailored online store with cart, user login, order tracking, and payments.", "Growing brands that need custom features, scalability and full control without monthly platform fees.",
    ["Product catalogue and cart", "Order tracking and admin panel", "Payment gateway integration"], ["Custom Store", "Payments", "Admin Panel"], "Product data, delivery rules and payment gateway account details."),
  s("cms-ecommerce", "CMS E-Commerce Store", "A ready-to-use online store to add products, manage orders, and run offers.", "Small businesses, boutiques and D2C sellers who want to start selling quickly on a budget.",
    ["Simple product editing", "Order management", "Coupons and offers"], ["WooCommerce", "Shopify", "Easy Manage"], "Product photos, prices, stock and delivery details."),
  s("landing-page", "SPA and Landing Pages", "A sleek single-page website built for high speed and better client inquiries.", "Product launches, personal portfolios, ad campaigns and lead generation.",
    ["One focused message", "Smooth, instant interactions", "Lead capture ready"], ["Landing Page", "Fast Load", "Modern UI"], "Your offer, audience and the action you want visitors to take."),
  s("web-apps", "Web Apps & Admin Portals", "Custom dashboards, booking systems, CRMs, and portals built for daily work.", "Startups and companies that want to turn manual work into online software.",
    ["Workflow built around your team", "Role-based access", "API integrations"], ["Dashboards", "Booking", "Portals"], "A description of your current process, user roles and sample data."),
];
