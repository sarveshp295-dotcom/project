import { useState } from 'react';
import FarmingAdvisor from './components/FarmingAdvisor';
import QueryHistory from './components/QueryHistory';

function App() {
  const [activeTab, setActiveTab] = useState<'advisor' | 'history'>('advisor');
  const [historyRefresh, setHistoryRefresh] = useState(0);

  const handleQuerySubmit = () => {
    setHistoryRefresh((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6 flex justify-center">
          <div className="inline-flex bg-white rounded-lg shadow-md p-1">
            <button
              onClick={() => setActiveTab('advisor')}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                activeTab === 'advisor'
                  ? 'bg-green-600 text-white'
                  : 'text-gray-600 hover:text-green-600'
              }`}
            >
              Ask Question
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                activeTab === 'history'
                  ? 'bg-green-600 text-white'
                  : 'text-gray-600 hover:text-green-600'
              }`}
            >
              History
            </button>
          </div>
        </div>

        {activeTab === 'advisor' ? (
          <FarmingAdvisor onQuerySubmit={handleQuerySubmit} />
        ) : (
          <QueryHistory refreshTrigger={historyRefresh} />
        )}

        <footer className="mt-12 text-center text-gray-600 text-sm">
          <p>AI Farming Advisor - Helping farmers with expert agricultural advice</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
