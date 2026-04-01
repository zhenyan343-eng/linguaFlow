import React, { useState } from 'react';
import { GeminiModel } from '../types';
import { translateText, analyzeTranslation } from '../services/geminiService';
import { ArrowRight, Sparkles, Loader2, Copy, Check, MessageSquareQuote } from 'lucide-react';

export const Playground: React.FC = () => {
  const [sourceText, setSourceText] = useState('');
  const [targetLang, setTargetLang] = useState('Spanish');
  const [model, setModel] = useState<GeminiModel>(GeminiModel.FLASH);
  const [context, setContext] = useState('');
  const [result, setResult] = useState('');
  const [analysis, setAnalysis] = useState('');
  const [loading, setLoading] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleTranslate = async () => {
    if (!sourceText.trim()) return;
    setLoading(true);
    setResult('');
    setAnalysis('');
    try {
      const translated = await translateText(sourceText, targetLang, model, context);
      setResult(translated);
    } catch (error) {
      setResult("Error: Unable to translate. Please check your configuration.");
    } finally {
      setLoading(false);
    }
  };

  const handleAnalyze = async () => {
    if (!sourceText || !result) return;
    setAnalyzing(true);
    try {
      const analysisResult = await analyzeTranslation(sourceText, result, targetLang);
      setAnalysis(analysisResult);
    } catch (error) {
      setAnalysis("Error analyzing translation.");
    } finally {
      setAnalyzing(false);
    }
  };

  const copyToClipboard = () => {
    if (result) {
      navigator.clipboard.writeText(result);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900">AI Translation Playground</h2>
        <p className="text-slate-500 mt-1">Test and validate translation prompts using live Gemini models.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Configuration Panel */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-4">Configuration</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Model</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setModel(GeminiModel.FLASH)}
                    className={`px-3 py-2 text-sm rounded-lg border transition-all ${
                      model === GeminiModel.FLASH 
                        ? 'bg-blue-50 border-blue-200 text-blue-700 font-medium' 
                        : 'border-slate-200 text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    Flash 3.0
                  </button>
                  <button
                    onClick={() => setModel(GeminiModel.PRO)}
                    className={`px-3 py-2 text-sm rounded-lg border transition-all ${
                      model === GeminiModel.PRO 
                        ? 'bg-purple-50 border-purple-200 text-purple-700 font-medium' 
                        : 'border-slate-200 text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    Pro 3.0
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Target Language</label>
                <select 
                  value={targetLang}
                  onChange={(e) => setTargetLang(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                >
                  <option value="Spanish">Spanish</option>
                  <option value="French">French</option>
                  <option value="German">German</option>
                  <option value="Chinese (Simplified)">Chinese (Simplified)</option>
                  <option value="Japanese">Japanese</option>
                  <option value="Portuguese">Portuguese</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Context / Tone (Optional)</label>
                <textarea 
                  value={context}
                  onChange={(e) => setContext(e.target.value)}
                  placeholder="e.g. Formal, Medical, casual conversation..."
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-700 h-24 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                />
              </div>
            </div>
          </div>

          <button 
            onClick={handleTranslate}
            disabled={loading || !sourceText}
            className={`w-full py-3 px-4 rounded-xl flex items-center justify-center gap-2 font-semibold text-white transition-all shadow-lg shadow-blue-500/25 ${
              loading || !sourceText
                ? 'bg-slate-300 cursor-not-allowed' 
                : 'bg-blue-600 hover:bg-blue-700 active:transform active:scale-95'
            }`}
          >
            {loading ? <Loader2 size={20} className="animate-spin" /> : <Sparkles size={20} />}
            {loading ? 'Translating...' : 'Generate Translation'}
          </button>
        </div>

        {/* Translation Area */}
        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-[500px]">
            {/* Input */}
            <div className="flex flex-col h-full bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="px-4 py-3 bg-slate-50 border-b border-slate-100 flex justify-between items-center">
                <span className="text-xs font-semibold text-slate-500 uppercase">Source Text</span>
                <span className="text-xs text-slate-400">{sourceText.length} chars</span>
              </div>
              <textarea
                value={sourceText}
                onChange={(e) => setSourceText(e.target.value)}
                placeholder="Enter text to translate..."
                className="flex-1 w-full p-4 resize-none focus:outline-none text-slate-700 leading-relaxed"
              />
            </div>

            {/* Output */}
            <div className="flex flex-col h-full bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden relative">
              <div className="px-4 py-3 bg-slate-100 border-b border-slate-200 flex justify-between items-center">
                <span className="text-xs font-semibold text-slate-500 uppercase">Translation Output</span>
                {result && (
                  <button 
                    onClick={copyToClipboard}
                    className="text-slate-500 hover:text-blue-600 transition-colors"
                  >
                    {copied ? <Check size={16} /> : <Copy size={16} />}
                  </button>
                )}
              </div>
              <div className="flex-1 p-4 overflow-y-auto">
                {result ? (
                  <p className="text-slate-800 leading-relaxed whitespace-pre-wrap">{result}</p>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-slate-400">
                    <ArrowRight size={24} className="mb-2 opacity-20" />
                    <span className="text-sm">Translation will appear here</span>
                  </div>
                )}
              </div>

              {/* Analysis Overlay/Footer */}
              {result && (
                <div className="border-t border-slate-200 bg-white p-4">
                  {!analysis ? (
                    <button
                      onClick={handleAnalyze}
                      disabled={analyzing}
                      className="text-sm text-purple-600 font-medium flex items-center gap-2 hover:text-purple-700 disabled:opacity-50"
                    >
                      {analyzing ? <Loader2 size={16} className="animate-spin" /> : <MessageSquareQuote size={16} />}
                      AI Critique Quality
                    </button>
                  ) : (
                    <div className="animate-fadeIn">
                      <div className="flex items-center gap-2 text-purple-600 text-xs font-bold uppercase mb-2">
                         <Sparkles size={12} /> AI Analysis
                      </div>
                      <p className="text-sm text-slate-600 leading-relaxed">{analysis}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};