import React, { useState, useEffect } from "react";

export default function GitHubSearch() {
  const [search, setSearch] = useState("");
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(false);

  // Detail View State
  const [selectedUser, setSelectedUser] = useState<string | null>(null);
  const [userDetails, setUserDetails] = useState<any | null>(null);
  const [loadingDetails, setLoadingDetails] = useState(false);

  const handleSearch = async () => {
    if (!search.trim()) return;
    setLoading(true);
    setErr(false);
    setSelectedUser(null);
    setUserDetails(null);
    try {
      const response = await fetch(`https://api.github.com/search/users?q=${search}`);
      const result = await response.json();
      setData(result.items || []);
    } catch (err) {
      setErr(true);
    } finally {
      setLoading(false);
    }
  };

  const handleUserSelect = async (username: string) => {
    setSelectedUser(username);
    setLoadingDetails(true);
    setErr(false);
    try {
      const response = await fetch(`https://api.github.com/users/${username}`);
      const result = await response.json();
      setUserDetails(result);
    } catch (err) {
      setErr(true);
    } finally {
      setLoadingDetails(false);
    }
  };

  useEffect(() => {
    // Only search on initial render if search state is pre-filled
    if (search) {
      handleSearch();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className='p-8 max-w-4xl mx-auto'>
      <div className="mb-8">
        <h1 className='text-3xl font-extrabold text-white/90 tracking-tight'>GitHub Search</h1>
        <p className='text-white/40 mt-2 text-sm'>Discover developers and explore their open source contributions.</p>
      </div>

      {!selectedUser ? (
        <>
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <input 
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              placeholder="Search for GitHub users..."
              className="flex-1 px-4 py-3 bg-[#0c111b] text-white/90 placeholder-white/30 border border-white/[0.06] rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500/50 transition-all text-sm"
            />
            <button 
              onClick={handleSearch}
              disabled={loading}
              className="px-8 py-3 bg-indigo-500/15 text-indigo-300 font-medium border border-indigo-500/10 rounded-xl hover:bg-indigo-500/25 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:ring-offset-2 focus:ring-offset-[#111827] disabled:opacity-50 transition-all cursor-pointer text-sm"
            >
              {loading ? "Searching..." : "Search"}
            </button>
          </div>

          {err && (
            <div className="p-4 mb-6 bg-red-500/10 text-red-400 rounded-xl border border-red-500/20 text-sm">
              An error occurred while fetching data. Please try again.
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.map((item) => (
              <div 
                key={item.id} 
                onClick={() => handleUserSelect(item.login)}
                className="flex items-center gap-4 p-5 bg-white/[0.02] border border-white/[0.06] rounded-2xl hover:bg-white/[0.04] hover:border-indigo-500/30 transition-all cursor-pointer"
              >
                <img 
                  src={item.avatar_url} 
                  alt={item.login} 
                  className="w-14 h-14 rounded-full border border-white/[0.1] object-cover" 
                />
                <div className="flex-1 overflow-hidden">
                  <h2 className="text-base font-semibold text-white/90 truncate">
                    {item.login}
                  </h2>
                  <span className="text-xs text-indigo-400/80 hover:text-indigo-300 truncate block mt-1 font-medium transition-colors">
                    View Stats &rarr;
                  </span>
                </div>
              </div>
            ))}
          </div>
          
          {data.length === 0 && !loading && !err && search && (
            <div className="text-center py-12 text-white/40 bg-white/[0.02] rounded-2xl border border-white/[0.04] mt-6 text-sm">
              No users found. Try a different search term.
            </div>
          )}
        </>
      ) : (
        <div className="bg-white/[0.02] border border-white/[0.06] rounded-3xl p-8 backdrop-blur-sm">
          <button 
            onClick={() => setSelectedUser(null)}
            className="mb-8 text-sm font-medium text-white/40 hover:text-white/80 flex items-center gap-2 transition-colors cursor-pointer"
          >
            &larr; Back to search results
          </button>
          
          {loadingDetails ? (
            <div className="text-center py-12 text-white/40 text-sm">
              Loading user details...
            </div>
          ) : userDetails ? (
            <div className="flex flex-col md:flex-row gap-10 items-start">
              <img 
                src={userDetails.avatar_url} 
                alt={userDetails.login} 
                className="w-32 h-32 md:w-48 md:h-48 rounded-full border-4 border-[#0c111b] shadow-xl object-cover"
              />
              <div className="flex-1 w-full">
                <h2 className="text-3xl font-extrabold text-white/90 tracking-tight">{userDetails.name || userDetails.login}</h2>
                <a 
                  href={userDetails.html_url} 
                  target="_blank" 
                  rel="noreferrer"
                  className="text-indigo-400 hover:text-indigo-300 hover:underline text-base inline-block mt-1.5 mb-5 transition-colors"
                >
                  @{userDetails.login}
                </a>
                
                {userDetails.bio && (
                  <p className="text-white/60 text-base mb-8 leading-relaxed">
                    {userDetails.bio}
                  </p>
                )}
                
                <div className="grid grid-cols-3 gap-4 mb-8">
                  <div className="bg-[#0c111b]/50 p-5 rounded-2xl border border-white/[0.04] text-center">
                    <div className="text-2xl font-bold text-white/90">{userDetails.public_repos}</div>
                    <div className="text-xs font-semibold text-white/40 uppercase tracking-wider mt-1.5">Repos</div>
                  </div>
                  <div className="bg-[#0c111b]/50 p-5 rounded-2xl border border-white/[0.04] text-center">
                    <div className="text-2xl font-bold text-white/90">{userDetails.followers}</div>
                    <div className="text-xs font-semibold text-white/40 uppercase tracking-wider mt-1.5">Followers</div>
                  </div>
                  <div className="bg-[#0c111b]/50 p-5 rounded-2xl border border-white/[0.04] text-center">
                    <div className="text-2xl font-bold text-white/90">{userDetails.following}</div>
                    <div className="text-xs font-semibold text-white/40 uppercase tracking-wider mt-1.5">Following</div>
                  </div>
                </div>

                <a 
                  href={userDetails.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center px-6 py-3 bg-white/[0.05] border border-white/[0.1] text-white/90 font-medium rounded-xl hover:bg-white/[0.08] transition-all text-sm"
                >
                  View Profile on GitHub
                  <svg className="w-4 h-4 ml-2 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                </a>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 text-white/40 text-sm">
              Could not load user details.
            </div>
          )}
        </div>
      )}
    </div>
  )
}