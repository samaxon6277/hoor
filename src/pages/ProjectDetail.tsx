import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function ProjectDetail() {
  const { slug } = useParams();
  const [project, setProject] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/projects/${slug}`)
      .then(res => res.json())
      .then(data => {
        setProject(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [slug]);

  if (loading) return <div className="pt-32 text-center h-screen">Loading case study...</div>;
  if (!project || project.error) return <div className="pt-32 text-center h-screen">Project not found</div>;

  return (
    <div className="pt-24 min-h-screen bg-[#fcfcfc]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="mb-16">
          <Link to="/portfolio" className="inline-flex items-center text-[10px] font-bold uppercase tracking-widest text-[#666666] hover:text-brand-charcoal mb-12 transition-colors">
            <ArrowLeft size={14} className="mr-2" /> Back to Portfolio
          </Link>
          <div className="text-[10px] uppercase tracking-[0.2em] font-bold text-brand-green mb-6">{project.category}</div>
          <h1 className="text-5xl md:text-[80px] font-serif leading-[1] mb-8 italic">{project.title}</h1>
        </div>

        <div className="w-full aspect-[21/9] mb-24 overflow-hidden rounded-sm shadow-2xl">
          <img src={project.featured_image} alt={project.title} className="w-full h-full object-cover grayscale-[10%]" />
        </div>

        <div className="grid md:grid-cols-12 gap-16 mb-24">
          <div className="md:col-span-8">
            <h3 className="text-3xl font-serif mb-8 border-b border-brand-light-grey pb-4">Project Overview</h3>
            <p className="text-[#666666] font-light leading-relaxed text-lg mb-12">{project.description}</p>
            
            <h4 className="font-serif text-2xl mb-6">Client Requirements</h4>
            <p className="text-[#666666] font-light leading-relaxed mb-8">{project.client_requirements}</p>
          </div>
          <div className="md:col-span-4">
            <div className="bg-white p-10 border border-brand-light-grey shadow-xl rounded-sm sticky top-32">
              <h4 className="text-[10px] uppercase font-bold text-brand-green tracking-[0.2em] mb-8">Details</h4>
              
              <div className="mb-6 border-b border-[#EAEAEA] pb-4">
                <span className="block text-[10px] uppercase tracking-widest text-[#666666] mb-2">Location</span>
                <span className="font-serif text-lg">{project.location}</span>
              </div>
              
              <div className="mb-6 border-b border-[#EAEAEA] pb-4">
                <span className="block text-[10px] uppercase tracking-widest text-[#666666] mb-2">Client</span>
                <span className="font-serif text-lg">{project.client_name}</span>
              </div>
              
              <div className="mb-6 border-b border-[#EAEAEA] pb-4">
                <span className="block text-[10px] uppercase tracking-widest text-[#666666] mb-2">Area Scope</span>
                <span className="font-serif text-lg">{project.area_size}</span>
              </div>

              <div className="mb-6 border-b border-[#EAEAEA] pb-4">
                <span className="block text-[10px] uppercase tracking-widest text-[#666666] mb-2">Completion Date</span>
                <span className="font-serif text-lg">{new Date(project.completion_date).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</span>
              </div>
              
              <div className="mb-6 border-b border-[#EAEAEA] pb-4">
                <span className="block text-[10px] uppercase tracking-widest text-[#666666] mb-2">Design Style</span>
                <span className="font-serif text-lg">{project.design_style}</span>
              </div>

              <div>
                <span className="block text-[10px] uppercase tracking-widest text-[#666666] mb-2">Materials Signature</span>
                <span className="font-sans text-sm text-[#c1c1c1]">{project.materials_used}</span>
              </div>
            </div>
          </div>
        </div>

        {project.images?.length > 1 && (
          <div>
            <h3 className="text-3xl font-serif mb-12 border-b border-brand-light-grey pb-4">Gallery Showcase</h3>
            <div className="columns-1 md:columns-2 gap-8 space-y-8 pb-24">
              {project.images.map((img: string, idx: number) => (
                <div key={idx} className="break-inside-avoid overflow-hidden shadow-lg rounded-sm">
                   <img src={img} alt={`Gallery ${idx}`} className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700 grayscale-[10%]" />
                </div>
              ))}
            </div>
          </div>
        )}
        
        {/* Full-width CTA Banner at bottom of project */}
        <div className="bg-[#1A1A1A] text-white p-16 md:p-24 text-center rounded-sm">
           <h3 className="text-4xl md:text-5xl font-serif italic mb-6">Inspired by this project?</h3>
           <p className="text-sm text-[#c1c1c1] mb-10 max-w-md mx-auto">Let us craft a masterpiece out of your space. Reach out to our design consultants.</p>
           <Link to="/contact" className="bg-[#285450] text-white px-10 py-4 rounded-full text-[11px] uppercase tracking-widest font-bold hover:bg-[#1a3835] transition-colors inline-block">
             Book Consultation
           </Link>
        </div>
      </div>
    </div>
  );
}
