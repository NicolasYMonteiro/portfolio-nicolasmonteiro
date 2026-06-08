import React from 'react';
import { RESUME } from '../constants';
import { Code, Database, Server, Cpu, Globe } from 'lucide-react';

const Skills: React.FC = () => {
  // Grouping skills
  const categories = {
    'Linguagens & Scripting': RESUME.skills.filter(s => s.category === 'Language'),
    'Ferramentas & Plataformas': RESUME.skills.filter(s => s.category === 'Tool'),
    'Conceitos & Metodologias': RESUME.skills.filter(s => s.category === 'Concept'),
  };

  const getIcon = (category: string) => {
    switch(category) {
      case 'Linguagens & Scripting': return <Code className="w-6 h-6" />;
      case 'Ferramentas & Plataformas': return <Server className="w-6 h-6" />;
      case 'Conceitos & Metodologias': return <Cpu className="w-6 h-6" />;
      default: return <Database className="w-6 h-6" />;
    }
  };

  return (
    <section id="skills" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-slate-100/50 to-transparent -z-10 skew-x-12 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Ecossistema Técnico</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-teal-500 to-blue-600 mx-auto rounded-full mb-6"></div>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            Domínio de ferramentas, linguagens e metodologias essenciais para transformar dados em soluções estratégicas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {Object.entries(categories).map(([category, skills]) => (
            <div key={category} className="bg-white rounded-2xl p-8 border border-slate-200 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
              <div className="flex items-center gap-4 mb-8 pb-4 border-b border-slate-100">
                <div className="p-3 bg-teal-50 rounded-xl text-teal-600 border border-teal-100">
                  {getIcon(category)}
                </div>
                <h3 className="text-xl font-bold text-slate-800 leading-tight">{category}</h3>
              </div>
              
              <div className="space-y-6 flex-grow">
                {skills.map((skill) => (
                  <div key={skill.name} className="group">
                    <div className="flex justify-between items-end mb-2">
                       <span className="font-medium text-slate-700 group-hover:text-teal-700 transition-colors">{skill.name}</span>
                       <span className="text-xs font-mono text-slate-400 font-semibold">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                      <div 
                        className="bg-gradient-to-r from-teal-500 to-blue-600 h-full rounded-full transition-all duration-1000 ease-out group-hover:scale-[1.02] origin-left shadow-sm" 
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="mt-20">
            <h3 className="text-2xl font-bold text-slate-900 mb-8 text-center flex items-center justify-center gap-3">
               <Globe className="w-6 h-6 text-blue-500" /> 
               Certificações & Aprendizado
            </h3>
            
            <div className="flex flex-wrap justify-center gap-4">
                 {RESUME.certifications.map((cert, i) => (
                   <div key={i} className="flex items-center gap-3 bg-white px-6 py-4 rounded-xl border border-slate-200 shadow-sm hover:border-blue-400 hover:shadow-md transition-all group cursor-default">
                     <div className="w-2.5 h-2.5 bg-green-500 rounded-full shadow-[0_0_8px_rgba(34,197,94,0.6)] group-hover:scale-125 transition-transform"></div>
                     <span className="font-medium text-slate-700 group-hover:text-slate-900 transition-colors">{cert}</span>
                   </div>
                 ))}
            </div>
        </div>

      </div>
    </section>
  );
};
export default Skills;