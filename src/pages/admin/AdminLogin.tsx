import { useState, FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    if (password === "admin123") { // Mock auth
      localStorage.setItem("hoor_admin", "true");
      navigate("/admin/dashboard");
    } else {
      alert("Invalid password");
    }
  };

  return (
    <div className="h-screen w-full bg-brand-charcoal flex items-center justify-center p-6">
      <div className="bg-white max-w-sm w-full p-8 rounded-sm text-center">
        <h2 className="text-2xl font-serif mb-2">Admin Portal</h2>
        <p className="text-sm text-brand-grey mb-8">Hoor Interior Design</p>
        
        <form onSubmit={handleLogin} className="space-y-6 text-left">
          <div>
            <label className="block text-xs uppercase tracking-wider text-brand-grey mb-2">Password</label>
            <input 
              type="password" 
              className="w-full border border-brand-light-grey px-4 py-2 focus:outline-none focus:border-brand-green"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button type="submit" className="w-full bg-brand-green text-white py-3 uppercase tracking-wider text-sm hover:bg-opacity-90">
            Login
          </button>
        </form>
        <Link to="/" className="inline-block mt-8 text-xs text-brand-grey hover:text-brand-charcoal underline">Return to Website</Link>
      </div>
    </div>
  );
}
