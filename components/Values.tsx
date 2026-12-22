
import React from 'react';
import { CORE_VALUES, WHY_CHOOSE_US } from '../constants';

const Values: React.FC = () => {
  return (
    <section id="values" className="py-24 bg-slate-900/50">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-3 gap-16">
          <div className="lg:col-span-1">
            <h2 className="text-4xl font-extrabold mb-8">Our Core Values</h2>
            <p className="text-slate-400 mb-12">
              Our values are the heart of Cloudcraft. They guide every decision and interaction we have with our global partners.
            </p>
            <div className="space-y-4">
              {CORE_VALUES.map((value, idx) => (
                <div key={idx} className="flex items-center p-4 glass rounded-2xl space-x-4 hover:translate-x-2 transition-transform cursor-default">
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-r ${value.color} flex items-center justify-center flex-shrink-0`}>
                    <i className={`fas ${value.icon} text-white`}></i>
                  </div>
                  <span className="font-bold text-lg tracking-wide">{value.title}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-4xl font-extrabold mb-8 text-center lg:text-left">Why Choose Cloudcraft?</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {WHY_CHOOSE_US.map((item, idx) => (
                <div key={idx} className="p-6 glass-dark rounded-3xl border border-white/5 hover:border-cyan-500/20 transition-all">
                  <div className="text-cyan-400 font-bold mb-2">0{idx + 1}</div>
                  <h4 className="text-xl font-bold mb-3">{item.title}</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Values;
