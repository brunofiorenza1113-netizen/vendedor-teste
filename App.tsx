
import React, { useState, useEffect } from 'react';
import { SalesInputs, SegmentType, StrategyType, GeneratedMessage } from './types';
import { generateSalesMessage } from './services/geminiService';
import InputForm from './components/InputForm';
import MessagePreview from './components/MessagePreview';

const App: React.FC = () => {
  const [inputs, setInputs] = useState<SalesInputs>({
    clientName: '',
    segment: SegmentType.MODA,
    product: '',
    objection: '',
    strategy: StrategyType.URGENCIA
  });

  const [lastMessage, setLastMessage] = useState<GeneratedMessage | null>(null);
  const [history, setHistory] = useState<GeneratedMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load history from local storage
  useEffect(() => {
    const saved = localStorage.getItem('vendedor_camaleao_history');
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    }
  }, []);

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    try {
      const content = await generateSalesMessage(inputs);
      const newMessage: GeneratedMessage = {
        id: Date.now().toString(),
        content,
        timestamp: Date.now(),
        inputs: { ...inputs }
      };
      
      setLastMessage(newMessage);
      const newHistory = [newMessage, ...history].slice(0, 10);
      setHistory(newHistory);
      localStorage.setItem('vendedor_camaleao_history', JSON.stringify(newHistory));
    } catch (err: any) {
      setError(err.message || "Algo deu errado");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-emerald-600 text-white shadow-lg sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2 rounded-xl backdrop-blur-sm">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tight leading-none">VENDEDOR CAMALEÃO</h1>
              <p className="text-emerald-100 text-xs font-medium uppercase tracking-widest mt-0.5">Mestre na Conversão via WhatsApp</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex flex-col items-end">
              <span className="text-[10px] text-emerald-200 font-bold uppercase tracking-tighter">Status da IA</span>
              <span className="flex items-center gap-1.5 text-xs font-bold bg-white/10 px-3 py-1 rounded-full border border-white/20">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(74,222,128,0.8)]"></span>
                ONLINE & PRONTO
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Form */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
               <h3 className="text-slate-500 font-bold text-xs uppercase tracking-widest mb-4">Como funciona?</h3>
               <p className="text-slate-600 text-sm leading-relaxed">
                 Nossa IA analisa o segmento e a objeção para criar uma mensagem curta, empática e altamente persuasiva. Sem palavras robóticas, apenas conversão pura.
               </p>
            </div>
            
            <InputForm 
              inputs={inputs} 
              setInputs={setInputs} 
              onSubmit={handleGenerate} 
              isLoading={loading} 
            />

            {error && (
              <div className="bg-red-50 border border-red-100 text-red-700 px-4 py-3 rounded-xl flex items-center gap-3 animate-bounce">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                <span className="text-sm font-medium">{error}</span>
              </div>
            )}
          </div>

          {/* Right Column: Results */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="flex-1 min-h-[400px]">
              <MessagePreview message={lastMessage} />
            </div>

            {/* History section */}
            {history.length > 0 && (
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Recentes</h3>
                <div className="space-y-3">
                  {history.map((msg) => (
                    <button
                      key={msg.id}
                      onClick={() => setLastMessage(msg)}
                      className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between group ${
                        lastMessage?.id === msg.id ? 'border-emerald-500 bg-emerald-50' : 'border-slate-100 bg-slate-50 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex-1 truncate pr-4">
                        <div className="flex items-center gap-2 mb-1">
                           <span className="text-xs font-bold text-slate-800">{msg.inputs.clientName}</span>
                           <span className="text-[10px] text-slate-400">•</span>
                           <span className="text-[10px] text-slate-500 italic">{msg.inputs.segment}</span>
                        </div>
                        <p className="text-sm text-slate-600 truncate">{msg.content}</p>
                      </div>
                      <svg className={`opacity-0 group-hover:opacity-100 transition-opacity ${lastMessage?.id === msg.id ? 'opacity-100 text-emerald-500' : 'text-slate-300'}`} xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-12 py-8 bg-slate-900 text-slate-400 border-t border-slate-800">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm font-medium">Vendedor Camaleão AI © 2024</p>
          <p className="text-xs mt-1 text-slate-600 tracking-wider">PODER DE PERSUASÃO PARA EQUIPES DE VENDAS</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
