import { useState, useEffect } from 'react';
import { Clock, ChevronDown, ChevronUp } from 'lucide-react';
import { supabase, FarmingQuery } from '../lib/supabase';

interface QueryHistoryProps {
  refreshTrigger?: number;
}

export default function QueryHistory({ refreshTrigger }: QueryHistoryProps) {
  const [queries, setQueries] = useState<FarmingQuery[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    fetchQueries();
  }, [refreshTrigger]);

  const fetchQueries = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('farming_queries')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(20);

      if (error) throw error;

      setQueries(data || []);
    } catch (err) {
      setError('Failed to load history');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8">
        <div className="flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
          <span className="ml-3 text-gray-600">Loading history...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8">
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-6 md:p-8">
      <div className="flex items-center mb-6">
        <Clock className="w-8 h-8 text-green-600 mr-3" />
        <h2 className="text-2xl md:text-3xl font-bold text-green-800">
          Query History
        </h2>
      </div>

      {queries.length === 0 ? (
        <p className="text-gray-500 text-center py-8">
          No queries yet. Ask your first farming question!
        </p>
      ) : (
        <div className="space-y-4">
          {queries.map((query) => (
            <div
              key={query.id}
              className="border border-gray-200 rounded-lg overflow-hidden hover:border-green-300 transition-colors"
            >
              <button
                onClick={() => toggleExpand(query.id)}
                className="w-full px-4 py-4 flex items-center justify-between bg-gray-50 hover:bg-gray-100 transition-colors"
              >
                <div className="flex-1 text-left">
                  <div className="flex flex-wrap gap-2 mb-2">
                    <span className="inline-block px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded">
                      {query.crop}
                    </span>
                    <span className="inline-block px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded">
                      {query.language}
                    </span>
                    <span className="text-xs text-gray-500">
                      {formatDate(query.created_at)}
                    </span>
                  </div>
                  <p className="text-gray-800 font-medium line-clamp-2">
                    {query.question}
                  </p>
                </div>
                {expandedId === query.id ? (
                  <ChevronUp className="w-5 h-5 text-gray-500 ml-4 flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-500 ml-4 flex-shrink-0" />
                )}
              </button>

              {expandedId === query.id && (
                <div className="px-4 py-4 bg-white border-t border-gray-200">
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">
                      Question:
                    </h4>
                    <p className="text-gray-800">{query.question}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">
                      Answer:
                    </h4>
                    <div className="text-gray-800 whitespace-pre-wrap bg-green-50 p-4 rounded-lg">
                      {query.answer}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
