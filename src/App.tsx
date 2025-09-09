import React, { useState } from 'react';
import { Heart, MessageSquare, Mic } from 'lucide-react';
import { TextInput } from './components/TextInput';
import { AudioRecorder } from './components/AudioRecorder';
import { ResponseDisplay } from './components/ResponseDisplay';

type Mode = 'text' | 'audio';

function App() {
  const [mode, setMode] = useState<Mode>('text');
  const [response, setResponse] = useState<string>('');

  const handleResponse = (aiResponse: string) => {
    setResponse(aiResponse);
  };

  const clearResponse = () => {
    setResponse('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-lg border-b border-rose-100">
        <div className="max-w-4xl mx-auto px-6 py-8">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-rose-400 to-pink-500 rounded-2xl shadow-lg mb-4">
              <Heart className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent mb-2">
              Maternal Companion
            </h1>
            <p className="text-gray-600 text-lg">Your trusted AI pregnancy support assistant</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="space-y-12">
          {/* Mode Selector */}
          <div className="flex justify-center">
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-2 shadow-xl border border-rose-100 flex">
              <button
                onClick={() => setMode('text')}
                className={`flex items-center gap-3 px-8 py-4 rounded-xl text-sm font-semibold transition-all duration-300 ${
                  mode === 'text'
                    ? 'bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-lg transform scale-105'
                    : 'text-gray-600 hover:text-gray-800 hover:bg-rose-50'
                }`}
              >
                <MessageSquare className="w-5 h-5" />
                Text
              </button>
              <button
                onClick={() => setMode('audio')}
                className={`flex items-center gap-3 px-8 py-4 rounded-xl text-sm font-semibold transition-all duration-300 ${
                  mode === 'audio'
                    ? 'bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-lg transform scale-105'
                    : 'text-gray-600 hover:text-gray-800 hover:bg-rose-50'
                }`}
              >
                <Mic className="w-5 h-5" />
                Voice
              </button>
            </div>
          </div>

          {/* Input Section */}
          <div className="flex justify-center min-h-[300px] items-center">
            {mode === 'text' ? (
              <TextInput onResponse={handleResponse} />
            ) : (
              <AudioRecorder onResponse={handleResponse} />
            )}
          </div>

          {/* Response Section */}
          {response && (
            <div className="animate-in slide-in-from-bottom-8 duration-700">
              <ResponseDisplay response={response} onClear={clearResponse} />
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white/60 backdrop-blur-sm border-t border-rose-100 py-8 mt-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-gray-500 text-sm">
            Always consult with your healthcare provider for medical advice. 
            This AI assistant provides general information only.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;