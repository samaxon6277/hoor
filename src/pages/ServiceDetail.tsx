import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export default function ServiceDetail() {
  const { slug } = useParams();
  const [service, setService] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/services/${slug}`)
      .then(res => res.json())
      .then(data => {
        setService(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [slug]);

  if (loading) return <div className="pt-32 text-center h-screen">Loading...</div>;
  if (!service || service.error) return <div className="pt-32 text-center h-screen">Service not found</div>;

  return (
    <div className="pt-24 min-h-screen">
      <div className="w-full h-[60vh]">
        <img src={service.hero_image} className="w-full h-full object-cover" alt={service.title} />
      </div>
      <div className="max-w-4xl mx-auto px-6 py-16 text-center">
        <h1 className="text-5xl font-serif mb-6">{service.title}</h1>
        <p className="text-xl text-brand-grey font-light mb-12">{service.description}</p>
        
        <div className="text-left bg-paper p-12 mb-12">
          <h3 className="text-2xl font-serif mb-6">Service Highlights</h3>
          <ul className="list-disc pl-6 space-y-3 text-brand-grey font-light">
            {service.features?.map((f: string, i: number) => (
              <li key={i}>{f}</li>
            ))}
          </ul>
        </div>
        
        <div className="text-left">
          <h3 className="text-2xl font-serif mb-6">Frequently Asked Questions</h3>
          <div className="space-y-6">
            {service.faqs?.map((faq: any, i: number) => (
              <div key={i} className="border-b pb-4">
                <h4 className="font-medium text-lg mb-2">{faq.q}</h4>
                <p className="text-brand-grey font-light">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16">
          <Link to="/contact" className="px-8 py-4 bg-brand-green text-white text-sm font-medium hover:bg-opacity-90 transition-all uppercase tracking-wider rounded-full">
            Inquire About This Service
          </Link>
        </div>
      </div>
    </div>
  );
}
