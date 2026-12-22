
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-slate-950/50">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1">
            <h2 className="text-3xl font-bold mb-6 flex items-center">
              <span className="w-8 h-1 bg-cyan-500 mr-4"></span>
              About Cloudcraft
            </h2>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed">
              Founded in 2021 and headquartered in Pudukkottai, Tamilnadu, India, Cloudcraft is a premier IT Services and AI Enablement partner dedicated to accelerating digital transformation.
            </p>
            
            <div className="space-y-6">
              <div className="glass p-6 rounded-2xl flex items-start space-x-4">
                <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                  <i className="fas fa-eye text-blue-400 text-xl"></i>
                </div>
                <div>
                  <h4 className="font-bold text-lg">Our Vision</h4>
                  <p className="text-slate-400 text-sm">To become a global leader in AI enablement, cloud engineering, and IT services.</p>
                </div>
              </div>
              <div className="glass p-6 rounded-2xl flex items-start space-x-4">
                <div className="w-12 h-12 rounded-full bg-cyan-500/20 flex items-center justify-center flex-shrink-0">
                  <i className="fas fa-bullseye text-cyan-400 text-xl"></i>
                </div>
                <div>
                  <h4 className="font-bold text-lg">Our Mission</h4>
                  <p className="text-slate-400 text-sm">To provide the best quality service to our customers in AI enablement, cloud infrastructure, and enterprise IT services.</p>
                </div>
              </div>
              <div className="glass p-6 rounded-2xl flex items-start space-x-4">
                <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                  <i className="fas fa-heart text-purple-400 text-xl"></i>
                </div>
                <div>
                  <h4 className="font-bold text-lg">Our Purpose</h4>
                  <p className="text-slate-400 text-sm">To create great value to our customers, employees, and to the society.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="order-1 md:order-2 grid grid-cols-2 gap-6">
            <div className="glass p-8 rounded-3xl flex flex-col justify-center items-center text-center space-y-2 translate-y-8">
              <h3 className="text-4xl font-extrabold text-cyan-400">2021</h3>
              <p className="text-sm text-slate-500 font-medium">ESTABLISHED</p>
            </div>
            <div className="glass p-8 rounded-3xl flex flex-col justify-center items-center text-center space-y-2">
              <h3 className="text-4xl font-extrabold text-blue-400">6+</h3>
              <p className="text-sm text-slate-500 font-medium">COUNTRIES</p>
            </div>
            <div className="glass p-8 rounded-3xl flex flex-col justify-center items-center text-center space-y-2 translate-y-8">
              <h3 className="text-4xl font-extrabold text-purple-400">100%</h3>
              <p className="text-sm text-slate-500 font-medium">BEST-IN-CLASS</p>
            </div>
            <div className="glass p-8 rounded-3xl flex flex-col justify-center items-center text-center space-y-2">
              <h3 className="text-4xl font-extrabold text-cyan-400">2024</h3>
              <p className="text-sm text-slate-500 font-medium">AI INNOVATION</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
