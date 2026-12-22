
import React from 'react';
import { TESTIMONIALS } from '../constants';

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 bg-slate-950">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-4xl font-extrabold mb-6 tracking-tight">Client Testimonials</h2>
          <p className="text-slate-400">
            Real feedback from our long-term partners who have experienced the "Great Value" difference.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial) => (
            <div key={testimonial.id} className="glass p-10 rounded-[2.5rem] relative flex flex-col">
              <div className="absolute top-[-20px] left-10 text-6xl text-cyan-500/20 font-serif">“</div>
              <p className="text-slate-300 italic mb-8 relative z-10 leading-relaxed">
                {testimonial.text}
              </p>
              <div className="mt-auto flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-slate-800 border-2 border-cyan-500/30 overflow-hidden flex-shrink-0">
                   <img src={`https://picsum.photos/seed/${testimonial.author}/100/100`} alt={testimonial.author} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">{testimonial.author}</h4>
                  <p className="text-xs text-cyan-400">{testimonial.role}</p>
                  <p className="text-[10px] text-slate-500 uppercase tracking-widest">{testimonial.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 p-12 glass rounded-[3rem] text-center border-dashed border-2 border-white/10">
          <h3 className="text-2xl font-bold mb-4">Ready to optimize your business operations?</h3>
          <p className="text-slate-400 mb-8 max-w-lg mx-auto">
            Join a network of global companies that trust us for precision sourcing and robust back-office support.
          </p>
          <button className="px-10 py-4 bg-white text-slate-900 rounded-2xl font-bold hover:bg-cyan-50 transition-all shadow-xl">
            Contact Our Sales Team
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
