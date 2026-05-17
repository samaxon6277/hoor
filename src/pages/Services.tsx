import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Services() {
  const [services, setServices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/services")
      .then(res => res.json())
      .then(data => {
        setServices(data);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="pt-32 text-center h-screen">Loading Services...</div>;

  return (
    <div className="pt-24 min-h-screen bg-[#fcfcfc]">
      <div className="max-w-7xl mx-auto px-6 py-24">
        
        <div className="text-center mb-24">
          <div className="inline-block px-3 py-1 border border-brand-grey text-brand-grey text-[10px] uppercase font-bold tracking-widest rounded-full mb-6">
            Expertise
          </div>
          <h1 className="text-5xl md:text-7xl font-serif leading-tight">Our <span className="italic font-light">Services</span></h1>
        </div>

        <div className="grid md:grid-cols-3 gap-12 lg:gap-16">
          {services.map(srv => (
            <Link to={`/services/${srv.slug}`} key={srv.id} className="group block">
              <div className="overflow-hidden mb-6 aspect-[4/5] bg-[#e5e5e5] rounded-sm relative">
                <img src={srv.hero_image} alt={srv.title} className="w-full h-full object-cover grayscale-[20%] group-hover:scale-[1.03] transition-transform duration-700" />
                <div className="absolute inset-0 bg-brand-charcoal/10 group-hover:bg-transparent transition-colors"></div>
              </div>
              <h3 className="text-2xl font-serif mb-3 transition-colors">{srv.title}</h3>
              <p className="text-[#666666] font-light text-sm mb-6 leading-relaxed line-clamp-2">{srv.description}</p>
              <span className="text-[10px] font-bold uppercase tracking-widest border-b border-brand-charcoal pb-1 transition-opacity group-hover:opacity-60 text-brand-charcoal">
                Explore Detail
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
