import { useState } from 'react';
import axios from 'axios';
import { ArrowDown, Sparkles, Loader2, Copy, Check } from 'lucide-react';

// Types
interface ApiResponse {
  original: string;
  simplified: string[];
}

function App() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  // State to track which item was just copied (by index)
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleSimplify = async () => {
    if (!input.trim()) return;
    
    setLoading(true);
    setError('');
    setResult(null);

    try {
      // Ensure this matches your backend URL
      const response = await axios.post('http://localhost:3000/api/simplify', {
        sentence: input
      });
      setResult(response.data);
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    
    // Reset the icon back to "Copy" after 2 seconds
    setTimeout(() => {
      setCopiedIndex(null);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8 font-urdu">
      <div className="max-w-3xl w-full space-y-8">
        
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-bold text-emerald-400 mb-2">
            Urdu Simplifier
          </h1>
          <p className="text-gray-400">
            Break complex thoughts into simple parts using AI
          </p>
        </div>

        {/* Input Section */}
        <div className="bg-gray-800 shadow-xl rounded-xl p-6 border border-gray-700">
          <label className="block text-sm font-medium text-gray-300 mb-2 text-right">
            :پیچیدہ جملہ یہاں لکھیں (Enter complex sentence)
          </label>
          <textarea
            dir="rtl"
            rows={4}
            className="w-full p-4 bg-gray-900 border border-gray-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none text-lg text-white resize-none placeholder-gray-500"
            placeholder="مثال: اگرچہ بارش ہو رہی تھی لیکن وہ بازار گیا..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          
          <div className="mt-4 flex justify-end">
            <button
              onClick={handleSimplify}
              disabled={loading || !input.trim()}
              className="flex items-center gap-2 bg-emerald-600 text-white px-6 py-2 rounded-lg hover:bg-emerald-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed font-sans font-medium"
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin w-4 h-4" /> Processing...
                </>
              ) : (
                <>
                  Simplify <Sparkles className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
          
          {error && (
            <p className="mt-2 text-red-400 text-sm text-center">{error}</p>
          )}
        </div>

        {/* Results Section */}
        {result && (
          <div className="animate-fade-in space-y-6">
            <div className="flex justify-center text-gray-600">
              <ArrowDown className="w-6 h-6" />
            </div>

            <div className="bg-gray-800 shadow-xl rounded-xl p-6 border-t-4 border-emerald-500">
              <h3 className="text-lg font-bold text-gray-300 mb-4 text-right border-b border-gray-700 pb-2">
                :سادہ حصے (Simplified Parts)
              </h3>
              
              <div className="space-y-3">
                {result.simplified.map((part, index) => (
                  <div 
                    key={index}
                    className="flex items-center gap-4 p-3 bg-gray-900/50 rounded-lg border border-emerald-900/50 group hover:border-emerald-500/50 transition-colors"
                  >
                    {/* Copy Button (Left side) */}
                    <button
                      onClick={() => copyToClipboard(part, index)}
                      className="p-2 text-gray-500 hover:text-emerald-400 hover:bg-emerald-900/30 rounded-md transition-all"
                      title="Copy text"
                    >
                      {copiedIndex === index ? (
                        <Check className="w-5 h-5 text-emerald-400" />
                      ) : (
                        <Copy className="w-5 h-5" />
                      )}
                    </button>

                    {/* Urdu Text (Right side) */}
                    <div 
                      dir="rtl" 
                      className="flex-1 text-xl text-gray-200 text-right"
                    >
                      {part}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default App;