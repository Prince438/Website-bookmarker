import { useState, useEffect } from 'react';
import { ExternalLink, Trash2, Link as LinkIcon, Plus } from 'lucide-react';

function App() {
  const [links, setLinks] = useState(() => {
    const savedLinks = localStorage.getItem('vibe_links');
    return savedLinks ? JSON.parse(savedLinks) : [];
  });
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');

  useEffect(() => {
    localStorage.setItem('vibe_links', JSON.stringify(links));
  }, [links]);

  const handleAddLink = (e) => {
    e.preventDefault();
    if (!title.trim() || !url.trim()) return;

    let finalUrl = url;
    if (!/^https?:\/\//i.test(finalUrl)) {
      finalUrl = 'https://' + finalUrl;
    }

    const newLink = {
      id: Date.now(),
      title: title.trim(),
      url: finalUrl
    };

    setLinks([...links, newLink]);
    setTitle('');
    setUrl('');
  };

  const deleteLink = (id) => {
    setLinks(links.filter(link => link.id !== id));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-4 font-sans select-none selection:bg-indigo-500/30">
      <div className="max-w-xl mx-auto space-y-8 mt-10">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-500/20 text-indigo-400 rounded-xl flex items-center justify-center border border-indigo-500/30 shadow-lg shadow-indigo-500/10">
              <LinkIcon size={20} className="stroke-[2.5]" />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-br from-white to-slate-400 bg-clip-text text-transparent tracking-tight">
              VibeLink 102
            </h1>
          </div>
          <div className="bg-slate-800/50 border border-slate-700/50 px-3 py-1.5 rounded-full text-xs font-medium text-slate-400 shadow-inner">
            {links.length} {links.length === 1 ? 'Link' : 'Links'} Saved
          </div>
        </div>

        {/* Add Card */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-xl shadow-black/50">
          <form onSubmit={handleAddLink} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider pl-1">Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="React Docs"
                  className="w-full bg-slate-950/50 border border-slate-700/50 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/20 transition-all placeholder:text-slate-600"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider pl-1">URL</label>
                <input
                  type="text"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://react.dev"
                  className="w-full bg-slate-950/50 border border-slate-700/50 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/20 transition-all placeholder:text-slate-600"
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={!title.trim() || !url.trim()}
              className="w-full bg-indigo-500 hover:bg-indigo-400 disabled:bg-slate-800 disabled:text-slate-500 text-white font-medium py-2.5 rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20 disabled:shadow-none active:scale-[0.98]"
            >
              <Plus size={18} />
              Add Bookmark
            </button>
          </form>
        </div>

        {/* List Section */}
        <div className="space-y-3">
          {links.length === 0 ? (
            <div className="text-center py-16 px-4 bg-slate-900 border border-slate-800/60 rounded-2xl border-dashed">
              <div className="w-16 h-16 bg-slate-800/50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-600">
                <LinkIcon size={24} />
              </div>
              <h3 className="text-slate-300 font-medium mb-1">No links saved yet</h3>
              <p className="text-sm text-slate-500">Add your first bookmark using the form above.</p>
            </div>
          ) : (
            links.map((link) => (
              <div
                key={link.id}
                className="group relative bg-slate-900 border border-slate-800 hover:border-slate-700/80 p-4 rounded-xl flex items-center justify-between transition-all hover:shadow-lg hover:shadow-black/20"
              >
                <div className="flex flex-col gap-1 min-w-0 pr-4">
                  <h3 className="text-slate-200 font-medium truncate">{link.title}</h3>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1.5 transition-colors truncate max-w-fit"
                  >
                    {link.url.replace(/^https?:\/\//, '')}
                    <ExternalLink size={12} />
                  </a>
                </div>
                
                <button
                  onClick={() => deleteLink(link.id)}
                  className="opacity-0 group-hover:opacity-100 flex-shrink-0 p-2 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all"
                  title="Delete Link"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
