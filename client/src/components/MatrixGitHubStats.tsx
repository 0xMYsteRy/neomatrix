import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Activity, GitBranch, Star, Users, Calendar, Code } from 'lucide-react';

interface GitHubStats {
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
  bio: string;
  location: string;
  blog: string;
  login: string;
  name: string;
}

interface Repository {
  name: string;
  language: string;
  stargazers_count: number;
  forks_count: number;
  size: number;
  updated_at: string;
}

interface MatrixGitHubStatsProps {
  username?: string;
}

// Real GitHub username - can be configured via props or environment
const DEFAULT_USERNAME = import.meta.env.VITE_GITHUB_USERNAME || "gitbookfan01";

export default function MatrixGitHubStats({ username = DEFAULT_USERNAME }: MatrixGitHubStatsProps) {
  const [displayedStats, setDisplayedStats] = useState<string[]>([]);
  const [animationComplete, setAnimationComplete] = useState(false);

  // Fetch GitHub user stats
  const { data: stats, isLoading: statsLoading, error: statsError } = useQuery({
    queryKey: ['github-stats', username],
    queryFn: async (): Promise<GitHubStats> => {
      const response = await fetch(`https://api.github.com/users/${username}`);
      if (!response.ok) {
        throw new Error(`GitHub API error: ${response.status}`);
      }
      return response.json();
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 2,
  });

  // Fetch user repositories
  const { data: repos = [], isLoading: reposLoading, error: reposError } = useQuery({
    queryKey: ['github-repos', username],
    queryFn: async (): Promise<Repository[]> => {
      const response = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=100`);
      if (!response.ok) {
        throw new Error(`GitHub repos API error: ${response.status}`);
      }
      return response.json();
    },
    enabled: !!stats,
    staleTime: 5 * 60 * 1000,
    retry: 2,
  });

  // Calculate language statistics from repositories
  const languages = repos.reduce((acc: Record<string, number>, repo) => {
    if (repo.language) {
      acc[repo.language] = (acc[repo.language] || 0) + repo.size;
    }
    return acc;
  }, {});

  // Convert to percentages (guard against division by zero)
  const totalSize = Object.values(languages).reduce((sum, size) => sum + size, 0);
  const languagePercentages = totalSize > 0 
    ? Object.entries(languages)
        .map(([language, size]) => [language, Math.round((size / totalSize) * 100)])
        .sort(([, a], [, b]) => (b as number) - (a as number))
        .slice(0, 5)
        .reduce((acc, [language, percentage]) => ({ ...acc, [language]: percentage }), {})
    : {};

  const loading = statsLoading || reposLoading;
  const error = statsError || reposError;

  // Mock data fallback for rate limiting or errors
  const getMockData = () => ({
    stats: {
      public_repos: 42,
      followers: 1337,
      following: 256,
      created_at: "2019-01-01T00:00:00Z",
      bio: "Welcome to the real world",
      location: "The Matrix",
      blog: "https://neo.matrix",
      login: username,
      name: "Neo Anderson"
    } as GitHubStats,
    repos: [
      { name: "matrix-awakening", language: "JavaScript", stargazers_count: 999, forks_count: 111, size: 2048, updated_at: "2024-12-01T00:00:00Z" },
      { name: "red-pill-protocol", language: "TypeScript", stargazers_count: 666, forks_count: 77, size: 4096, updated_at: "2024-11-15T00:00:00Z" },
      { name: "zion-defense-system", language: "Python", stargazers_count: 1337, forks_count: 200, size: 8192, updated_at: "2024-10-20T00:00:00Z" },
      { name: "agent-detection", language: "Rust", stargazers_count: 512, forks_count: 64, size: 1024, updated_at: "2024-09-30T00:00:00Z" },
      { name: "reality-glitch-scanner", language: "Go", stargazers_count: 256, forks_count: 32, size: 512, updated_at: "2024-08-15T00:00:00Z" },
    ] as Repository[],
    languages: {
      "JavaScript": 35,
      "TypeScript": 25,
      "Python": 20,
      "Rust": 12,
      "Go": 8
    }
  });

  // Use real data if available, fallback to mock data on error
  const displayData = (() => {
    if (error || !stats) {
      return getMockData();
    }
    return {
      stats,
      repos: repos.sort((a, b) => b.stargazers_count - a.stargazers_count).slice(0, 5),
      languages: languagePercentages
    };
  })();

  useEffect(() => {
    if (!loading && !animationComplete) {
      setDisplayedStats([]);
      const animateStats = async () => {
        
        const dataSource = error ? "[FALLBACK MODE]" : "[LIVE DATA]";
        const statsToShow = [
          `$ curl -H "Accept: application/vnd.github.v3+json" https://api.github.com/users/${username}`,
          `> ${dataSource} Connecting to GitHub Matrix...`,
          `> Analyzing profile: ${displayData.stats.name || displayData.stats.login}`,
          `> Found ${displayData.stats.public_repos} repositories`,
          `> Scanning network topology...`,
          `> ${displayData.stats.followers} nodes connected`,
          `> Following ${displayData.stats.following} entities`,
          `> Account genesis: ${new Date(displayData.stats.created_at).getFullYear()}`,
          `> Location signal: ${displayData.stats.location || 'Unknown'}`,
          `> Bio signature: ${displayData.stats.bio || 'No bio available'}`,
          `> Language matrix compiled successfully`,
          `$ echo "GitHub integration complete"`,
        ];
        
        for (let i = 0; i < statsToShow.length; i++) {
          await new Promise(resolve => setTimeout(resolve, 300));
          setDisplayedStats(prev => [...prev, statsToShow[i]]);
        }
        
        setAnimationComplete(true);
      };
      
      animateStats();
    }
  }, [loading, error, displayData.stats, username, animationComplete]);

  const getLanguageColor = (language: string): string => {
    const colors: Record<string, string> = {
      JavaScript: 'text-yellow-400',
      TypeScript: 'text-blue-400',
      Python: 'text-green-400',
      Rust: 'text-orange-400',
      Go: 'text-cyan-400',
      Java: 'text-red-400',
      'C++': 'text-purple-400',
      CSS: 'text-pink-400',
      HTML: 'text-orange-300',
    };
    return colors[language] || 'text-gray-400';
  };

  const getActivityLevel = (stars: number): string => {
    if (stars > 1000) return 'text-red-400'; // High activity
    if (stars > 100) return 'text-yellow-400'; // Medium activity
    return 'text-green-400'; // Normal activity
  };

  // Show error notice but continue with fallback data visualization
  const showErrorNotice = error && (
    <div className="font-mono text-sm space-y-1 mb-4" data-testid="github-stats-error">
      <div className="text-red-400">⚠ GitHub API error: {error instanceof Error ? error.message : String(error)}</div>
      <div className="text-yellow-400">→ Switching to fallback mode...</div>
    </div>
  );

  return (
    <div className="space-y-4" data-testid="github-stats-container">
      {showErrorNotice}
      {/* Terminal Output */}
      <div className="font-mono text-sm space-y-1 h-64 overflow-hidden" data-testid="github-stats-terminal">
        {displayedStats.map((line, index) => (
          <div 
            key={index} 
            className={`${
              line.startsWith('$') ? 'text-cyan-400' : 
              line.startsWith('>') ? 'text-green-400' : 
              'text-gray-300'
            } animate-pulse`}
            data-testid={`terminal-line-${index}`}
          >
            {line}
          </div>
        ))}
        {loading && (
          <div className="text-green-400 animate-pulse" data-testid="loading-indicator">
            <span className="animate-pulse">▋</span> Loading GitHub matrix...
          </div>
        )}
      </div>

      {!loading && displayData.stats && (
        <>
          {/* Stats Overview */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm" data-testid="stats-overview">
            <div className="flex items-center space-x-2" data-testid="stat-repos">
              <GitBranch className="w-4 h-4 text-green-400" />
              <span className="text-gray-300">Repos:</span>
              <span className="text-green-400 font-bold">{displayData.stats.public_repos}</span>
            </div>
            <div className="flex items-center space-x-2" data-testid="stat-followers">
              <Users className="w-4 h-4 text-blue-400" />
              <span className="text-gray-300">Followers:</span>
              <span className="text-blue-400 font-bold">{displayData.stats.followers}</span>
            </div>
            <div className="flex items-center space-x-2" data-testid="stat-following">
              <Activity className="w-4 h-4 text-yellow-400" />
              <span className="text-gray-300">Following:</span>
              <span className="text-yellow-400 font-bold">{displayData.stats.following}</span>
            </div>
            <div className="flex items-center space-x-2" data-testid="stat-since">
              <Calendar className="w-4 h-4 text-purple-400" />
              <span className="text-gray-300">Since:</span>
              <span className="text-purple-400 font-bold">{new Date(displayData.stats.created_at).getFullYear()}</span>
            </div>
          </div>

          {/* Language Matrix */}
          <div className="space-y-2" data-testid="language-matrix">
            <div className="flex items-center space-x-2">
              <Code className="w-4 h-4 text-green-400" />
              <span className="text-green-400 font-bold">Language Matrix:</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {Object.entries(displayData.languages).map(([language, percentage]) => (
                <div key={language} className="flex items-center space-x-2" data-testid={`language-${language.toLowerCase()}`}>
                  <span className={`${getLanguageColor(language)} w-16`}>{language}</span>
                  <div className="flex-1 bg-gray-800 h-2 rounded">
                    <div 
                      className={`h-full ${getLanguageColor(language).replace('text-', 'bg-')} rounded transition-all duration-1000`}
                      style={{ width: `${percentage as number}%` }}
                      data-testid={`language-bar-${language.toLowerCase()}`}
                    />
                  </div>
                  <span className="text-gray-400 text-xs w-8">{percentage as number}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Top Repositories */}
          <div className="space-y-2" data-testid="top-repositories">
            <div className="flex items-center space-x-2">
              <Star className="w-4 h-4 text-yellow-400" />
              <span className="text-yellow-400 font-bold">Top Repositories:</span>
            </div>
            <div className="space-y-1">
              {displayData.repos.slice(0, 5).map((repo, index) => (
                <div key={repo.name} className="flex items-center justify-between text-xs" data-testid={`repo-${index}`}>
                  <div className="flex items-center space-x-2">
                    <span className="text-cyan-400">{repo.name}</span>
                    <span className={`${getLanguageColor(repo.language)}`}>{repo.language}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`${getActivityLevel(repo.stargazers_count)} flex items-center space-x-1`}>
                      <Star className="w-3 h-3" />
                      <span>{repo.stargazers_count}</span>
                    </span>
                    <span className="text-gray-400">
                      {repo.forks_count} forks
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}