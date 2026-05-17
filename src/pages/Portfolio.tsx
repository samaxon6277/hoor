import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Portfolio() {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    fetch("/api/projects")
      .then(res => res.json())
      .then(data => {
        setProjects(data);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="pt-32 text-center h-screen">Loading Portfolio...</div>;

  const categories = ["All", ...Array.from(new Set(projects.map(p => p.category)))];
  
  const filteredProjects = filter === "All" ? projects : projects.filter(p => p.category === filter);

  return (
    <div className="pt-24 min-h-screen bg-[#fcfcfc]">
      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <div className="inline-block px-3 py-1 border border-brand-grey text-brand-grey text-[10px] uppercase font-bold tracking-widest rounded-full mb-6">
            Curated Works
          </div>
          <h1 className="text-5xl md:text-7xl font-serif leading-tight mb-12">Our <span className="italic font-light">Portfolio</span></h1>
        
          <div className="flex flex-wrap justify-center gap-4 mb-24">
            {categories.map(c => (
              <button 
                key={c as string} 
                onClick={() => setFilter(c as string)}
                className={`px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-colors ${filter === c ? "bg-brand-charcoal text-white" : "border border-brand-light-grey text-brand-grey hover:border-brand-charcoal"}`}
              >
                {c as string}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-x-12 gap-y-24">
          {filteredProjects.map((proj, idx) => (
            <Link to={`/portfolio/${proj.slug}`} key={proj.id} className={`group block ${idx % 2 !== 0 ? 'md:mt-16' : ''}`}>
              <div className="overflow-hidden mb-6 aspect-[4/5] bg-[#e5e5e5] rounded-sm relative shadow-xl">
                <img src={proj.featured_image} alt={proj.title} className="w-full h-full object-cover grayscale-[20%] group-hover:scale-[1.03] transition-transform duration-700" />
                <div className="absolute inset-0 bg-brand-charcoal/5 group-hover:bg-transparent transition-colors"></div>
              </div>
              <div className="text-[10px] tracking-[0.2em] font-bold uppercase text-brand-green mb-3">{proj.category}</div>
              <h3 className="text-3xl font-serif mb-4 transition-colors">{proj.title}</h3>
              <p className="text-[#666666] text-sm leading-relaxed mb-6 line-clamp-2">{proj.description}</p>
              <span className="text-[10px] font-bold uppercase tracking-widest border-b border-brand-charcoal pb-1 transition-opacity group-hover:opacity-60 text-brand-charcoal">
                View Case Study
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
