import React from 'react';
import { MessageCircle, Volume2 } from 'lucide-react';

interface ResponseDisplayProps {
  response: string;
  onClear: () => void;
}

export const ResponseDisplay: React.FC<ResponseDisplayProps> = ({ response, onClear }) => {
  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-rose-100">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-rose-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg">
            <MessageCircle className="w-5 h-5 text-white" />
          </div>
          
          <div className="flex-1 min-w-0">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              AI Response
              <Volume2 className="w-5 h-5 text-rose-600" />
            </h3>
            
            <div className="prose prose-sm max-w-none">
              <div className="text-gray-700 whitespace-pre-wrap leading-relaxed text-base">
                {response}
              </div>
            </div>
            
            <div className="mt-6 pt-4 border-t border-rose-200">
              <button
                onClick={onClear}
                className="text-rose-600 hover:text-rose-800 text-sm font-semibold transition-colors duration-300 hover:bg-rose-50 px-4 py-2 rounded-lg"
              >
                Ask Another Question
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};