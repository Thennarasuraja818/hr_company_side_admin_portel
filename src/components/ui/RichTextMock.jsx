import React, { useState } from 'react';
import {
  Bold,
  Italic,
  Underline,
  List,
  ListOrdered,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Link,
  Code
} from 'lucide-react';

const RichTextMock = ({ value, onChange, placeholder, label, id }) => {
  const [activeFormats, setActiveFormats] = useState([]);

  const toggleFormat = (format) => {
    if (activeFormats.includes(format)) {
      setActiveFormats(prev => prev.filter(f => f !== format));
    } else {
      setActiveFormats(prev => [...prev, format]);
    }
  };

  const getStyleClass = () => {
    let classes = '';
    if (activeFormats.includes('bold')) classes += ' font-bold';
    if (activeFormats.includes('italic')) classes += ' italic';
    if (activeFormats.includes('underline')) classes += ' underline';
    if (activeFormats.includes('code')) classes += ' font-mono bg-slate-50 text-indigo-600 px-1 py-0.5 rounded';
    return classes;
  };

  return (
    <div className="space-y-1.5 text-left">
      {label && (
        <label htmlFor={id} className="block text-sm font-semibold text-slate-700">
          {label}
        </label>
      )}
      <div className="border border-slate-200 rounded-xl overflow-hidden bg-white focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-500/10 transition-all">
        {/* Editor Toolbar */}
        <div className="flex flex-wrap items-center gap-1 bg-slate-50 px-3 py-2 border-b border-slate-200">
          <button
            type="button"
            onClick={() => toggleFormat('bold')}
            className={`p-1.5 rounded-lg hover:bg-slate-200 transition-colors ${
              activeFormats.includes('bold') ? 'bg-slate-200 text-slate-800' : 'text-slate-500'
            }`}
          >
            <Bold className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => toggleFormat('italic')}
            className={`p-1.5 rounded-lg hover:bg-slate-200 transition-colors ${
              activeFormats.includes('italic') ? 'bg-slate-200 text-slate-800' : 'text-slate-500'
            }`}
          >
            <Italic className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => toggleFormat('underline')}
            className={`p-1.5 rounded-lg hover:bg-slate-200 transition-colors ${
              activeFormats.includes('underline') ? 'bg-slate-200 text-slate-800' : 'text-slate-500'
            }`}
          >
            <Underline className="w-4 h-4" />
          </button>

          <div className="w-px h-5 bg-slate-200 mx-1" />

          <button
            type="button"
            className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-500 transition-colors"
          >
            <List className="w-4 h-4" />
          </button>
          <button
            type="button"
            className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-500 transition-colors"
          >
            <ListOrdered className="w-4 h-4" />
          </button>

          <div className="w-px h-5 bg-slate-200 mx-1" />

          <button
            type="button"
            className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-500 transition-colors"
          >
            <AlignLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-500 transition-colors"
          >
            <AlignCenter className="w-4 h-4" />
          </button>
          <button
            type="button"
            className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-500 transition-colors"
          >
            <AlignRight className="w-4 h-4" />
          </button>

          <div className="w-px h-5 bg-slate-200 mx-1" />

          <button
            type="button"
            onClick={() => toggleFormat('code')}
            className={`p-1.5 rounded-lg hover:bg-slate-200 transition-colors ${
              activeFormats.includes('code') ? 'bg-slate-200 text-slate-800' : 'text-slate-500'
            }`}
          >
            <Code className="w-4 h-4" />
          </button>
          <button
            type="button"
            className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-500 transition-colors"
          >
            <Link className="w-4 h-4" />
          </button>
        </div>

        {/* Text Area */}
        <textarea
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`w-full min-h-[140px] p-4 text-sm text-slate-800 border-none outline-none focus:ring-0 resize-y bg-white ${getStyleClass()}`}
        />
      </div>
    </div>
  );
};

export default RichTextMock;
