
import React, { useState } from 'react';
import VoiceOrb from './components/VoiceOrb.tsx';
import ChatInterface from './components/ChatInterface.tsx';
import { InteractionMode, ChatMessage } from './types.ts';
import { callDomesticAI, AIProvider } from './services/aiService.ts';

const App: React.FC = () => {
  const [mode, setMode] = useState<InteractionMode>(InteractionMode.TEXT);
  const [provider, setProvider] = useState<AIProvider>('deepseek');
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'fairy', content: '仙气飘飘~ 欢迎回来，亲爱的！我是你的花仙子助手。', type: 'text', timestamp: Date.now() }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  
  const handleBotResponse = async (input: string) => {
    setIsLoading(true);
    try {
      const responseText = await callDomesticAI(input, provider);
      setMessages(prev => [...prev, {
        role: 'fairy',
        content: responseText,
        type: 'text',
        timestamp: Date.now()
      }]);
      setIsSpeaking(true);
      setTimeout(() => setIsSpeaking(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const sendMessage = (text: string) => {
    setMessages(prev => [...prev, { role: 'user', content: text, type: 'text', timestamp: Date.now() }]);
    handleBotResponse(text);
  };

  return (
    <div className="min-h-screen max-w-md mx-auto relative flex flex-col bg-white shadow-2xl overflow-hidden border-x border-green-50">
      <div className="h-1.5 bg-gradient-to-r from-emerald-400 via-green-500 to-teal-600" />
      
      <header className="px-6 py-4 bg-white/90 backdrop-blur-md border-b border-green-50 flex flex-col gap-2 shadow-sm">
        <div className="flex justify-between items-center">
          <div className="flex flex-col">
            <h1 className="text-xl font-black text-green-800 italic leading-none tracking-tighter">
              FLOWER <span className="text-emerald-500">FAIRY</span>
            </h1>
            <span className="text-[10px] text-gray-400 font-bold tracking-widest uppercase">Intelligent Multi-Modal</span>
          </div>
          
          <select 
            value={provider} 
            onChange={(e) => setProvider(e.target.value as AIProvider)}
            className="bg-green-50 text-green-700 text-[11px] font-bold px-3 py-1.5 rounded-full border border-green-100 outline-none"
          >
            <option value="deepseek">DeepSeek</option>
            <option value="qwen">通义千问</option>
            <option value="doubao">豆包</option>
            <option value="zhipu">智谱清言</option>
          </select>
        </div>
        <p className="text-[9px] text-gray-400">AI 引擎: <span className="text-green-600 font-bold uppercase">{provider}</span> 模式已连接</p>
      </header>

      <main className="flex-1 flex flex-col overflow-hidden relative bg-gradient-to-b from-green-50/20 to-white">
        {mode === InteractionMode.VOICE ? (
          <div className="flex-1 flex flex-col items-center justify-center p-10">
            <VoiceOrb isListening={isListening} isSpeaking={isSpeaking} />
            <div className="mt-12 text-center fairy-float text-green-900 font-bold">
              {isListening ? '仙子倾听中...' : isSpeaking ? '仙子播报中...' : '开启语音养护对话'}
            </div>
          </div>
        ) : mode === InteractionMode.TEXT ? (
          <div className="flex-1 overflow-hidden p-4">
            <ChatInterface messages={messages} onSendMessage={sendMessage} isLoading={isLoading} />
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <i className="fas fa-camera text-4xl text-green-200 mb-4"></i>
            <h3 className="font-bold text-green-800">AI 植物识别与诊断</h3>
            <button className="mt-4 bg-green-600 text-white px-10 py-3 rounded-full text-sm font-bold">立即拍摄</button>
          </div>
        )}
      </main>

      <nav className="h-20 bg-white border-t border-green-50 flex justify-around items-center px-6">
        <button onClick={() => setMode(InteractionMode.TEXT)} className={mode === InteractionMode.TEXT ? 'text-green-600' : 'text-gray-300'}>
          <i className="fas fa-comment-alt text-xl" />
        </button>
        <button 
          onClick={() => { setMode(InteractionMode.VOICE); setIsListening(!isListening); }}
          className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-xl ${isListening ? 'bg-rose-500' : 'bg-emerald-600'} text-white -mt-8`}
        >
          <i className={`fas ${isListening ? 'fa-microphone' : 'fa-microphone'} text-xl`} />
        </button>
        <button onClick={() => setMode(InteractionMode.VISION)} className={mode === InteractionMode.VISION ? 'text-green-600' : 'text-gray-300'}>
          <i className="fas fa-leaf text-xl" />
        </button>
      </nav>
    </div>
  );
};

export default App;
