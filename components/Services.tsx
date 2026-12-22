
import React from 'react';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/10 via-transparent to-transparent -z-10"></div>
      
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-4xl font-extrabold mb-6">What We Do</h2>
          <p className="text-slate-400">
            A diverse range of solutions tailored to help you scale, innovate, and reduce operational costs across all business verticals.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service) => (
            <div key={service.id} className="group glass p-8 rounded-3xl hover:bg-white/5 transition-all duration-500 border border-white/10 hover:border-cyan-400/50 flex flex-col h-full">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <i className={`fas ${service.icon} text-2xl text-cyan-400`}></i>
              </div>
              <h3 className="text-xl font-bold mb-4">{service.title}</h3>
              <p className="text-slate-400 text-sm mb-6 flex-grow leading-relaxed">
                {service.description}
              </p>
              <ul className="space-y-2 mt-auto">
                {service.subServices.slice(0, 4).map((sub, idx) => (
                  <li key={idx} className="text-xs text-slate-500 flex items-center">
                    <i className="fas fa-check-circle text-cyan-500/50 mr-2"></i>
                    {sub}
                  </li>
                ))}
                {service.subServices.length > 4 && (
                  <li className="text-xs text-cyan-400 font-medium pt-2">
                    + {service.subServices.length - 4} more
                  </li>
                )}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
