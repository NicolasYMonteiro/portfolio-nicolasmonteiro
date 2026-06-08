import React from 'react';
import { SERVICES, WHATSAPP_URL } from '../constants';
import { Bell, Check, MessageCircle, Settings, TrendingUp } from 'lucide-react';

const planIcons: Record<string, React.ReactNode> = {
  setup: <Settings className="w-6 h-6 text-teal-600" />,
  basico: <Bell className="w-6 h-6 text-teal-600" />,
  pro: <TrendingUp className="w-6 h-6 text-teal-600" />,
};

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-teal-600 font-semibold text-sm uppercase tracking-wide mb-3">
            Consultoria productizada
          </p>
          <h2 className="text-3xl font-bold text-slate-900 mb-4">{SERVICES.title}</h2>
          <p className="text-slate-600 max-w-2xl mx-auto leading-relaxed">{SERVICES.subtitle}</p>
          <p className="text-slate-400 text-sm mt-3 max-w-xl mx-auto italic">{SERVICES.disclaimer}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {SERVICES.plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative rounded-2xl p-8 flex flex-col h-full border transition-all ${
                plan.highlighted
                  ? 'border-teal-400 shadow-xl shadow-teal-100/50 bg-gradient-to-b from-teal-50/50 to-white'
                  : 'border-slate-200 bg-white hover:border-teal-300 hover:shadow-lg'
              }`}
            >
              {plan.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-teal-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                  Mais popular
                </span>
              )}

              <div className="mb-4 p-3 bg-slate-50 rounded-lg w-fit border border-slate-100">
                {planIcons[plan.id]}
              </div>

              <h3 className="text-xl font-bold text-slate-900 mb-1">{plan.name}</h3>
              <div className="mb-4">
                <span className="text-2xl font-extrabold text-teal-600">{plan.price}</span>
                {plan.priceNote && (
                  <span className="text-slate-500 text-sm ml-1">{plan.priceNote}</span>
                )}
              </div>

              <p className="text-slate-600 text-sm mb-6 leading-relaxed">{plan.description}</p>

              <ul className="space-y-3 mb-6 flex-grow">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start text-sm text-slate-600">
                    <Check className="w-4 h-4 text-teal-500 mr-2 mt-0.5 shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              {plan.alertExample && (
                <div className="mt-auto pt-4 border-t border-slate-100">
                  <p className="text-xs text-slate-400 uppercase tracking-wide mb-2">Exemplo de alerta</p>
                  <p className="text-sm text-slate-600 bg-slate-50 rounded-lg p-3 border border-slate-100 italic">
                    "{plan.alertExample}"
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-4 bg-teal-600 hover:bg-teal-700 text-white font-medium rounded-lg transition-all shadow-lg shadow-teal-500/20"
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            Agendar conversa de 15 min
          </a>
          <p className="text-slate-400 text-sm mt-3">Gratuita — mostro um exemplo ao vivo antes de qualquer compromisso</p>
        </div>
      </div>
    </section>
  );
};

export default Services;
