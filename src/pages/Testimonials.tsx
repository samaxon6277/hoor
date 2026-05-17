import { useEffect, useState } from "react";
import { Star } from "lucide-react";

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/testimonials")
      .then(res => res.json())
      .then(data => {
        setTestimonials(data);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="pt-32 text-center h-screen">Loading Testimonials...</div>;

  return (
    <div className="pt-24 min-h-screen bg-[#fcfcfc]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-24">
        
        <div className="text-center mb-24">
          <div className="inline-block px-3 py-1 border border-brand-grey text-brand-grey text-[10px] uppercase font-bold tracking-widest rounded-full mb-6">
            Client Stories
          </div>
          <h1 className="text-5xl md:text-7xl font-serif leading-tight">What Our <br/><span className="italic font-light">Clients Say</span></h1>
          <p className="text-[#666666] mt-6 max-w-lg mx-auto">Our commitment to excellence translates into spaces that our clients love living and working in.</p>
        </div>
        
        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {testimonials.map(t => (
            <div key={t.id} className="break-inside-avoid bg-white p-10 rounded-sm shadow-xl border border-brand-light-grey group hover:-translate-y-1 transition-transform duration-300">
              <div className="flex justify-between items-start mb-6">
                <div className="flex space-x-1 text-brand-green">
                  {[...Array(t.rating || 5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <span className="text-[10px] uppercase tracking-widest text-[#c1c1c1] font-bold">{t.service}</span>
              </div>
              <p className="text-brand-charcoal text-base leading-relaxed mb-8 font-serif italic text-pretty">"{t.review}"</p>
              <div className="flex items-center pt-6 border-t border-brand-light-grey">
                <img src={t.image} alt={t.client_name} className="w-12 h-12 rounded-full object-cover mr-4 border-2 border-brand-light-grey" />
                <div>
                  <div className="text-sm font-bold uppercase tracking-wider text-brand-charcoal">{t.client_name}</div>
                  <div className="text-[10px] text-brand-grey uppercase tracking-widest block mt-1">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

