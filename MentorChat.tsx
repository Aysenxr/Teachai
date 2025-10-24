import React, { useState, useRef, useEffect, useCallback } from 'react';
import { createMentorChatSession } from '../services/geminiService';
import type { ChatMessage } from '../types';
import type { Chat } from '@google/genai';
import { Icons } from '../constants';

// A simple markdown parser to handle bold text and newlines
const SimpleMarkdown: React.FC<{ text: string }> = ({ text }) => {
  const formatText = (inputText: string) => {
    return inputText
      .split('**').map((part, index) => index % 2 !== 0 ? <b key={index}>{part}</b> : part)
      .map((part, index) => 
        typeof part === 'string' ? part.split('\n').map((line, i) => (
          <React.Fragment key={`${index}-${i}`}>
            {line}
            {i < part.split('\n').length - 1 && <br />}
          </React.Fragment>
        )) : part
      );
  };
  return <>{formatText(text)}</>;
};

const TypingIndicator = () => (
    <div className="flex items-center space-x-1">
        <div className="w-2 h-2 bg-slate-400 rounded-full animate-pulse [animation-delay:-0.3s]"></div>
        <div className="w-2 h-2 bg-slate-400 rounded-full animate-pulse [animation-delay:-0.15s]"></div>
        <div className="w-2 h-2 bg-slate-400 rounded-full animate-pulse"></div>
    </div>
);

const MentorChat: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatRef = useRef<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    chatRef.current = createMentorChatSession();
     setMessages([{ role: 'model', text: `Hello! I'm your TeachAI mentor. I can teach you about AI, help you with prompts, or just chat about technology. What would you like to learn first?` }]);
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading || !chatRef.current) return;

    const userMessage: ChatMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const stream = await chatRef.current.sendMessageStream({ message: input });
      let modelResponse = '';
      setMessages(prev => [...prev, { role: 'model', text: '' }]);

      for await (const chunk of stream) {
        modelResponse += chunk.text;
        setMessages(prev => {
          const newMessages = [...prev];
          newMessages[newMessages.length - 1] = { role: 'model', text: modelResponse };
          return newMessages;
        });
      }
    } catch (error) {
      console.error('Error sending message:', error);
      setMessages(prev => [...prev, { role: 'model', text: 'Sorry, I encountered an error. Please try again.' }]);
    } finally {
      setIsLoading(false);
    }
  }, [input, isLoading]);

  return (
    <div className="flex flex-col h-full p-4 sm:p-8">
      <div className="text-center mb-6">
        <h2 className="text-3xl font-bold text-slate-900">AI Mentor</h2>
        <p className="text-slate-600 mt-1">Your personal guide to the world of AI. Ask me anything!</p>
      </div>
      <div className="flex-grow bg-white border border-slate-200 rounded-xl flex flex-col overflow-hidden">
        <div className="flex-1 p-6 space-y-6 overflow-y-auto">
          {messages.map((msg, index) => (
            <div key={index} className={`flex items-start gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              {msg.role === 'model' && <Icons.MentorAvatar className="w-8 h-8 flex-shrink-0" />}
              <div className={`max-w-lg p-3 rounded-xl ${msg.role === 'user' ? 'bg-purple-600 text-white' : 'bg-slate-200 text-slate-800'}`}>
                <p className="text-sm"><SimpleMarkdown text={msg.text} /></p>
              </div>
              {msg.role === 'user' && <Icons.UserAvatar className="w-8 h-8 flex-shrink-0" />}
            </div>
          ))}
          {isLoading && (
             <div className="flex items-start gap-3 justify-start">
               <Icons.MentorAvatar className="w-8 h-8 flex-shrink-0" />
               <div className="max-w-lg p-3 rounded-xl bg-slate-200 text-slate-800">
                <TypingIndicator />
               </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
        <form onSubmit={handleSubmit} className="p-4 border-t border-slate-200 flex items-center bg-white">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask your AI mentor..."
            className="w-full bg-slate-100 text-slate-800 placeholder-slate-500 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500 border-none"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="ml-3 p-2 rounded-full bg-purple-500 text-white disabled:bg-slate-400 disabled:cursor-not-allowed hover:bg-purple-600 transition-colors"
          >
            <Icons.Send className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default MentorChat;