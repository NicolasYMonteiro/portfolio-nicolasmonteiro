import React from 'react';
import { RESUME, PORTFOLIO_URL } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white py-8 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
        <div className="mb-4 md:mb-0 text-center md:text-left">
          <p className="text-slate-900 font-semibold">{RESUME.name}</p>
          <p className="text-slate-500 text-sm">{RESUME.title}</p>
        </div>

        <div className="text-slate-500 text-sm text-center">
          <a href={PORTFOLIO_URL} className="hover:text-teal-600 transition-colors">
            {RESUME.contacts.portfolio}
          </a>
          <span className="mx-2">·</span>
          &copy; {new Date().getFullYear()}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
