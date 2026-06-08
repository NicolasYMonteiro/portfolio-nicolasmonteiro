import React from 'react';
import { RESUME } from '../constants';
import { ArrowRight, Award, Github, Linkedin } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="about" className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden bg-slate-50">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-400/20 rounded-full blur-3xl mix-blend-multiply"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl mix-blend-multiply"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        <p className="text-teal-600 font-semibold text-sm uppercase tracking-wide mb-4">
          {RESUME.title}
        </p>

        <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight mb-6">
          Transformando <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-blue-600">Dados</span>{' '}
          <br className="hidden md:block" />
          em Inteligência.
        </h1>

        <p className="mt-4 max-w-2xl text-xl text-slate-600 mb-6 leading-relaxed">
          Olá, sou <span className="text-slate-900 font-semibold">{RESUME.name}</span>.{' '}
          {RESUME.summary.split('.')[0]}.
        </p>

        <div className="flex flex-wrap justify-center gap-3 mb-10 max-w-2xl">
          {RESUME.highlights.map((item) => (
            <span
              key={item}
              className="inline-flex items-center text-xs font-medium px-3 py-1.5 rounded-full bg-white border border-slate-200 text-slate-600 shadow-sm"
            >
              <Award className="w-3 h-3 mr-1.5 text-teal-500" />
              {item}
            </span>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <a
            href="#projects"
            className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-teal-600 hover:bg-teal-700 md:py-4 md:text-lg transition-all shadow-lg shadow-teal-500/20"
          >
            Ver Projetos
            <ArrowRight className="ml-2 h-5 w-5" />
          </a>
          <a
            href="#services"
            className="inline-flex items-center justify-center px-8 py-3 border border-slate-300 text-base font-medium rounded-lg text-slate-700 bg-white hover:bg-slate-50 md:py-4 md:text-lg transition-all shadow-sm"
          >
            Serviços em Saúde
          </a>
        </div>

        <div className="mt-12 flex space-x-6">
          <a
            href={`https://${RESUME.contacts.github}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-500 hover:text-slate-900 transition-colors"
          >
            <Github className="h-8 w-8" />
          </a>
          <a
            href={`https://${RESUME.contacts.linkedin}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-500 hover:text-blue-600 transition-colors"
          >
            <Linkedin className="h-8 w-8" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
