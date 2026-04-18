import React from 'react';
import { Download, FileDown, Sparkles } from 'lucide-react';

export default function PageHeader({ eyebrow, title, subtitle, actions }) {
  return (
    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
      <div>
        <div className="panel-eyebrow">{eyebrow}</div>
        <h1 className="mt-1 font-display text-4xl md:text-5xl text-ivory tracking-wide">
          <span className="serif-rule" />
          {title}
        </h1>
        {subtitle && (
          <p className="mt-2 text-sm text-slate-300 max-w-2xl leading-relaxed">{subtitle}</p>
        )}
      </div>
      <div className="flex items-center gap-2">
        {actions}
        <button className="btn-ghost">
          <Download className="h-3.5 w-3.5" />
          Export
        </button>
        <button className="btn-gold group">
          <Sparkles className="h-3.5 w-3.5" />
          Generate Investor Memo
          <FileDown className="h-3.5 w-3.5 opacity-70 group-hover:translate-x-0.5 transition" />
        </button>
      </div>
    </div>
  );
}
