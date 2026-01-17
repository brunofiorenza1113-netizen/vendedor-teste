import React, { useState } from 'react';
import { GeneratedMessage } from '../types';
import { generateAudio } from '../services/audioService';

interface MessagePreviewProps {
  message: GeneratedMessage | null;
}

const MessagePreview: React.FC<MessagePreviewProps> = ({ message }) => {
  const [copied, setCopied] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  
  // Estado para controlar o gênero da voz (Padrão: Feminino)
  const [selectedGender, setSelectedGender] = useState<'female' | 'male'>('female');

  if (!message) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-slate-400 bg-slate-100 rounded-2xl border-2 border-dashed border-slate-200 p-12">
        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="mb-4 opacity-50"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
        <p className="text-sm font-medium">Sua mensagem persuasiva aparecerá aqui</p>
      </div>
    );
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleWhatsApp = () => {
    const textEncoded = encodeURIComponent(message.content);
    window.open(`https://wa.me/?text=${textEncoded}`, '_blank');
  };

  const handlePlayAudio = async () => {
    // Se mudou o gênero, força gerar de novo, senão toca o cache
    // (Lógica simples: aqui sempre geramos de novo se clicar para garantir a voz certa)
    setIsPlaying(true);
    try {
      // Passa o gênero escolhido para a função
      const url = await generateAudio(message.content, selectedGender);
      setAudioUrl(url);
      new Audio(url).play();
    } catch (error) {
      alert("Erro ao gerar áudio. Verifique sua chave API e IDs de voz.");
      console.error(error);
    } finally {
      setIsPlaying(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden flex flex-col h-full">
      <div className="bg-emerald-50 px-6 py-4 border-b border-emerald-100 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
          <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider">Script Gerado</span>
        </div>
      </div>

      <div className="p-6 flex-1 overflow-auto bg-slate-50">
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 text-slate-700 leading-relaxed whitespace-pre-wrap font-medium">
          {message.content}
        </div>
      </div>

      {/* ÁREA DE CONTROLES */}
      <div className="p-4 bg-white border-t border-slate-100 flex flex-col gap-3">
        
        {/* Seletor de Gênero da Voz */}
        <div className="flex bg-slate-100 p-1 rounded-lg">
          <button 
            onClick={() => setSelectedGender('female')}
            className={`flex-1 py-2 text-sm font-bold rounded-md transition-all ${selectedGender === 'female' ? 'bg-white text-pink-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            👩 Feminina
          </button>
          <button 
            onClick={() => setSelectedGender('male')}
            className={`flex-1 py-2 text-sm font-bold rounded-md transition-all ${selectedGender === 'male' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            👨 Masculino
          </button>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {/* Botão Áudio */}
          <button 
            onClick={handlePlayAudio}
            disabled={isPlaying}
            className={`flex items-center justify-center gap-2 px-3 py-3 rounded-xl font-bold transition-all border ${selectedGender === 'female' ? 'bg-pink-50 text-pink-600 border-pink-100 hover:bg-pink-100' : 'bg-blue-50 text-blue-600 border-blue-100 hover:bg-blue-100'}`}
          >
            {isPlaying ? (
              <span className="animate-spin">⏳</span> 
            ) : (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>
                Ouvir
              </>
            )}
          </button>

          {/* Botão Copiar */}
          <button 
            onClick={handleCopy}
            className={`flex items-center justify-center gap-2 px-3 py-3 rounded-xl font-bold transition-all ${copied ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
          >
            {copied ? "Copiado!" : "Copiar"}
          </button>

          {/* Botão WhatsApp */}
          <button 
            onClick={handleWhatsApp}
            className="flex items-center justify-center gap-2 px-3 py-3 rounded-xl font-bold text-white bg-[#25D366] hover:bg-[#20bd5a] transition-all shadow-sm"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            Zap
          </button>
        </div>
      </div>
    </div>
  );
};

export default MessagePreview;