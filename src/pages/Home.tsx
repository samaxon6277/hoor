import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, Star } from "lucide-react";
import { useEffect, useState } from "react";

export default function Home() {
  const [stats, setStats] = useState({ years: 20, projects: 450, satisfaction: 99, team: 100 });

  return (
    <div className="w-full">
      {/* HERO SECTION */}
      <section className="relative w-full min-h-[90vh] md:h-screen flex items-stretch pt-24 bg-[#fcfcfc] border-b border-brand-light-grey">
        {/* Left Sidebar Rail */}
        <div className="hidden lg:flex w-20 border-r border-brand-light-grey flex-col items-center justify-center shrink-0">
          <div className="rotate-[-90deg] whitespace-nowrap text-[10px] tracking-[0.4em] uppercase text-brand-grey font-bold origin-center">
            LUXURY • ARCHITECTURE • DELHI NCR
          </div>
        </div>
        
        {/* Core Content Area */}
        <div className="flex-1 flex flex-col justify-center px-8 lg:px-16 relative py-16">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-6 max-w-lg z-10"
          >
            <div className="inline-block px-3 py-1 border border-brand-green text-brand-green text-[10px] uppercase font-bold tracking-widest rounded-full">
              Premium Bespoke Spaces
            </div>
            <h1 className="text-5xl md:text-[72px] font-serif italic leading-[1] text-brand-charcoal md:-ml-1">
              Designing Spaces <br/>That <span className="text-brand-green">Reflect</span> You.
            </h1>
            <p className="text-brand-grey leading-relaxed text-sm md:text-base max-w-md">
              Boutique interior solutions led by Munna Mansoori. We craft sophisticated, modern, and high-end residential and commercial projects across India's capital region.
            </p>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 pt-4">
              <Link to="/portfolio" className="bg-white border border-brand-charcoal text-brand-charcoal px-8 py-4 rounded-full text-xs uppercase tracking-widest font-bold hover:bg-brand-charcoal hover:text-white transition-colors">
                View Portfolio
              </Link>
              <div className="flex items-center gap-4">
                <div className="flex -space-x-3">
                  {[1,2,3].map(i => (
                    <img key={i} src={`https://randomuser.me/api/portraits/women/${30+i}.jpg`} className="w-10 h-10 rounded-full border-2 border-white object-cover grayscale" alt="Client" />
                  ))}
                  <div className="w-10 h-10 rounded-full border-2 border-white bg-brand-green flex items-center justify-center text-[10px] text-white font-bold z-10">+1.6k</div>
                </div>
                <span className="text-[11px] font-bold uppercase tracking-tight text-brand-grey leading-tight">1,650+<br/>Clients</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Image Showcase Panel */}
        <div className="hidden md:block w-[45%] relative border-l border-brand-light-grey">
          <div className="absolute inset-0 bg-[#e5e5e5] p-0 md:p-8 lg:p-12 overflow-hidden flex flex-col">
            <div className="flex-grow relative bg-white overflow-hidden shadow-2xl rounded-sm">
              <img 
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=2000" 
                alt="Luxury Interior" 
                className="w-full h-full object-cover grayscale-[30%]"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-charcoal/60 to-transparent"></div>
              <div className="absolute bottom-10 left-10 text-white z-10">
                <p className="font-serif text-3xl md:text-4xl italic">The Living Atelier</p>
                <p className="text-[10px] md:text-xs uppercase tracking-[0.2em] opacity-80 mt-2">Delhi NCR Project • 2024</p>
              </div>
            </div>
          </div>
          {/* Floating Status Label */}
          <div className="absolute top-24 right-0 bg-brand-green text-white py-4 px-6 translate-x-1 lg:translate-x-4 shadow-xl z-20">
            <div className="text-[24px] font-serif italic text-center">20+</div>
            <div className="text-[9px] uppercase tracking-widest">Years Experience</div>
          </div>
        </div>
      </section>

      {/* STATS INFO BOTTOM BAR - Based on Footer Pattern from prompt */}
      <section className="hidden md:grid grid-cols-4 items-center bg-white border-b border-brand-light-grey h-24 sticky top-[88px] z-30">
        <div className="px-6 lg:px-12 border-r border-brand-light-grey flex flex-col justify-center h-full">
          <span className="text-[10px] uppercase font-bold text-brand-grey tracking-[0.1em]">Modular Kitchens</span>
          <span className="text-xs mt-1 font-serif italic">Premium German Setups</span>
        </div>
        <div className="px-6 lg:px-12 border-r border-brand-light-grey flex flex-col justify-center h-full">
          <span className="text-[10px] uppercase font-bold text-brand-grey tracking-[0.1em]">Living Rooms</span>
          <span className="text-xs mt-1 font-serif italic">Cinematic Open Plans</span>
        </div>
        <div className="px-6 lg:px-12 border-r border-brand-light-grey flex flex-col justify-center h-full">
          <span className="text-[10px] uppercase font-bold text-brand-grey tracking-[0.1em]">Residential</span>
          <span className="text-xs mt-1 font-serif italic">450+ Homes Crafted</span>
        </div>
        <Link to="/contact" className="px-6 lg:px-12 flex justify-between items-center h-full hover:bg-[#fcfcfc] transition-colors group">
           <div>
              <span className="text-[10px] uppercase font-bold text-brand-green tracking-[0.1em]">Contact</span>
              <span className="block text-xs mt-1 font-medium font-mono text-brand-charcoal">+91 7983494106</span>
           </div>
           <div className="w-8 h-8 rounded-full border border-brand-light-grey flex items-center justify-center group-hover:bg-brand-charcoal group-hover:text-white transition-all">
              <ArrowRight size={14} className="group-hover:-rotate-45 transition-transform" />
           </div>
        </Link>
      </section>

      {/* STATS & SERVICES INTRO */}
      <section className="py-24 bg-brand-white border-b border-brand-light-grey">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
            <div>
              <div className="inline-block px-3 py-1 border border-brand-charcoal text-brand-charcoal text-[10px] uppercase font-bold tracking-widest rounded-full mb-6 relative">
                Our Service
              </div>
              <h2 className="text-4xl md:text-5xl font-serif text-brand-charcoal leading-tight mb-8">
                Discover The Quality Of Our Work <br/><span className="italic">Through Real Examples.</span>
              </h2>
              <Link to="/services" className="inline-flex items-center bg-brand-green text-white px-6 py-3 rounded-full text-[11px] uppercase tracking-widest font-bold hover:bg-[#1a3835] transition-colors">
                Get Started <ArrowRight size={14} className="ml-2" />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img src="https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&q=80&w=600" className="w-full h-80 object-cover rounded-sm grayscale-[20%]" alt="Interior" />
              <img src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=600" className="w-full h-96 object-cover -mt-16 rounded-sm grayscale-[20%]" alt="Interior" />
            </div>
          </div>
          
          {/* Stats removed because it was merged into the bottom bar */}
        </div>
      </section>

      {/* PORTFOLIO HIGHLIGHT */}
      <section className="py-24 bg-[#fcfcfc] border-b border-brand-light-grey">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-brand-light-grey pb-8">
            <div>
              <div className="inline-block px-3 py-1 border border-brand-grey text-brand-grey text-[10px] uppercase font-bold tracking-widest rounded-full mb-6">
                Portfolio
              </div>
              <h2 className="text-4xl md:text-5xl font-serif text-brand-charcoal"><span className="italic">Explore</span> Our Latest Projects</h2>
            </div>
            <Link to="/portfolio" className="hidden md:inline-flex items-center text-[11px] font-bold uppercase tracking-widest text-brand-charcoal hover:opacity-60 transition-opacity">
              View All Projects <ArrowRight size={14} className="ml-2" />
            </Link>
          </div>
          
          <div className="space-y-24">
            {/* Project 1 */}
            <div className="grid md:grid-cols-12 gap-8 lg:gap-16 items-center">
              <div className="md:col-span-7 order-2 md:order-1 relative group overflow-hidden bg-[#e5e5e5] p-6 lg:p-8 rounded-sm">
                <div className="bg-white p-2 shadow-xl shrink-0 transition-transform duration-700 group-hover:scale-[1.02]">
                  <img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1000" className="w-full aspect-[4/3] object-cover grayscale-[20%]" alt="Living Room" />
                </div>
              </div>
              <div className="md:col-span-5 order-1 md:order-2">
                <div className="text-[10px] tracking-[0.2em] font-bold uppercase text-brand-green mb-4">Residential</div>
                <h3 className="text-3xl lg:text-4xl font-serif mb-6 leading-tight">Luxury Modern <br/><span className="italic">Living Room</span></h3>
                <p className="text-[#666666] text-sm leading-relaxed mb-8 max-w-sm">
                  A high-end minimal living room with panoramic city views, plush brown leather sofas, and a sleek rug. Custom lighting fixtures complete the atmospheric tone.
                </p>
                <Link to="/portfolio" className="inline-flex items-center text-[10px] font-bold uppercase tracking-widest border border-brand-charcoal rounded-full px-6 py-2.5 hover:bg-brand-charcoal hover:text-white transition-colors">
                  View Case Study <ArrowRight size={14} className="ml-2" />
                </Link>
              </div>
            </div>

            {/* Project 2 */}
            <div className="grid md:grid-cols-12 gap-8 lg:gap-16 items-center">
              <div className="md:col-span-4 md:col-start-2">
                <div className="text-[10px] tracking-[0.2em] font-bold uppercase text-brand-green mb-4">Commercial</div>
                <h3 className="text-3xl lg:text-4xl font-serif mb-6 leading-tight">High-End Space For <br/><span className="italic">Tech Startups</span></h3>
                <p className="text-[#666666] text-sm leading-relaxed mb-8 max-w-sm">
                  An immaculate blend of brutalist concrete architecture with warm wood accents, fostering both creativity and focused productivity.
                </p>
                <Link to="/portfolio" className="inline-flex items-center text-[10px] font-bold uppercase tracking-widest border border-brand-charcoal rounded-full px-6 py-2.5 hover:bg-brand-charcoal hover:text-white transition-colors">
                  View Case Study <ArrowRight size={14} className="ml-2" />
                </Link>
              </div>
              <div className="md:col-span-6 relative group overflow-hidden bg-[#e5e5e5] p-6 lg:p-8 rounded-sm">
                <div className="bg-white p-2 shadow-xl shrink-0 transition-transform duration-700 group-hover:scale-[1.02]">
                  <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1000" className="w-full aspect-[4/3] object-cover grayscale-[20%]" alt="Office Space" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* YOUTUBE SHOWCASE SECTION */}
      <section className="py-32 bg-white border-b border-brand-light-grey">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-brand-light-grey pb-8">
            <div>
              <div className="inline-block px-3 py-1 border border-brand-grey text-brand-grey text-[10px] uppercase font-bold tracking-widest rounded-full mb-6">
                Visual Experience
              </div>
              <h2 className="text-4xl md:text-5xl font-serif text-brand-charcoal">Design <span className="italic">Walkthroughs</span></h2>
            </div>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" className="hidden md:inline-flex items-center text-[11px] font-bold uppercase tracking-widest text-[#b80000] hover:text-[#ff0000] transition-colors mt-6 md:mt-0">
               Subscribe on YouTube <ArrowRight size={14} className="ml-2" />
            </a>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Video Card 1 */}
            <div className="group cursor-pointer">
               <div className="relative aspect-video bg-[#e5e5e5] mb-6 overflow-hidden rounded-sm group-hover:shadow-2xl transition-all duration-500">
                  <img src="https://images.unsplash.com/photo-1600566753376-12c8ab221379?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover grayscale-[30%] group-hover:scale-[1.03] transition-transform duration-700" alt="Video Thumbnail" />
                  <div className="absolute inset-0 bg-brand-charcoal/20 flex items-center justify-center">
                     <div className="w-16 h-16 rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center border border-white/50 group-hover:bg-[#b80000]/90 group-hover:border-transparent transition-all">
                        <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                     </div>
                  </div>
               </div>
               <div className="text-[10px] tracking-[0.2em] font-bold uppercase text-brand-grey mb-3">Living Room Tour</div>
               <h4 className="font-serif text-xl md:text-2xl mb-2 line-clamp-2">Complete transformation of a 4BHK apartment in Gurgaon</h4>
            </div>
            
            {/* Video Card 2 */}
            <div className="group cursor-pointer md:mt-12">
               <div className="relative aspect-video bg-[#e5e5e5] mb-6 overflow-hidden rounded-sm group-hover:shadow-2xl transition-all duration-500">
                  <img src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover grayscale-[30%] group-hover:scale-[1.03] transition-transform duration-700" alt="Video Thumbnail" />
                  <div className="absolute inset-0 bg-brand-charcoal/20 flex items-center justify-center">
                     <div className="w-16 h-16 rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center border border-white/50 group-hover:bg-[#b80000]/90 group-hover:border-transparent transition-all">
                        <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                     </div>
                  </div>
               </div>
               <div className="text-[10px] tracking-[0.2em] font-bold uppercase text-brand-grey mb-3">Modular Kitchen</div>
               <h4 className="font-serif text-xl md:text-2xl mb-2 line-clamp-2">Inside our flagship German kitchen installation phase</h4>
            </div>

            {/* Video Card 3 */}
            <div className="group cursor-pointer">
               <div className="relative aspect-video bg-[#e5e5e5] mb-6 overflow-hidden rounded-sm group-hover:shadow-2xl transition-all duration-500">
                  <img src="https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover grayscale-[30%] group-hover:scale-[1.03] transition-transform duration-700" alt="Video Thumbnail" />
                  <div className="absolute inset-0 bg-brand-charcoal/20 flex items-center justify-center">
                     <div className="w-16 h-16 rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center border border-white/50 group-hover:bg-[#b80000]/90 group-hover:border-transparent transition-all">
                        <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                     </div>
                  </div>
               </div>
               <div className="text-[10px] tracking-[0.2em] font-bold uppercase text-brand-grey mb-3">Behind the scenes</div>
               <h4 className="font-serif text-xl md:text-2xl mb-2 line-clamp-2">Crafting artisan false ceilings for a Faridabad Villa</h4>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 bg-[#1A1A1A] text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-10"></div>
        <div className="max-w-3xl mx-auto px-6 relative z-10">
          <div className="inline-block px-3 py-1 border border-white/30 text-white/70 text-[10px] uppercase font-bold tracking-widest rounded-full mb-8">
            Start Your Project
          </div>
          <h2 className="text-5xl md:text-7xl font-serif mb-8 font-light italic leading-tight">Ready to transform <br/> your space?</h2>
          <p className="text-[#c1c1c1] text-sm md:text-base mb-12 max-w-md mx-auto leading-relaxed">
            Book a complimentary design consultation with our experts today.
          </p>
          <Link to="/contact" className="bg-[#285450] text-white px-10 py-4 rounded-full text-[11px] uppercase tracking-widest font-bold hover:bg-[#1a3835] transition-colors inline-block">
            Get Free Estimate
          </Link>
        </div>
      </section>
    </div>
  );
}
