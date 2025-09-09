import React, { useState } from 'react';
import { Send, Loader2 } from 'lucide-react';
import { sendTextQuery } from '../services/api';

interface TextInputProps {
  onResponse: (response: string) => void;
}

export const TextInput: React.FC<TextInputProps> = ({ onResponse }) => {
  const [text, setText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() || isLoading) return;

    setIsLoading(true);
    setError(null);

    try {
      const response = await sendTextQuery(text.trim());
      onResponse(response.text);
      setText('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to get response');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Ask me anything about your pregnancy journey..."
            className="w-full p-6 pr-16 bg-white/90 backdrop-blur-sm border-2 border-rose-200 rounded-2xl focus:border-rose-400 focus:outline-none focus:ring-4 focus:ring-rose-100 resize-none transition-all duration-300 min-h-[140px] text-gray-800 placeholder-gray-400 shadow-lg text-lg"
            rows={5}
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={!text.trim() || isLoading}
            className="absolute bottom-4 right-4 p-3 bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-xl hover:from-rose-600 hover:to-pink-600 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 disabled:transform-none"
          >
            {isLoading ? (
              <Loader2 className="w-6 h-6 animate-spin" />
            ) : (
              <Send className="w-6 h-6" />
            )}
          </button>
        </div>
        
        {error && (
          <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm shadow-sm">
            {error}
          </div>
        )}
      </form>
    </div>
  );
};