import React, { useState } from 'react';
import { Mic, Square, Send, Loader2, AlertCircle, RefreshCw } from 'lucide-react';
import { useAudioRecorder } from '../hooks/useAudioRecorder';
import { sendAudioQuery, playAudioResponse } from '../services/api';

interface AudioRecorderProps {
  onResponse: (response: string) => void;
}

export const AudioRecorder: React.FC<AudioRecorderProps> = ({ onResponse }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStatus, setProcessingStatus] = useState<string>('');
  const [apiError, setApiError] = useState<string | null>(null);
  
  const { 
    isRecording, 
    audioBlob, 
    startRecording, 
    stopRecording, 
    error: recordingError, 
    clearRecording 
  } = useAudioRecorder();

  const handleStartRecording = async () => {
    setApiError(null);
    clearRecording();
    await startRecording();
  };

  const handleSubmitAudio = async () => {
    if (!audioBlob) return;

    setIsProcessing(true);
    setApiError(null);
    setProcessingStatus('Processing your audio...');

    try {
      const response = await sendAudioQuery(audioBlob);
      
      setProcessingStatus('Playing response...');
      onResponse(`Transcript: "${response.transcript}"\n\nResponse: ${response.text_response}`);
      
      if (response.audio_base64) {
        playAudioResponse(response.audio_base64);
      }
      
      clearRecording();
    } catch (err) {
      setApiError(err instanceof Error ? err.message : 'Failed to process audio');
    } finally {
      setIsProcessing(false);
      setProcessingStatus('');
    }
  };

  const handleReset = () => {
    clearRecording();
    setApiError(null);
    setProcessingStatus('');
  };

  const getButtonContent = () => {
    if (isProcessing) {
      return (
        <>
          <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
          <span className="text-sm font-medium text-blue-600 mt-2">Processing...</span>
        </>
      );
    }

    if (isRecording) {
      return (
        <>
          <div className="relative">
            <Square className="w-8 h-8 text-red-600" />
            <div className="absolute -inset-4 bg-red-500 rounded-full animate-pulse opacity-20"></div>
          </div>
          <span className="text-sm font-medium text-red-600 mt-2">Recording...</span>
        </>
      );
    }

    if (audioBlob) {
      return (
        <>
          <Send className="w-8 h-8 text-green-600" />
          <span className="text-sm font-medium text-green-600 mt-2">Send Audio</span>
        </>
      );
    }

    return (
      <>
        <Mic className="w-8 h-8 text-blue-600" />
        <span className="text-sm font-medium text-blue-600 mt-2">Start Recording</span>
      </>
    );
  };

  const getButtonAction = () => {
    if (isProcessing) return undefined;
    if (isRecording) return stopRecording;
    if (audioBlob) return handleSubmitAudio;
    return handleStartRecording;
  };

  return (
    <div className="w-full max-w-lg mx-auto flex justify-center">
      <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-10 shadow-2xl border border-rose-100 flex flex-col items-center">
        <div className="flex flex-col items-center space-y-6">
          {/* Main Action Button */}
          <button
            onClick={getButtonAction()}
            disabled={isProcessing}
            className="w-40 h-40 rounded-full bg-gradient-to-br from-rose-100 to-pink-100 border-4 border-rose-200 hover:border-rose-300 transition-all duration-300 flex flex-col items-center justify-center shadow-2xl hover:shadow-3xl disabled:cursor-not-allowed disabled:opacity-50 transform hover:scale-105 active:scale-95"
          >
            {getButtonContent()}
          </button>

          {/* Status Messages */}
          {processingStatus && (
            <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl shadow-sm">
              <p className="text-rose-700 text-sm font-medium">{processingStatus}</p>
            </div>
          )}

          {(recordingError || apiError) && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-2 shadow-sm">
              <AlertCircle className="w-4 h-4 text-red-600 mt-0.5 flex-shrink-0" />
              <p className="text-red-700 text-sm">{recordingError || apiError}</p>
            </div>
          )}

          {/* Reset Button */}
          {(audioBlob || recordingError || apiError) && !isProcessing && (
            <button
              onClick={handleReset}
              className="flex items-center gap-2 text-gray-500 hover:text-gray-700 transition-colors duration-300 mx-auto hover:bg-gray-50 px-4 py-2 rounded-lg"
            >
              <RefreshCw className="w-4 h-4" />
              <span className="text-sm">Start Over</span>
            </button>
          )}

          {/* Instructions */}
          {!audioBlob && !isRecording && !isProcessing && (
            <div className="text-center space-y-2">
              <p className="text-gray-600 text-sm">
                Tap the button to start recording
              </p>
              <p className="text-gray-400 text-xs max-w-xs mx-auto">
                Speak clearly about your pregnancy concerns
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};