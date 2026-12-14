import React from 'react';

export default function LanguageSwitch({ language, onChange, className = 'h-9', title }) {
  return (
    <div role="group" aria-label="Language switcher" title={title} className={`language-switch ${className}`}>
      {['id', 'en'].map((code) => (
        <button
          key={code}
          type="button"
          aria-pressed={language === code}
          onClick={() => onChange(code)}
          className="font-mono font-bold text-xs px-2.5 transition-colors"
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
