import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import fs from "fs";

// Mock Database System using JSON file to persist between recompiles
const DB_FILE = path.join(process.cwd(), "mock-db.json");

interface DBState {
  projects: any[];
  services: any[];
  testimonials: any[];
  inquiries: any[];
}

const defaultDb: DBState = {
  projects: [
    {
      id: "proj-1",
      title: "Luxury Modern Living Room",
      slug: "luxury-modern-living-room",
      category: "Living Room",
      description: "A high-end minimal living room with panoramic city views, plush brown leather sofas, and a sleek rug.",
      featured_image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1200",
      images: [
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1200",
        "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=1200"
      ],
      location: "South Ex, Delhi",
      completion_date: "2023-11-15",
      materials_used: "Italian Marble, Walnut Wood, Brass accents",
      client_requirements: "Elegant and spacious area for hosting high-profile guests.",
      created_at: new Date().toISOString()
    },
    {
      id: "proj-2",
      title: "High-End Minimalist Bedroom",
      slug: "high-end-minimalist-bedroom",
      category: "Bedroom",
      description: "A calming sanctuary featuring muted tones, ambient lighting, and bespoke furniture.",
      featured_image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&q=80&w=1200",
      images: [
        "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&q=80&w=1200"
      ],
      location: "Gurgaon",
      completion_date: "2024-01-20",
      materials_used: "Egyptian Cotton, Oak Wood, Suede",
      client_requirements: "A serene escape from the busy city life.",
      created_at: new Date().toISOString()
    },
    {
      id: "proj-3",
      title: "Bespoke Modular Kitchen",
      slug: "bespoke-modular-kitchen",
      category: "Kitchen",
      description: "A state-of-the-art culinary space built with German precision and luxury finishes.",
      featured_image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=1200",
      images: [
        "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=1200"
      ],
      location: "Vasant Vihar, Delhi",
      completion_date: "2023-08-10",
      materials_used: "Quartz Countertops, Soft-close German hinges, Fluted Glass",
      client_requirements: "Modern looks with massive storage capability.",
      created_at: new Date().toISOString()
    }
  ],
  services: [
    {
      id: "srv-1",
      title: "Modular Kitchen",
      slug: "modular-kitchen",
      description: "State-of-the-art, customized kitchen designs tailored for modern homes.",
      hero_image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=1200",
      features: ["German Hardware", "Custom Cabinets", "Quartz Countertops"],
      faqs: [{q: "How long does it take?", a: "Typically 3-4 weeks from approval."}]
    },
    {
      id: "srv-2",
      title: "Luxury Bedroom",
      slug: "luxury-bedroom",
      description: "Sophisticated bedroom interiors prioritizing comfort and elegance.",
      hero_image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&q=80&w=1200",
      features: ["Custom Wardrobes", "Ambient Lighting", "Premium Fabrics"],
      faqs: [{q: "Do you provide false ceilings?", a: "Yes, coordinated ceiling designs."}]
    },
    {
      id: "srv-3",
      title: "Living Room",
      slug: "living-room",
      description: "Create a stunning first impression with our luxury living room designs.",
      hero_image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1200",
      features: ["Custom Furniture", "Wall Paneling", "Acoustic Treatment"],
      faqs: [{q: "Can you incorporate existing furniture?", a: "Yes, we evaluate and fit them in."}]
    }
  ],
  testimonials: [
    {
      id: "t-1",
      client_name: "Olivia Martinez",
      role: "Homeowner, Delhi",
      review: "Working with Hoor Interior Design was phenomenal. They understood our vision perfectly and executed it with flawless precision.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
      created_at: new Date().toISOString()
    },
    {
      id: "t-2",
      client_name: "Rahul Verma",
      role: "CEO, Tech Startup Gurgaon",
      review: "The commercial interior project was delivered on time and looks ultra-premium. It has totally changed our office vibe.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
      created_at: new Date().toISOString()
    }
  ],
  inquiries: []
};

// Simple load/save to simulate DB
function loadDb(): DBState {
  try {
    if (fs.existsSync(DB_FILE)) {
      const data = fs.readFileSync(DB_FILE, "utf-8");
      return JSON.parse(data);
    }
  } catch (e) {
    console.error("Failed to load db file, using defaults");
  }
  return defaultDb;
}

function saveDb(state: DBState) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(state, null, 2));
  } catch (e) {
    console.error("Failed to save db file");
  }
}

let db = loadDb();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // === API ROUTES ===
  app.get("/api/health", (req, res) => res.json({ status: "ok" }));

  // Projects API
  app.get("/api/projects", (req, res) => {
    res.json(db.projects);
  });
  
  app.get("/api/projects/:slug", (req, res) => {
    const proj = db.projects.find((p) => p.slug === req.params.slug);
    if (!proj) return res.status(404).json({ error: "Not found" });
    res.json(proj);
  });

  // Services API
  app.get("/api/services", (req, res) => {
    res.json(db.services);
  });

  app.get("/api/services/:slug", (req, res) => {
    const srv = db.services.find((s) => s.slug === req.params.slug);
    if (!srv) return res.status(404).json({ error: "Not found" });
    res.json(srv);
  });

  // Testimonials API
  app.get("/api/testimonials", (req, res) => {
    res.json(db.testimonials);
  });

  // Inquiries / Leads API
  app.post("/api/inquiries", (req, res) => {
    const newInquiry = {
      id: "inq-" + Date.now(),
      ...req.body,
      status: "New",
      created_at: new Date().toISOString()
    };
    db.inquiries.push(newInquiry);
    saveDb(db);
    res.status(201).json({ success: true, inquiry: newInquiry });
  });

  // Admin Inquiries API
  app.get("/api/admin/inquiries", (req, res) => {
    // In a real app, authorize with JWT here
    res.json(db.inquiries);
  });

  // === FRONTEND/VITE MIDDLEWARE ===
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Note: Use wildcard fallback for React Router
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
