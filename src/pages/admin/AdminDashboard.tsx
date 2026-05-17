import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { LogOut, Users, Image as ImageIcon, Briefcase, FileText } from "lucide-react";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [inquiries, setInquiries] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState("inquiries");

  useEffect(() => {
    if (!localStorage.getItem("hoor_admin")) {
      navigate("/admin/login");
    } else {
      fetch("/api/admin/inquiries")
        .then(res => res.json())
        .then(data => setInquiries(data));
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("hoor_admin");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className="w-64 bg-brand-charcoal text-white flex flex-col">
        <div className="p-6 border-b border-white/10">
          <Link to="/" className="text-xl font-serif font-semibold tracking-tight">HOOR <span className="font-light text-white/60">Admin</span></Link>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <button onClick={() => setActiveTab("inquiries")} className={`flex items-center w-full px-4 py-3 text-sm rounded ${activeTab === 'inquiries' ? 'bg-brand-green text-white' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>
            <Users size={18} className="mr-3" /> Inquiries/Leads
          </button>
          <button onClick={() => setActiveTab("projects")} className={`flex items-center w-full px-4 py-3 text-sm rounded ${activeTab === 'projects' ? 'bg-brand-green text-white' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>
            <ImageIcon size={18} className="mr-3" /> Portfolio Projects
          </button>
          <button onClick={() => setActiveTab("services")} className={`flex items-center w-full px-4 py-3 text-sm rounded ${activeTab === 'services' ? 'bg-brand-green text-white' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>
            <Briefcase size={18} className="mr-3" /> Services
          </button>
          <button onClick={() => setActiveTab("testimonials")} className={`flex items-center w-full px-4 py-3 text-sm rounded ${activeTab === 'testimonials' ? 'bg-brand-green text-white' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>
            <FileText size={18} className="mr-3" /> Testimonials
          </button>
        </nav>
        <div className="p-4 border-t border-white/10">
          <button onClick={handleLogout} className="flex items-center text-sm text-gray-400 hover:text-white w-full px-4 py-2">
            <LogOut size={18} className="mr-3" /> Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 min-h-[80vh]">
          {activeTab === "inquiries" && (
            <div>
              <div className="p-6 border-b border-gray-200 flex justify-between items-center">
                <h2 className="text-xl font-semibold">Recent Inquiries</h2>
                <div className="text-sm bg-blue-100 text-blue-800 px-3 py-1 rounded-full">{inquiries.length} Total Leads</div>
              </div>
              <div className="p-0">
                <table className="w-full text-left text-sm">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-4 font-medium text-gray-500 uppercase tracking-wider">Date</th>
                      <th className="px-6 py-4 font-medium text-gray-500 uppercase tracking-wider">Name & Contact</th>
                      <th className="px-6 py-4 font-medium text-gray-500 uppercase tracking-wider">Service</th>
                      <th className="px-6 py-4 font-medium text-gray-500 uppercase tracking-wider">Budget & Location</th>
                      <th className="px-6 py-4 font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {inquiries.map((inq: any) => (
                      <tr key={inq.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">{new Date(inq.created_at).toLocaleDateString()}</td>
                        <td className="px-6 py-4">
                          <div className="font-medium text-gray-900">{inq.full_name}</div>
                          <div className="text-gray-500">{inq.phone}</div>
                          <div className="text-gray-500">{inq.email}</div>
                        </td>
                        <td className="px-6 py-4">{inq.service_type}</td>
                        <td className="px-6 py-4">
                          <div className="text-gray-900">{inq.budget}</div>
                          <div className="text-gray-500">{inq.location}</div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs font-medium">{inq.status}</span>
                        </td>
                      </tr>
                    ))}
                    {inquiries.length === 0 && (
                      <tr><td colSpan={5} className="px-6 py-8 text-center text-gray-500">No inquiries yet.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab !== "inquiries" && (
            <div className="p-12 flex flex-col items-center justify-center text-center h-full text-gray-400">
              <h3 className="text-2xl mb-2">Section Under Construction</h3>
              <p>CMS functionality for {activeTab} will be available in the next update.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
