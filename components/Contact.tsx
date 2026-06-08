import React from 'react';
import { RESUME, WHATSAPP_URL } from '../constants';
import { Mail, Phone, MapPin, Linkedin, Github, MessageCircle } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-white relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl bg-teal-100/50 blur-3xl rounded-full -z-10 mix-blend-multiply"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-bold text-slate-900 mb-6">Vamos Conversar?</h2>
        <p className="text-slate-600 text-lg mb-8 max-w-2xl mx-auto">
          Disponível para oportunidades em Análise de Dados, BI e Engenharia de Software — e para
          conversas sobre monitoramento de dados na área da saúde.
        </p>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center px-8 py-4 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-all shadow-lg shadow-green-500/20 mb-12"
        >
          <MessageCircle className="w-5 h-5 mr-2" />
          WhatsApp — Agendar conversa
        </a>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <a
            href={`mailto:${RESUME.contacts.email}`}
            className="bg-white p-6 rounded-xl border border-slate-200 shadow-lg shadow-slate-200/50 hover:border-teal-400 hover:-translate-y-1 transition-all group"
          >
            <div className="w-12 h-12 mx-auto bg-slate-50 rounded-full flex items-center justify-center mb-4 group-hover:bg-teal-50 transition-colors">
              <Mail className="w-6 h-6 text-teal-600" />
            </div>
            <h3 className="text-slate-900 font-medium mb-1">Email</h3>
            <p className="text-slate-500 text-sm break-all">{RESUME.contacts.email}</p>
          </a>

          <a
            href={`tel:${RESUME.contacts.phone.replace(/\D/g, '')}`}
            className="bg-white p-6 rounded-xl border border-slate-200 shadow-lg shadow-slate-200/50 hover:border-teal-400 hover:-translate-y-1 transition-all group"
          >
            <div className="w-12 h-12 mx-auto bg-slate-50 rounded-full flex items-center justify-center mb-4 group-hover:bg-teal-50 transition-colors">
              <Phone className="w-6 h-6 text-teal-600" />
            </div>
            <h3 className="text-slate-900 font-medium mb-1">Telefone</h3>
            <p className="text-slate-500 text-sm">{RESUME.contacts.phone}</p>
          </a>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-lg shadow-slate-200/50 hover:border-teal-400 hover:-translate-y-1 transition-all group cursor-default">
            <div className="w-12 h-12 mx-auto bg-slate-50 rounded-full flex items-center justify-center mb-4 group-hover:bg-teal-50 transition-colors">
              <MapPin className="w-6 h-6 text-teal-600" />
            </div>
            <h3 className="text-slate-900 font-medium mb-1">Localização</h3>
            <p className="text-slate-500 text-sm">{RESUME.location}</p>
          </div>
        </div>

        <div className="flex justify-center gap-6">
          <a
            href={`https://${RESUME.contacts.linkedin}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 bg-[#0077b5] text-white rounded-lg hover:bg-[#006396] transition-colors font-medium shadow-md"
          >
            <Linkedin className="w-5 h-5" /> LinkedIn
          </a>
          <a
            href={`https://${RESUME.contacts.github}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 bg-[#24292e] text-white rounded-lg hover:bg-[#1b1f23] transition-colors font-medium shadow-md"
          >
            <Github className="w-5 h-5" /> GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
