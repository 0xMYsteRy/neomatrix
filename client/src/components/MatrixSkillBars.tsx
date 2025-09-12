import { useState, useEffect } from 'react';

interface Skill {
  name: string;
  level: number; // 0-100
  category: string;
  compilationCommand?: string;
}

interface MatrixSkillBarsProps {
  mode: 'professional' | 'hacker';
}

const PROFESSIONAL_SKILLS: Skill[] = [
  { name: 'React.js', level: 90, category: 'Frontend', compilationCommand: 'npm run build:react' },
  { name: 'TypeScript', level: 85, category: 'Language', compilationCommand: 'tsc --build' },
  { name: 'Node.js', level: 88, category: 'Backend', compilationCommand: 'npm run build:server' },
  { name: 'Python', level: 82, category: 'Language', compilationCommand: 'python -m build' },
  { name: 'AWS', level: 75, category: 'Cloud', compilationCommand: 'aws cloudformation deploy' },
  { name: 'PostgreSQL', level: 80, category: 'Database', compilationCommand: 'psql --build-schema' },
  { name: 'Docker', level: 78, category: 'DevOps', compilationCommand: 'docker build --progress=plain' },
  { name: 'Git', level: 92, category: 'Version Control', compilationCommand: 'git rebase --interactive' }
];

const HACKER_SKILLS: Skill[] = [
  { name: 'Buffer Overflow', level: 95, category: 'Exploitation', compilationCommand: 'gcc -fno-stack-protector exploit.c' },
  { name: 'Cryptanalysis', level: 88, category: 'Crypto', compilationCommand: 'python crack_cipher.py --quantum' },
  { name: 'Network Scanning', level: 92, category: 'Reconnaissance', compilationCommand: 'nmap -sS -A --script=vuln' },
  { name: 'Social Engineering', level: 85, category: 'Human Hacking', compilationCommand: 'python phishing_gen.py --advanced' },
  { name: 'Reverse Engineering', level: 90, category: 'Analysis', compilationCommand: 'radare2 -A binary.exe' },
  { name: 'Zero-Day Research', level: 87, category: 'Vulnerability', compilationCommand: 'fuzzer --exploit-generation' },
  { name: 'Steganography', level: 83, category: 'Covert Ops', compilationCommand: 'steghide embed --crypto' },
  { name: 'Quantum Hacking', level: 78, category: 'Advanced', compilationCommand: 'qiskit run quantum_break.py' }
];

export default function MatrixSkillBars({ mode }: MatrixSkillBarsProps) {
  const [animatedSkills, setAnimatedSkills] = useState<Map<string, number>>(new Map());
  const [compilingSkill, setCompilingSkill] = useState<string | null>(null);
  const [compilationOutput, setCompilationOutput] = useState<string>('');

  const skills = mode === 'professional' ? PROFESSIONAL_SKILLS : HACKER_SKILLS;

  useEffect(() => {
    const animateSkills = async () => {
      for (let i = 0; i < skills.length; i++) {
        const skill = skills[i];
        setCompilingSkill(skill.name);
        setCompilationOutput(`[*] Compiling ${skill.name}...`);
        
        // Simulate compilation time
        await new Promise(resolve => setTimeout(resolve, 300));
        
        // Animate progress bar
        let currentProgress = 0;
        const increment = skill.level / 20; // 20 steps
        
        const interval = setInterval(() => {
          currentProgress += increment;
          if (currentProgress >= skill.level) {
            currentProgress = skill.level;
            clearInterval(interval);
            setCompilationOutput(`[✓] ${skill.name} compiled successfully - ${skill.level}% mastery`);
          }
          
          setAnimatedSkills(prev => new Map(prev.set(skill.name, currentProgress)));
        }, 50);
        
        // Wait for animation to complete
        await new Promise(resolve => setTimeout(resolve, 1200));
      }
      
      setCompilingSkill(null);
      setCompilationOutput('[✓] All modules compiled successfully');
    };

    // Start animation after a short delay
    const timer = setTimeout(animateSkills, 500);
    return () => clearTimeout(timer);
  }, [skills]);

  const getSkillColor = (level: number) => {
    if (level >= 90) return mode === 'hacker' ? 'text-red-400' : 'text-green-400';
    if (level >= 80) return mode === 'hacker' ? 'text-yellow-400' : 'text-blue-400';
    if (level >= 70) return mode === 'hacker' ? 'text-orange-400' : 'text-indigo-400';
    return 'text-gray-400';
  };

  const getBarColor = (level: number) => {
    if (level >= 90) return mode === 'hacker' ? 'bg-red-500' : 'bg-green-500';
    if (level >= 80) return mode === 'hacker' ? 'bg-yellow-500' : 'bg-blue-500';
    if (level >= 70) return mode === 'hacker' ? 'bg-orange-500' : 'bg-indigo-500';
    return 'bg-gray-500';
  };

  return (
    <div className="space-y-6">
      {/* Compilation Terminal */}
      <div className="bg-black border border-matrix-green rounded p-4 font-mono text-sm">
        <div className="text-matrix-green mb-2">
          {mode === 'hacker' ? 'root@zion:~$' : 'dev@matrix:~$'} ./compile_skills.sh
        </div>
        <div className="text-gray-300 min-h-[24px]">
          {compilationOutput && (
            <div className="animate-pulse">{compilationOutput}</div>
          )}
        </div>
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {skills.map((skill) => {
          const animatedLevel = animatedSkills.get(skill.name) || 0;
          const isCompiling = compilingSkill === skill.name;
          
          return (
            <div key={skill.name} className="space-y-2">
              <div className="flex justify-between items-center">
                <div>
                  <span className={`font-bold ${getSkillColor(skill.level)}`}>
                    {skill.name}
                  </span>
                  <span className="text-xs text-gray-400 ml-2">
                    {skill.category}
                  </span>
                </div>
                <span className="text-matrix-green text-sm font-mono">
                  {Math.round(animatedLevel)}%
                </span>
              </div>
              
              {/* Progress Bar */}
              <div className="w-full bg-gray-800 rounded-full h-2 overflow-hidden">
                <div
                  className={`h-full transition-all duration-300 ${getBarColor(skill.level)} ${
                    isCompiling ? 'animate-pulse shadow-lg' : ''
                  }`}
                  style={{ 
                    width: `${animatedLevel}%`,
                    boxShadow: isCompiling ? `0 0 10px ${mode === 'hacker' ? '#ef4444' : '#10b981'}` : 'none'
                  }}
                >
                  {/* Matrix-style streaming effect */}
                  {isCompiling && (
                    <div className="h-full w-full bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
                  )}
                </div>
              </div>
              
              {/* Compilation Command */}
              {skill.compilationCommand && animatedLevel > 0 && (
                <div className="text-xs text-gray-500 font-mono opacity-60">
                  $ {skill.compilationCommand}
                </div>
              )}
            </div>
          );
        })}
      </div>
      
      {/* Matrix-style completion message */}
      {!compilingSkill && animatedSkills.size === skills.length && (
        <div className="text-center text-matrix-green animate-pulse">
          <div className="text-sm">
            {'>'} Skill compilation matrix loaded successfully
          </div>
          <div className="text-xs opacity-60 mt-1">
            {skills.reduce((acc, skill) => acc + skill.level, 0) / skills.length}% average mastery achieved
          </div>
        </div>
      )}
    </div>
  );
}