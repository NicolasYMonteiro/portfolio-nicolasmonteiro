import React from 'react';
import { RESUME } from '../constants';
import { GraduationCap, BookOpen } from 'lucide-react';

const Education: React.FC = () => {
  return (
    <section id="education" className="py-20 bg-slate-50">
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Formação Acadêmica</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-teal-500 to-blue-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {RESUME.education.map((edu, index) => (
            <div key={index} className="bg-white rounded-xl p-8 border border-slate-200 hover:border-teal-400 transition-colors relative overflow-hidden group shadow-lg shadow-slate-200/50">
               <div className="absolute top-0 right-0 w-32 h-32 bg-teal-100 rounded-bl-full -mr-8 -mt-8 transition-all group-hover:bg-teal-200/50"></div>
               
               <div className="relative z-10">
                 <div className="w-12 h-12 bg-slate-50 rounded-lg flex items-center justify-center mb-6 border border-slate-200 shadow-sm">
                    <GraduationCap className="w-6 h-6 text-teal-600" />
                 </div>
                 
                 <h3 className="text-xl font-bold text-slate-900 mb-2">{edu.degree}</h3>
                 <h4 className="text-blue-600 font-medium mb-1">{edu.institution}</h4>
                 <p className="text-sm text-slate-500 font-mono mb-4">{edu.period}</p>
                 
                 <p className="text-slate-600 text-sm leading-relaxed border-t border-slate-100 pt-4 mt-4">
                   <BookOpen className="w-4 h-4 inline mr-2 text-slate-400" />
                   {edu.details}
                 </p>
               </div>
            </div>
          ))}
        </div>
       </div>
    </section>
  );
};

export default Education;