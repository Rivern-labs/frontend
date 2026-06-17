'use client';

import { useState } from 'react';

interface DraftTemplate {
  id: string;
  name: string;
  description: string;
  category: string;
  icon: string;
}

const TEMPLATES: DraftTemplate[] = [
  { id: '1', name: 'Non-Disclosure Agreement', description: 'Standard mutual NDA template', category: 'Contracts', icon: '📄' },
  { id: '2', name: 'Service Agreement', description: 'Professional services contract', category: 'Contracts', icon: '📋' },
  { id: '3', name: 'Employment Contract', description: 'Standard employment agreement', category: 'Contracts', icon: '👔' },
  { id: '4', name: 'Terms of Service', description: 'Website/app terms of service', category: 'Digital', icon: '🌐' },
  { id: '5', name: 'Privacy Policy', description: 'Data privacy policy document', category: 'Digital', icon: '🔒' },
  { id: '6', name: 'Legal Notice', description: 'Formal legal notice letter', category: 'Litigation', icon: '⚖️' },
  { id: '7', name: 'Affidavit', description: 'Sworn affidavit template', category: 'Litigation', icon: '📝' },
  { id: '8', name: 'Power of Attorney', description: 'General power of attorney', category: 'Governance', icon: '📜' },
];

const CATEGORIES = ['Contracts', 'Digital', 'Litigation', 'Governance'];

export default function DraftView() {
  const [selectedTemplate, setSelectedTemplate] = useState<DraftTemplate | null>(null);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [output, setOutput] = useState('');

  const handleSelect = (template: DraftTemplate) => {
    setSelectedTemplate(template);
    setFormData({});
    setOutput('');
  };

  const handleGenerate = () => {
    setOutput(`# ${selectedTemplate?.name}\n\nGenerated content for ${selectedTemplate?.name} will appear here.\n\nThis is a placeholder until the backend drafting endpoint is available.`);
  };

  if (output) {
    return (
      <div className="flex-1 overflow-y-auto px-6 py-8">
        <div className="max-w-[800px] mx-auto">
          <button
            onClick={() => setOutput('')}
            className="flex items-center gap-1.5 text-sm text-text-secondary hover:text-text-primary mb-4 transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m12 19-7-7 7-7" /><path d="M19 12H5" />
            </svg>
            Back
          </button>
          <div className="draft-content">
            <h1 className="text-xl font-bold text-text-primary mb-4">{selectedTemplate?.name}</h1>
            <div className="p-6 rounded-[10px] bg-bg-secondary border border-border-color whitespace-pre-wrap text-sm text-text-primary leading-relaxed">
              {output}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (selectedTemplate) {
    return (
      <div className="flex-1 overflow-y-auto px-6 py-8">
        <div className="max-w-[800px] mx-auto">
          <button
            onClick={() => setSelectedTemplate(null)}
            className="flex items-center gap-1.5 text-sm text-text-secondary hover:text-text-primary mb-4 transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m12 19-7-7 7-7" /><path d="M19 12H5" />
            </svg>
            Back to templates
          </button>
          <h1 className="text-xl font-bold text-text-primary mb-1">{selectedTemplate.name}</h1>
          <p className="text-sm text-text-secondary mb-6">{selectedTemplate.description}</p>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">Party A (Your Name/Organization)</label>
              <input
                type="text"
                value={formData.partyA || ''}
                onChange={(e) => setFormData((p) => ({ ...p, partyA: e.target.value }))}
                className="w-full h-11 px-3.5 rounded-[10px] bg-bg-tertiary border border-border-color text-sm text-text-primary placeholder:text-text-quaternary outline-none focus:border-border-focus focus:shadow-glow transition-all"
                placeholder="Enter name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">Party B (Counterparty)</label>
              <input
                type="text"
                value={formData.partyB || ''}
                onChange={(e) => setFormData((p) => ({ ...p, partyB: e.target.value }))}
                className="w-full h-11 px-3.5 rounded-[10px] bg-bg-tertiary border border-border-color text-sm text-text-primary placeholder:text-text-quaternary outline-none focus:border-border-focus focus:shadow-glow transition-all"
                placeholder="Enter name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">Effective Date</label>
              <input
                type="date"
                value={formData.date || ''}
                onChange={(e) => setFormData((p) => ({ ...p, date: e.target.value }))}
                className="w-full h-11 px-3.5 rounded-[10px] bg-bg-tertiary border border-border-color text-sm text-text-primary outline-none focus:border-border-focus focus:shadow-glow transition-all"
              />
            </div>
            <button
              onClick={handleGenerate}
              className="w-full h-11 rounded-[10px] bg-accent-gold text-[#0d1117] text-sm font-semibold hover:brightness-110 transition-all"
            >
              Generate Document
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto px-6 py-8">
      <div className="max-w-[800px] mx-auto">
        <h1 className="library-title text-[1.5rem] font-bold text-text-primary mb-2">Draft</h1>
        <p className="text-sm text-text-secondary mb-8">Choose a template to start drafting</p>

        {CATEGORIES.map((category) => {
          const items = TEMPLATES.filter((t) => t.category === category);
          return (
            <div key={category} className="mb-10">
              <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-4">{category}</h2>
              <div className="grid gap-3" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
                {items.map((template) => (
                  <button
                    key={template.id}
                    onClick={() => handleSelect(template)}
                    className="flex items-start gap-3 p-4 rounded-[10px] bg-bg-secondary border border-border-color text-left cursor-pointer transition-all duration-150 hover:border-accent-gold hover:bg-bg-hover"
                  >
                    <span className="text-xl shrink-0 mt-0.5" role="img" aria-label={template.name}>
                      {template.icon}
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-text-primary">{template.name}</div>
                      <div className="text-xs text-text-tertiary mt-0.5">{template.description}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
