import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ChevronLeft, MoreVertical, Send, MoreHorizontal, Square, RefreshCcw, Smile, Plus, Copy, Trash2, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { api, MOCK_CHARACTERS } from '@/mockData';
import { Message, MessageRole, MessageStatus, CharacterCard } from '@/types';
import { cn, formatDate } from '@/lib/utils';

export default function ChatRoom() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([]);
  const [character, setCharacter] = useState<CharacterCard | null>(null);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initial data load
    api.getCharacter('c-1').then(setCharacter);
    api.getMessages(id || '').then(setMessages);
  }, [id]);

  useEffect(() => {
    // Scroll to bottom
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!inputText.trim() || isTyping) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      conversationId: id || '',
      role: MessageRole.USER,
      content: inputText,
      status: MessageStatus.SUCCESS,
      createdAt: new Date().toISOString(),
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    // Simulate AI thinking & streaming
    setTimeout(() => {
      const aiMsgId = (Date.now() + 1).toString();
      const aiMsg: Message = {
        id: aiMsgId,
        conversationId: id || '',
        role: MessageRole.ASSISTANT,
        content: '',
        status: MessageStatus.STREAMING,
        createdAt: new Date().toISOString(),
      };
      
      setMessages(prev => [...prev, aiMsg]);

      let fullContent = "I can definitely help you with that. The wind seems to be blowing in our favor today. Let's delve deeper into this story.";
      let currentLength = 0;
      
      const interval = setInterval(() => {
        currentLength += 3;
        if (currentLength >= fullContent.length) {
          setMessages(prev => prev.map(m => m.id === aiMsgId ? { ...m, content: fullContent, status: MessageStatus.SUCCESS } : m));
          setIsTyping(false);
          clearInterval(interval);
        } else {
          setMessages(prev => prev.map(m => m.id === aiMsgId ? { ...m, content: fullContent.slice(0, currentLength) } : m));
        }
      }, 50);
    }, 1500);
  };

  return (
    <div className="flex flex-col h-full bg-[#f8f9fc] relative">
      {/* Header */}
      <header className="h-16 bg-white/80 backdrop-blur-lg border-b border-gray-100 flex items-center px-4 sticky top-0 z-20">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex-1 flex items-center gap-3 ml-1">
          <Link to={`/character/${character?.id}`} className="relative">
            <img 
              src={character?.avatar} 
              alt={character?.name}
              className="w-10 h-10 rounded-full object-cover border border-gray-100 shadow-sm"
            />
            <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full" />
          </Link>
          <div className="flex flex-col">
            <h2 className="text-sm font-bold text-gray-900 leading-tight">{character?.name || 'Character'}</h2>
            <span className="text-[10px] text-gray-400 font-medium">{isTyping ? 'Typing...' : 'Online'}</span>
          </div>
        </div>
        <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
          <MoreVertical className="w-5 h-5" />
        </button>
      </header>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-6 space-y-6 scroll-smooth pb-32">
        {messages.map((msg, idx) => (
          <motion.div 
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            key={msg.id} 
            className={cn(
              "flex flex-col max-w-[85%]",
              msg.role === MessageRole.USER ? "ml-auto items-end" : "mr-auto items-start"
            )}
          >
            <div className={cn(
              "px-4 py-3 rounded-2xl shadow-sm text-[15px] leading-relaxed",
              msg.role === MessageRole.USER 
                ? "bg-indigo-600 text-white rounded-tr-none" 
                : "bg-white text-gray-800 border border-gray-100 rounded-tl-none"
            )}>
              {msg.content}
              {msg.status === MessageStatus.STREAMING && (
                <span className="inline-block w-1.5 h-4 bg-indigo-400 animate-pulse ml-1 align-middle" />
              )}
            </div>
            <div className="flex items-center gap-2 mt-1.5 px-1">
              <span className="text-[10px] text-gray-400 font-medium">{formatDate(msg.createdAt)}</span>
              {msg.role === MessageRole.ASSISTANT && (
                <div className="flex gap-2">
                   <button className="p-1 hover:text-indigo-500 text-gray-400 transition-colors">
                      <RefreshCcw className="w-3 h-3" />
                   </button>
                   <button className="p-1 hover:text-indigo-500 text-gray-400 transition-colors">
                      <Copy className="w-3 h-3" />
                   </button>
                </div>
              )}
            </div>
          </motion.div>
        ))}

        {isTyping && (
          <div className="flex flex-col items-start max-w-[85%]">
            <div className="bg-white border border-gray-100 px-4 py-3 rounded-2xl rounded-tl-none shadow-sm flex gap-1 items-center">
              <div className="w-1.5 h-1.5 bg-indigo-300 rounded-full animate-bounce [animation-delay:-0.3s]" />
              <div className="w-1.5 h-1.5 bg-indigo-300 rounded-full animate-bounce [animation-delay:-0.15s]" />
              <div className="w-1.5 h-1.5 bg-indigo-300 rounded-full animate-bounce" />
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <footer className="absolute bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur-xl border-t border-gray-100">
        <div className="flex gap-2 mb-3 overflow-x-auto no-scrollbar">
          {['Tell me a story', 'How are you?', 'Suggest a plan'].map(chip => (
            <button 
              key={chip} 
              onClick={() => setInputText(chip)}
              className="px-3 py-1.5 bg-gray-50 border border-gray-100 rounded-full text-xs text-gray-500 hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-100 transition-all whitespace-nowrap"
            >
              {chip}
            </button>
          ))}
        </div>
        <div className="flex items-end gap-2">
          <button className="p-3 bg-gray-100 text-gray-500 rounded-2xl hover:bg-gray-200 transition-colors">
            <Plus className="w-5 h-5" />
          </button>
          <div className="flex-1 bg-gray-100 rounded-2xl px-4 py-2.5 flex items-end">
            <textarea 
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Type your message..."
              rows={1}
              className="flex-1 bg-transparent border-none outline-none text-sm leading-relaxed max-h-32 resize-none py-0.5"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
            />
            <button className="p-1 text-gray-400 hover:text-indigo-500 transition-colors">
              <Smile className="w-5 h-5" />
            </button>
          </div>
          <button 
            onClick={handleSend}
            disabled={!inputText.trim()}
            className={cn(
              "p-3 rounded-2xl transition-all shadow-lg",
              inputText.trim() 
                ? "bg-indigo-600 text-white shadow-indigo-200" 
                : "bg-gray-100 text-gray-300 shadow-none pointer-events-none"
            )}
          >
            {isTyping ? <Square className="w-5 h-5 fill-white" /> : <Send className="w-5 h-5" />}
          </button>
        </div>
      </footer>
    </div>
  );
}
