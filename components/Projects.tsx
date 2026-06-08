import React from 'react';
import { ExternalLink, Workflow, BarChart2, HeartPulse } from 'lucide-react';

const Projects: React.FC = () => {
  const projects = [
    {
      title: 'Diagnóstico Operacional | Saúde',
      role: 'Análise de no-show, ocupação e faturamento',
      description:
        'Pacote productizado para estabelecimentos de saúde: a partir de CSV de agenda, gera dashboard HTML com taxa de faltas, ocupação, faturamento e série temporal. Usado como demonstração comercial do serviço de monitoramento.',
      tech: ['Python', 'Pandas', 'Estatística', 'HTML'],
      icon: <HeartPulse className="w-8 h-8 text-red-500" />,
      link: 'https://github.com/NicolasYMonteiro',
    },
    {
      title: 'ETL | E-commerce Data Pipeline',
      role: 'Pipeline end-to-end para dados de e-commerce',
      description:
        'Pipeline de dados integrando múltiplas fontes (APIs, dados brutos), com limpeza, padronização e carregamento em banco relacional. Fluxo automatizado com validações de qualidade.',
      tech: ['Python', 'SQL', 'PostgreSQL', 'APIs'],
      icon: <Workflow className="w-8 h-8 text-blue-600" />,
      link: 'https://github.com/NicolasYMonteiro',
    },
    {
      title: 'SQL | Advanced E-commerce Analytics',
      role: 'Análise avançada para tomada de decisão',
      description:
        'Análise de comportamento de clientes em e-commerce com SQL avançado: retenção, cohort analysis e lifetime value (LTV). Foco em responder perguntas reais de negócio.',
      tech: ['SQL', 'PostgreSQL', 'Window Functions'],
      icon: <BarChart2 className="w-8 h-8 text-teal-600" />,
      link: 'https://github.com/NicolasYMonteiro',
    },
  ];

  return (
    <section id="projects" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Projetos em Destaque</h2>
            <p className="text-slate-600 max-w-xl">
              Casos de uso reais onde apliquei engenharia de dados, estatística e automação — com foco em saúde e análise de negócio.
            </p>
          </div>
          <a
            href="https://github.com/NicolasYMonteiro"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center text-teal-600 hover:text-teal-700 font-medium transition-colors mt-4 md:mt-0"
          >
            Ver GitHub <ExternalLink className="ml-2 w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-2xl p-8 hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300 border border-slate-200 hover:border-teal-400 overflow-hidden flex flex-col h-full"
            >
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-110 duration-500">
                {project.icon}
              </div>

              <div className="relative z-10 flex-grow">
                <div className="mb-6 p-3 bg-slate-50 rounded-lg w-fit border border-slate-100">
                  {project.icon}
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-teal-600 transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs font-mono text-blue-600 mb-4 uppercase tracking-wide">{project.role}</p>

                <p className="text-slate-600 mb-6 leading-relaxed text-sm">{project.description}</p>
              </div>

              <div className="relative z-10 mt-auto pt-6 border-t border-slate-100">
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs font-semibold px-2.5 py-1 rounded bg-teal-50 text-teal-700 border border-teal-100"
                    >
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

export default Projects;
