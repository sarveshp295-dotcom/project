import { useState } from 'react';
import { Mic, Copy, Check, Loader2, Sprout } from 'lucide-react';

const LANGUAGES = ['Hindi', 'Marathi', 'Kannada', 'English'];
const CROPS = ['Wheat', 'Rice', 'Cotton', 'Sugarcane', 'Vegetables'];

interface FarmingAdvisorProps {
  onQuerySubmit?: () => void;
}

export default function FarmingAdvisor({ onQuerySubmit }: FarmingAdvisorProps) {
  const [crop, setCrop] = useState('');
  const [language, setLanguage] = useState('');
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [copied, setCopied] = useState(false);

  const startVoiceInput = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Voice input is not supported in your browser');
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();

    recognition.lang = language === 'Hindi' ? 'hi-IN' :
                       language === 'Marathi' ? 'mr-IN' :
                       language === 'Kannada' ? 'kn-IN' : 'en-IN';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setQuestion(transcript);
      setIsListening(false);
    };

    recognition.onerror = () => {
      setIsListening(false);
      alert('Voice input failed. Please try again.');
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!crop || !language || !question.trim()) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true);
    setError('');
    setAnswer('');

    try {
      const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
      const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

      const response = await fetch(
        `${supabaseUrl}/functions/v1/get-farming-advice`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${supabaseAnonKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ crop, language, question }),
        }
      );

      if (!response.ok) {
        throw new Error('Failed to get advice');
      }

      const data = await response.json();
      setAnswer(data.answer);
      if (onQuerySubmit) onQuerySubmit();
    } catch (err) {
      setError('Failed to get advice. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAskAnother = () => {
    setQuestion('');
    setAnswer('');
    setError('');
    setCopied(false);
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(answer);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-6 md:p-8">
        <div className="flex items-center justify-center mb-6">
          <Sprout className="w-10 h-10 text-green-600 mr-3" />
          <h1 className="text-3xl md:text-4xl font-bold text-green-800">
            AI Farming Advisor
          </h1>
        </div>

        <p className="text-gray-600 text-center mb-8">
          Get expert agricultural advice in your language
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Language
              </label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                required
              >
                <option value="">Choose language...</option>
                {LANGUAGES.map((lang) => (
                  <option key={lang} value={lang}>
                    {lang}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Crop
              </label>
              <select
                value={crop}
                onChange={(e) => setCrop(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                required
              >
                <option value="">Choose crop...</option>
                {CROPS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Your Question
            </label>
            <div className="relative">
              <textarea
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Describe your farming problem or question..."
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
                required
              />
              <button
                type="button"
                onClick={startVoiceInput}
                disabled={!language || isListening}
                className={`absolute bottom-3 right-3 p-2 rounded-full ${
                  isListening
                    ? 'bg-red-500 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                } disabled:opacity-50 disabled:cursor-not-allowed transition-colors`}
                title="Voice input"
              >
                <Mic className={`w-5 h-5 ${isListening ? 'animate-pulse' : ''}`} />
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Select language first to use voice input
            </p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading || !crop || !language || !question.trim()}
            className="w-full bg-green-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Getting Advice...
              </>
            ) : (
              'Get Advice'
            )}
          </button>
        </form>

        {answer && (
          <div className="mt-8 bg-green-50 border border-green-200 rounded-lg p-6">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-semibold text-green-800">
                Agricultural Advice
              </h3>
              <button
                onClick={copyToClipboard}
                className="flex items-center gap-2 px-3 py-1 bg-white border border-green-300 rounded-md hover:bg-green-50 transition-colors"
                title="Copy to clipboard"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-green-600" />
                    <span className="text-sm text-green-600">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-green-600" />
                    <span className="text-sm text-green-600">Copy</span>
                  </>
                )}
              </button>
            </div>
            <div className="text-gray-800 whitespace-pre-wrap leading-relaxed">
              {answer}
            </div>
            <button
              onClick={handleAskAnother}
              className="mt-6 w-full bg-white border-2 border-green-600 text-green-600 py-2 px-6 rounded-lg font-medium hover:bg-green-50 transition-colors"
            >
              Ask Another Question
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
