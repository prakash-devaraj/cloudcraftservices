
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Abstract Background Elements */}
      <div className="absolute top-20 right-[-10%] w-[500px] h-[500px] bg-cyan-500/20 rounded-full blur-[120px] -z-10 animate-pulse"></div>
      <div className="absolute bottom-10 left-[-10%] w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-[100px] -z-10"></div>
      
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="inline-block px-4 py-1.5 glass rounded-full text-cyan-400 text-sm font-medium border border-cyan-400/30">
            Founded in 2021 • AI & IT Services
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
            Your Strategic AI Enablement & <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">
              IT Services Partner
            </span>
          </h1>
          <p className="text-lg text-slate-400 max-w-lg leading-relaxed">
            Cloudcraft provides enterprise AI enablement, cloud infrastructure, and software engineering. Transforming businesses through intelligent technology.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#services" className="px-8 py-3 bg-cyan-500 rounded-xl font-bold hover:bg-cyan-600 transition-all shadow-lg">
              Explore Services
            </a>
            <a href="#about" className="px-8 py-3 glass rounded-xl font-bold hover:bg-white/20 transition-all">
              Learn More
            </a>
          </div>
          
          <div className="flex items-center space-x-6 pt-4">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map(i => (
                <img key={i} src={`https://picsum.photos/seed/${i + 50}/100/100`} className="w-10 h-10 rounded-full border-2 border-slate-900 object-cover" alt="Avatar" />
              ))}
            </div>
            <div className="text-sm">
              <p className="font-bold text-white">Trusted by Leaders</p>
              <p className="text-slate-500">Global clients in USA, UK, & Dubai</p>
            </div>
          </div>
        </div>

        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-3xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative glass p-5 rounded-3xl space-y-4">
            <img 
              src="/assets/ai_it_services_hero.jpg" 
              alt="AI Enablement & IT Services" 
              className="rounded-2xl shadow-2xl w-full h-[400px] object-cover"
            />
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-900/90 backdrop-blur-md p-4 rounded-xl border border-cyan-500/40 text-center shadow-lg">
                <p className="text-2xl font-extrabold text-cyan-400">100%</p>
                <p className="text-[11px] text-slate-200 uppercase tracking-wider font-bold mt-0.5">Quality Commitment</p>
              </div>
              <div className="bg-slate-900/90 backdrop-blur-md p-4 rounded-xl border border-purple-500/40 text-center shadow-lg">
                <p className="text-2xl font-extrabold text-purple-400">5+</p>
                <p className="text-[11px] text-slate-200 uppercase tracking-wider font-bold mt-0.5">Global Associates</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
