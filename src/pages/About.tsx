import { motion } from "motion/react";

export default function About() {
  return (
    <div className="pt-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <h1 className="text-5xl font-serif mb-8 border-b pb-8">About Us</h1>
        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <h2 className="text-3xl font-serif mb-6">Our Vision</h2>
            <p className="text-brand-grey font-light leading-relaxed mb-6">
              Founded by Munna Mansoori, Hoor Interior Design was born from a passion for perfection. We believe that every space has a story waiting to be told through architecture, light, and material.
            </p>
            <p className="text-brand-grey font-light leading-relaxed">
              Serving the Delhi & NCR region, we specialize in high-end residential and commercial interiors, combining bespoke craftsmanship with modern sensibilities.
            </p>
          </div>
          <div>
            <img src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=800" alt="Munna Mansoori - Founder" className="w-full h-80 object-cover" />
          </div>
        </div>
      </div>
    </div>
  );
}
