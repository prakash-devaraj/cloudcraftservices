
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="py-20 bg-slate-950 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2 space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-tr from-purple-600 via-pink-500 to-orange-400 rounded-xl flex items-center justify-center font-bold text-2xl shadow-lg">CC</div>
              <div>
                <h3 className="text-2xl font-bold tracking-tight">Cloudcraft</h3>
                <p className="text-slate-500 text-sm">AI Enablement & Enterprise IT Services</p>
              </div>
            </div>
            <p className="text-slate-400 max-w-sm leading-relaxed">
              Empowering businesses through cutting-edge AI solutions, cloud infrastructure, and IT services. Delivering values to customers, employees, and society.
            </p>
            <div className="flex space-x-4">
              {['facebook', 'twitter', 'linkedin', 'instagram'].map(icon => (
                <a key={icon} href="#" className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-cyan-500 hover:text-white transition-all">
                  <i className={`fab fa-${icon}`}></i>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Contact Info</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li className="flex items-start space-x-3">
                <i className="fas fa-location-dot mt-1 text-cyan-400"></i>
                <span>
                  Cloudcraft LLC., a Georgia corporation,<br />
                  505 Ravine Dr, Woodstock, GA, 30188, USA
                </span>
              </li>
              
              <li className="flex items-center space-x-3">
                <i className="fas fa-envelope text-cyan-400"></i>
                <a href="mailto:prakash@cloudcraft.com" className="hover:text-white transition-colors">prakash@cloudcraft.com</a>
              </li>
              <li className="flex items-center space-x-3">
                <i className="fas fa-globe text-cyan-400"></i>
                <a href="https://www.cloudcraft.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">www.cloudcraft.com</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><a href="#about" className="hover:text-cyan-400">About Us</a></li>
              <li><a href="#services" className="hover:text-cyan-400">Our Services</a></li>
              <li><a href="#values" className="hover:text-cyan-400">Core Values</a></li>
              <li><a href="#" className="hover:text-cyan-400">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-cyan-400">Careers</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-slate-500 text-xs">
          <p>© 2024 Cloudcraft LLC. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <span>Associates in: USA, UK, Switzerland, Dubai, Singapore</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
