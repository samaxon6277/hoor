import { Link } from "react-router-dom";
import { Instagram, Facebook, Linkedin, Youtube, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-brand-charcoal text-white pt-24 pb-12 px-6 lg:px-12 font-sans border-t border-brand-light-grey">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 border-b border-white/20 pb-20">
        
        {/* Brand */}
        <div className="col-span-1 md:col-span-4">
          <Link to="/" className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-brand-green flex items-center justify-center rounded-sm">
              <span className="text-white font-serif text-xl italic">H</span>
            </div>
            <span className="font-serif text-xl tracking-tight uppercase">Hoor Interior Design</span>
          </Link>
          <p className="text-[#c1c1c1] text-sm leading-relaxed mb-8 max-w-xs">
            Designing spaces that reflect you. Premium interior architecture and bespoke styling for luxury homes.
          </p>
          <div className="flex space-x-3">
            <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-brand-charcoal transition-colors">
              <Instagram size={14} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-brand-charcoal transition-colors">
              <Facebook size={14} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-brand-charcoal transition-colors">
              <Linkedin size={14} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-brand-charcoal transition-colors">
              <Youtube size={14} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="col-span-1 md:col-span-2 md:col-start-6">
          <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#666666] mb-8">Quick Links</h4>
          <ul className="space-y-4">
            {["Home", "About Us", "Services", "Portfolio", "Testimonials", "Contact"].map((item) => (
              <li key={item}>
                <Link to={item === "Home" ? "/" : `/${item.toLowerCase().replace(" ", "-")}`} className="text-sm text-[#c1c1c1] hover:text-white transition-opacity">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div className="col-span-1 md:col-span-2">
          <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#666666] mb-8">Contact</h4>
          <ul className="space-y-5 text-sm text-[#c1c1c1]">
            <li className="flex items-start">
              <MapPin size={16} className="mr-3 text-brand-green shrink-0 mt-0.5" />
              <span>Delhi & NCR Region,<br/>India</span>
            </li>
            <li className="flex items-center">
              <Phone size={16} className="mr-3 text-brand-green shrink-0" />
              <span>+91 7983494106</span>
            </li>
            <li className="flex items-center">
              <Mail size={16} className="mr-3 text-brand-green shrink-0" />
              <span>contact@hoor.in</span>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="col-span-1 md:col-span-3">
          <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#666666] mb-8">Newsletter</h4>
          <p className="text-sm text-[#c1c1c1] mb-6">Subscribe for luxury home inspirations and offers.</p>
          <form className="flex flex-col space-y-3">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="px-6 py-3 bg-transparent border border-white/20 rounded-full text-white text-[11px] uppercase tracking-wider focus:outline-none focus:border-white transition-colors"
              required
            />
            <button className="px-6 py-3 bg-brand-green text-white text-[11px] font-bold rounded-full hover:bg-[#1a3835] transition-colors uppercase tracking-widest border border-brand-green">
              Subscribe
            </button>
          </form>
        </div>

      </div>
      
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center mt-8 text-[11px] uppercase tracking-wider text-[#666666] font-medium">
        <p>&copy; {new Date().getFullYear()} Hoor Interior Design. All rights reserved.</p>
        <div className="space-x-6 mt-4 md:mt-0 flex">
          <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
          <Link to="/terms-conditions" className="hover:text-white transition-colors">Terms & Conditions</Link>
          <Link to="/admin/login" className="hover:text-white transition-colors text-brand-green">Admin Login</Link>
        </div>
      </div>
    </footer>
  );
}
