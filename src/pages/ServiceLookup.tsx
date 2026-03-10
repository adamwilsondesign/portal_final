import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { outstandingBalances } from '../data';
import { Search, Plus, Check, FileSearch, Loader2, Calendar } from 'lucide-react';
import type { ServiceItem } from '../types';

export default function ServiceLookup() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<ServiceItem[]>([]);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const { addItem, isInCart } = useCart();

  const performSearch = async (q: string) => {
    const trimmed = q.toLowerCase().trim();
    if (!trimmed) {
      setResults([]);
      setSearched(false);
      return;
    }

    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));

    const filtered = outstandingBalances.filter(
      (item) =>
        item.name.toLowerCase().includes(trimmed) ||
        item.description.toLowerCase().includes(trimmed) ||
        item.referenceId?.toLowerCase().includes(trimmed) ||
        item.accountNumber?.toLowerCase().includes(trimmed) ||
        item.category.toLowerCase().includes(trimmed)
    );

    setResults(filtered);
    setSearched(true);
    setLoading(false);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    performSearch(query);
  };

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-4xl">
      <h1 className="text-xl font-bold text-gray-900 mb-1">Service Lookup</h1>
      <p className="text-sm text-gray-500 mb-6">
        Search by name, reference number, account number, or citizen name
      </p>

      <form onSubmit={handleSearch} className="mb-4">
        <div className="flex gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-kingston-accent focus:border-transparent bg-white text-gray-900"
              placeholder="Search by reference #, account #, or name..."
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="bg-kingston-accent text-white px-5 py-2.5 rounded-lg font-medium text-sm hover:bg-kingston-light transition-colors border-none cursor-pointer disabled:opacity-60 flex items-center gap-2"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
            Search
          </button>
        </div>
      </form>

      <div className="flex flex-wrap gap-2 mb-6">
        <span className="text-xs text-gray-400 py-1">Try:</span>
        {['ABC123', '83921', '448291', 'Chen'].map((tag) => (
          <button
            key={tag}
            onClick={() => { setQuery(tag); performSearch(tag); }}
            className="px-2.5 py-1 bg-gray-100 text-gray-600 text-xs rounded-md hover:bg-kingston-sky hover:text-kingston-accent transition-colors border-none cursor-pointer font-mono"
          >
            {tag}
          </button>
        ))}
      </div>

      {loading && (
        <div className="space-y-3 animate-fade-in">
          {[1, 2].map((i) => (
            <div key={i} className="bg-white rounded-xl border border-gray-200 p-5">
              <div className="flex justify-between">
                <div className="space-y-2 flex-1">
                  <div className="skeleton h-3 w-16" />
                  <div className="skeleton h-4 w-48" />
                  <div className="skeleton h-3 w-64" />
                </div>
                <div className="skeleton h-8 w-20 ml-4" />
              </div>
            </div>
          ))}
        </div>
      )}

      {searched && !loading && results.length === 0 && (
        <div className="text-center py-12 animate-fade-in">
          <FileSearch className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500 font-medium">No results found for "{query}"</p>
          <p className="text-sm text-gray-400 mt-1">Check the reference number or try a different search term</p>
        </div>
      )}

      {!loading && results.length > 0 && (
        <div className="space-y-3 animate-fade-in">
          <p className="text-xs text-gray-400 uppercase tracking-wider font-medium">
            {results.length} result{results.length !== 1 ? 's' : ''} found
          </p>
          {results.map((item) => {
            const inCart = isInCart(item.id);
            return (
              <div key={item.id} className="bg-white rounded-xl border border-gray-200 p-5 flex justify-between items-start card-hover">
                <div className="flex-1 mr-4 min-w-0">
                  <span className="inline-block text-[10px] font-medium text-kingston-accent bg-kingston-sky px-2 py-0.5 rounded-full uppercase tracking-wider">
                    {item.category}
                  </span>
                  <h3 className="font-semibold text-gray-900 mt-1.5">{item.name}</h3>
                  <p className="text-sm text-gray-500 mt-0.5">{item.description}</p>
                  <div className="flex gap-4 mt-2 text-xs text-gray-400">
                    {item.referenceId && <span>Ref: <span className="font-mono">{item.referenceId}</span></span>}
                    {item.accountNumber && <span>Acct: <span className="font-mono">{item.accountNumber}</span></span>}
                    {item.dueDate && (
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        Due {new Date(item.dueDate + 'T00:00:00').toLocaleDateString('en-CA', { month: 'short', day: 'numeric' })}
                      </span>
                    )}
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-xl font-bold text-gray-900 mb-2">${item.amount.toFixed(2)}</p>
                  <button
                    onClick={() => addItem(item)}
                    disabled={inCart}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition-all border-none cursor-pointer ${
                      inCart ? 'bg-green-50 text-green-700' : 'bg-kingston-accent text-white hover:bg-kingston-light'
                    }`}
                  >
                    {inCart ? <><Check className="w-4 h-4" /> In Cart</> : <><Plus className="w-4 h-4" /> Add to Cart</>}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
