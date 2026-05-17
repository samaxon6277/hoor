import { useState, FormEvent } from "react";
import { MapPin, Phone, Mail } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    full_name: "", phone: "", email: "", service_type: "", budget: "", location: "", message: ""
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        setStatus("success");
        setFormData({ full_name: "", phone: "", email: "", service_type: "", budget: "", location: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="pt-24 min-h-screen bg-[#fcfcfc]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-24 grid md:grid-cols-2 gap-16 lg:gap-24">
        <div>
          <div className="inline-block px-3 py-1 border border-brand-charcoal text-brand-charcoal text-[10px] uppercase font-bold tracking-widest rounded-full mb-6">
            Inquiries
          </div>
          <h1 className="text-5xl md:text-7xl font-serif mb-8 leading-tight">Let's <span className="italic font-light">Talk</span></h1>
          <p className="text-[#666666] leading-relaxed text-sm md:text-base mb-16 max-w-md">
            Whether you are looking to refresh a single room or redesign your entire home, we would love to hear from you.
          </p>

          <div className="space-y-10">
            <div className="flex flex-col border-l border-brand-light-grey pl-6">
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#666666] mb-2 flex items-center">
                <MapPin className="text-brand-green mr-2" size={14} /> 
                Office Location
              </span>
              <p className="font-serif text-lg text-brand-charcoal">Delhi & NCR Region<br />India</p>
            </div>
            <div className="flex flex-col border-l border-brand-light-grey pl-6">
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#666666] mb-2 flex items-center">
                <Phone className="text-brand-green mr-2" size={14} /> 
                Call Us
              </span>
              <p className="font-mono text-lg text-brand-charcoal">+91 7983494106</p>
            </div>
            <div className="flex flex-col border-l border-brand-light-grey pl-6">
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#666666] mb-2 flex items-center">
                <Mail className="text-brand-green mr-2" size={14} /> 
                Email
              </span>
              <p className="font-serif text-lg text-brand-charcoal">contact@hoor.in</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-10 lg:p-12 shadow-2xl rounded-sm border border-brand-light-grey">
          <h3 className="text-3xl font-serif mb-8">Request a Consultation</h3>
          {status === "success" && <div className="bg-[#285450] text-white p-4 mb-6 rounded-sm text-sm">Your inquiry has been received. We will contact you shortly!</div>}
          {status === "error" && <div className="bg-red-900 text-white p-4 mb-6 rounded-sm text-sm">Something went wrong. Please try again.</div>}
          
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-2 gap-8">
              <input required type="text" placeholder="Full Name" className="w-full bg-transparent border-b border-brand-light-grey pb-3 text-sm focus:outline-none focus:border-brand-charcoal placeholder:text-[#c1c1c1]" value={formData.full_name} onChange={e => setFormData({...formData, full_name: e.target.value})} />
              <input required type="tel" placeholder="Phone Number" className="w-full bg-transparent border-b border-brand-light-grey pb-3 text-sm focus:outline-none focus:border-brand-charcoal placeholder:text-[#c1c1c1]" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
            </div>
            <input required type="email" placeholder="Email Address" className="w-full bg-transparent border-b border-brand-light-grey pb-3 text-sm focus:outline-none focus:border-brand-charcoal placeholder:text-[#c1c1c1]" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
            
            <div className="grid grid-cols-2 gap-8 pb-3 border-b border-brand-light-grey">
               <select required className="w-full bg-transparent text-sm focus:outline-none text-brand-charcoal" value={formData.service_type} onChange={e => setFormData({...formData, service_type: e.target.value})}>
                 <option value="" disabled>Select Service</option>
                 <option value="Modular Kitchen">Modular Kitchen</option>
                 <option value="Luxury Bedroom">Luxury Bedroom</option>
                 <option value="Living Room">Living Room</option>
                 <option value="Other">Other</option>
               </select>
               <select required className="w-full bg-transparent text-sm focus:outline-none text-brand-charcoal" value={formData.budget} onChange={e => setFormData({...formData, budget: e.target.value})}>
                 <option value="" disabled>Select Budget Range</option>
                 <option value="₹5L - ₹10L">₹5L - ₹10L</option>
                 <option value="₹10L - ₹25L">₹10L - ₹25L</option>
                 <option value="₹25L+">₹25L+</option>
               </select>
            </div>
            
            <input required type="text" placeholder="Location (e.g. South Delhi)" className="w-full bg-transparent border-b border-brand-light-grey pb-3 text-sm focus:outline-none focus:border-brand-charcoal placeholder:text-[#c1c1c1]" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} />
            
            <textarea required rows={4} placeholder="Tell us about your project..." className="w-full bg-transparent border-b border-brand-light-grey pb-3 text-sm focus:outline-none focus:border-brand-charcoal placeholder:text-[#c1c1c1] resize-none" value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})}></textarea>
            
            <button disabled={status === "loading"} type="submit" className="w-full py-5 bg-[#1A1A1A] text-white text-[11px] font-bold hover:bg-[#285450] transition-colors uppercase tracking-[0.2em] rounded-sm">
              {status === "loading" ? "Sending..." : "Send Request"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
