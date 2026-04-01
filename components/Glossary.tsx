import React, { useState } from 'react';
import { GlossaryItem } from '../types';
import { Plus, Trash2, Search, BookOpen } from 'lucide-react';

export const Glossary: React.FC = () => {
  const [items, setItems] = useState<GlossaryItem[]>([
    { id: '1', term: 'API', definition: 'Application Programming Interface', language: 'Global' },
    { id: '2', term: 'Backend', definition: 'Server-side application logic', language: 'English' },
    { id: '3', term: 'Frontend', definition: 'Client-side application interface', language: 'English' },
    { id: '4', term: 'Deploy', definition: 'Desplegar (Software)', language: 'Spanish' },
  ]);
  const [newItem, setNewItem] = useState({ term: '', definition: '', language: 'English' });
  const [searchTerm, setSearchTerm] = useState('');

  const handleAdd = () => {
    if (!newItem.term || !newItem.definition) return;
    const item: GlossaryItem = {
      id: Date.now().toString(),
      term: newItem.term,
      definition: newItem.definition,
      language: newItem.language
    };
    setItems([item, ...items]);
    setNewItem({ term: '', definition: '', language: 'English' });
  };

  const handleDelete = (id: string) => {
    setItems(items.filter(i => i.id !== id));
  };

  const filteredItems = items.filter(item => 
    item.term.toLowerCase().includes(searchTerm.toLowerCase()) || 
    item.definition.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Glossary Management</h2>
          <p className="text-slate-500 mt-1">Manage custom terminology to ensure translation consistency.</p>
        </div>
        <div className="relative">
          <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search terms..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 w-full md:w-64"
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        {/* Add New Item Form */}
        <div className="p-6 bg-slate-50 border-b border-slate-100">
          <h3 className="text-sm font-semibold text-slate-900 mb-4 flex items-center gap-2">
            <Plus size={16} /> Add New Term
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <input
              placeholder="Term (e.g. 'Flux Capacitor')"
              value={newItem.term}
              onChange={(e) => setNewItem({...newItem, term: e.target.value})}
              className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:border-blue-500 focus:outline-none"
            />
            <input
              placeholder="Definition/Translation"
              value={newItem.definition}
              onChange={(e) => setNewItem({...newItem, definition: e.target.value})}
              className="md:col-span-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:border-blue-500 focus:outline-none"
            />
             <div className="flex gap-2">
               <select
                 value={newItem.language}
                 onChange={(e) => setNewItem({...newItem, language: e.target.value})}
                 className="flex-1 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:border-blue-500 focus:outline-none"
               >
                 <option>English</option>
                 <option>Spanish</option>
                 <option>French</option>
                 <option>Global</option>
               </select>
               <button 
                onClick={handleAdd}
                className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-lg transition-colors"
              >
                <Plus size={20} />
              </button>
             </div>
          </div>
        </div>

        {/* List */}
        <div className="divide-y divide-slate-100">
          {filteredItems.length === 0 ? (
            <div className="p-12 text-center text-slate-400">
              <BookOpen size={48} className="mx-auto mb-4 opacity-20" />
              <p>No terms found. Add one above.</p>
            </div>
          ) : (
            filteredItems.map((item) => (
              <div key={item.id} className="p-4 hover:bg-slate-50 transition-colors flex items-center justify-between group">
                <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <span className="font-semibold text-slate-900">{item.term}</span>
                    <span className="ml-2 px-2 py-0.5 bg-slate-100 text-slate-500 text-[10px] uppercase tracking-wider rounded-full">{item.language}</span>
                  </div>
                  <div className="md:col-span-2 text-slate-600 text-sm">{item.definition}</div>
                </div>
                <button 
                  onClick={() => handleDelete(item.id)}
                  className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};