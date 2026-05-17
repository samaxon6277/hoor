import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function Blog() {
  const [blogs, setBlogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/blogs")
      .then(res => res.json())
      .then(data => {
        setBlogs(data);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="pt-32 text-center h-screen">Loading Journal...</div>;

  return (
    <div className="pt-24 min-h-screen bg-[#fcfcfc]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-24">
        
        <div className="text-center mb-24">
          <div className="inline-block px-3 py-1 border border-brand-grey text-brand-grey text-[10px] uppercase font-bold tracking-widest rounded-full mb-6">
            Insights
          </div>
          <h1 className="text-5xl md:text-7xl font-serif leading-tight">Design <span className="italic font-light">Journal</span></h1>
          <p className="text-[#666666] mt-6 max-w-lg mx-auto">Discover the latest architectural trends, design tips, and luxury interior showcases directly from our experts.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {blogs.map(blog => (
            <div key={blog.id} className="group block cursor-pointer">
              <div className="overflow-hidden mb-6 aspect-video bg-[#e5e5e5] rounded-sm relative shadow-md group-hover:shadow-xl transition-shadow duration-300">
                <img src={blog.image} alt={blog.title} className="w-full h-full object-cover grayscale-[10%] group-hover:scale-[1.03] transition-transform duration-700" />
              </div>
              <div className="text-[10px] tracking-[0.2em] font-bold uppercase text-brand-grey mb-3 flex items-center justify-between">
                <span>Editorial</span>
                <span>{new Date(blog.date).toLocaleDateString()}</span>
              </div>
              <h3 className="text-2xl font-serif mb-3 transition-colors hover:text-brand-green line-clamp-2">{blog.title}</h3>
              <p className="text-[#666666] font-light text-sm mb-6 leading-relaxed line-clamp-3">{blog.excerpt}</p>
              <span className="text-[10px] font-bold uppercase tracking-widest border-b border-brand-charcoal pb-1 transition-opacity group-hover:opacity-60 text-brand-charcoal inline-flex items-center">
                Read Article <ArrowRight size={14} className="ml-2" />
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
