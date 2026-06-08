import React from 'react';
import { RESUME } from '../constants';
import { Briefcase, Calendar } from 'lucide-react';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Trajetória Profissional</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-teal-500 to-blue-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {RESUME.experience.map((job, index) => (
            <div key={index} className="bg-white rounded-xl p-8 border border-slate-200 hover:border-blue-400 transition-all relative overflow-hidden group flex flex-col h-full shadow-lg shadow-slate-200/50">
              {/* Decorative Corner */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-100 rounded-bl-full -mr-8 -mt-8 transition-all group-hover:bg-blue-200/50"></div>
              
              <div className="relative z-10 flex-grow">
                <div className="flex justify-between items-start mb-6">
                    <div className="w-12 h-12 bg-slate-50 rounded-lg flex items-center justify-center border border-slate-200 shrink-0 shadow-sm">
                        <Briefcase className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className="flex items-center text-slate-500 text-xs font-mono bg-slate-100 px-3 py-1 rounded-full border border-slate-200">
                        <Calendar className="w-3 h-3 mr-2" />
                        {job.period}
                    </div>
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-1">{job.role}</h3>
                <h4 className="text-teal-600 font-medium mb-6 text-sm uppercase tracking-wide">{job.company}</h4>
                
                <ul className="space-y-3 mb-6 text-slate-600 text-sm leading-relaxed">
                  {job.description.map((desc, i) => (
                    <li key={i} className="flex items-start">
                      <span className="mr-2 text-blue-500 mt-1.5 text-xs">●</span>
                      <span>{desc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack Footer */}
              <div className="relative z-10 mt-auto pt-6 border-t border-slate-100">
                <div className="flex flex-wrap gap-2">
                  {job.tech.map((t) => (
                    <span key={t} className="px-2.5 py-1 bg-slate-50 rounded text-xs font-medium text-blue-700 border border-slate-200">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;