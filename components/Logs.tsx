import React from 'react';
import { TranslationLog, TranslationStatus } from '../types';
import { Search, Filter, Download, MoreHorizontal, CheckCircle2, XCircle } from 'lucide-react';

export const Logs: React.FC = () => {
  // Mock Data
  const logs: TranslationLog[] = [
    { id: 'TRX-9821', sourceText: 'Hello world', targetLanguage: 'Spanish', model: 'Gemini 3 Flash', status: TranslationStatus.SUCCESS, timestamp: '2023-10-27 10:23:01', latency: 120, tokens: 45 },
    { id: 'TRX-9822', sourceText: 'Technical documentation regarding...', targetLanguage: 'French', model: 'Gemini 3 Pro', status: TranslationStatus.SUCCESS, timestamp: '2023-10-27 10:24:12', latency: 850, tokens: 1250 },
    { id: 'TRX-9823', sourceText: 'Error in system', targetLanguage: 'German', model: 'Gemini 3 Flash', status: TranslationStatus.FAILED, timestamp: '2023-10-27 10:25:05', latency: 45, tokens: 0 },
    { id: 'TRX-9824', sourceText: 'Marketing campaign brief', targetLanguage: 'Japanese', model: 'Gemini 3 Pro', status: TranslationStatus.SUCCESS, timestamp: '2023-10-27 10:26:45', latency: 1200, tokens: 3400 },
    { id: 'TRX-9825', sourceText: 'Login button', targetLanguage: 'Portuguese', model: 'Gemini 3 Flash', status: TranslationStatus.SUCCESS, timestamp: '2023-10-27 10:28:11', latency: 110, tokens: 12 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Translation Logs</h2>
          <p className="text-slate-500 mt-1">Audit and review recent translation activities.</p>
        </div>
        <div className="flex gap-2">
           <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50">
             <Filter size={16} /> Filter
           </button>
           <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50">
             <Download size={16} /> Export
           </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-4 border-b border-slate-100">
          <div className="relative">
            <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search by text, ID, or language..."
              className="pl-10 pr-4 py-2 bg-slate-50 border-none rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 w-full"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                <th className="px-6 py-4 font-semibold">ID</th>
                <th className="px-6 py-4 font-semibold">Source Text</th>
                <th className="px-6 py-4 font-semibold">Target</th>
                <th className="px-6 py-4 font-semibold">Model</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold">Stats</th>
                <th className="px-6 py-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {logs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-slate-600 font-mono">{log.id}</td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-slate-900 truncate max-w-[200px]">{log.sourceText}</p>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">{log.targetLanguage}</td>
                  <td className="px-6 py-4">
                    <span className={`text-xs px-2 py-1 rounded-full border ${
                      log.model.includes('Flash') 
                        ? 'bg-blue-50 text-blue-700 border-blue-100' 
                        : 'bg-purple-50 text-purple-700 border-purple-100'
                    }`}>
                      {log.model}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5">
                      {log.status === TranslationStatus.SUCCESS ? (
                        <CheckCircle2 size={16} className="text-emerald-500" />
                      ) : (
                        <XCircle size={16} className="text-rose-500" />
                      )}
                      <span className={`text-sm font-medium ${
                        log.status === TranslationStatus.SUCCESS ? 'text-emerald-700' : 'text-rose-700'
                      }`}>
                        {log.status}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col gap-1">
                      <span className="text-xs text-slate-500">{log.latency}ms</span>
                      <span className="text-xs text-slate-400">{log.tokens} toks</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-slate-400 hover:text-slate-600 p-1">
                      <MoreHorizontal size={20} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};