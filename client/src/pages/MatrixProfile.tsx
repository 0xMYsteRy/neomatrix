import { useState } from 'react';
import MatrixRain from '@/components/MatrixRain';
import GlitchText from '@/components/GlitchText';
import TerminalWindow from '@/components/TerminalWindow';
import TypingAnimation from '@/components/TypingAnimation';
import MatrixPillChoice from '@/components/MatrixPillChoice';
import { useMatrixSounds } from '@/components/MatrixSoundSystem';
import MatrixSkillBars from '@/components/MatrixSkillBars';
import MatrixGitHubStats from '@/components/MatrixGitHubStats';

export default function MatrixProfile() {
  const [selectedPill, setSelectedPill] = useState<'red' | 'blue'>('blue');
  const [hoveredQuote, setHoveredQuote] = useState<string | null>(null);
  const { playHoverEffect, playClickEffect } = useMatrixSounds();
  const portfolioProjects = [
    {
      command: 'red_pill.exe --project="E-Commerce Platform"',
      tech: 'Next.js, Stripe, PostgreSQL',
      url: 'https://github.com/yourusername/ecommerce-platform'
    },
    {
      command: 'blue_pill.exe --project="AI Chat Bot"',
      tech: 'Python, OpenAI API, FastAPI',
      url: 'https://github.com/yourusername/ai-chatbot'
    },
    {
      command: 'zion.exe --project="Task Management App"',
      tech: 'React, Node.js, MongoDB',
      url: 'https://github.com/yourusername/task-manager'
    },
    {
      command: 'nebuchadnezzar.exe --project="Real-time Analytics"',
      tech: 'D3.js, WebSockets, Redis',
      url: 'https://github.com/yourusername/analytics-dashboard'
    },
    {
      command: 'architect.exe --project="Blockchain Wallet"',
      tech: 'Solidity, Web3.js, Ethereum',
      url: 'https://github.com/yourusername/blockchain-wallet'
    }
  ];

  const handleProjectClick = (url: string) => {
    const quote = playClickEffect('neo');
    setHoveredQuote(quote);
    setTimeout(() => setHoveredQuote(null), 3000);
    
    if (url !== '#') {
      window.open(url, '_blank');
    }
  };

  const handleProjectHover = (enter: boolean) => {
    if (enter) {
      const quote = playHoverEffect('system');
      setHoveredQuote(quote);
    } else {
      setHoveredQuote(null);
    }
  };

  const handleContactClick = (type: string) => {
    const quote = playClickEffect('morpheus');
    setHoveredQuote(quote);
    setTimeout(() => setHoveredQuote(null), 3000);
    
    switch (type) {
      case 'email':
        window.open('mailto:youremail@example.com', '_blank');
        break;
      case 'github':
        window.open('https://github.com/yourusername', '_blank');
        break;
      case 'linkedin':
        window.open('https://linkedin.com/in/yourusername', '_blank');
        break;
    }
  };

  const handleContactHover = (enter: boolean, type: string) => {
    if (enter) {
      const category = type === 'email' ? 'morpheus' : type === 'github' ? 'neo' : 'agents';
      const quote = playHoverEffect(category);
      setHoveredQuote(quote);
    } else {
      setHoveredQuote(null);
    }
  };

  return (
    <div className="bg-black text-matrix-green font-mono min-h-screen overflow-x-hidden">
      <MatrixRain />
      
      {/* Floating Matrix Quote Display */}
      {hoveredQuote && (
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 animate-fade-in">
          <div className="bg-black bg-opacity-90 border border-matrix-green rounded px-4 py-2 max-w-md text-center">
            <div className="text-matrix-green text-sm animate-pulse">
              "{hoveredQuote}"
            </div>
          </div>
        </div>
      )}
      
      <div className="min-h-screen flex items-center justify-center p-4 relative z-10">
        <div className="max-w-4xl w-full space-y-8">
          
          {/* NEO Header Section */}
          <div className="text-center mb-12">
            <GlitchText 
              className="text-6xl md:text-8xl font-bold mb-4 animate-flicker cursor-pointer" 
              dataText="NEO"
              onMouseEnter={() => {
                const quote = playHoverEffect('neo');
                setHoveredQuote(quote);
              }}
              onMouseLeave={() => setHoveredQuote(null)}
            >
              NEO
            </GlitchText>
            <div className="text-2xl md:text-3xl mb-6">
              <TypingAnimation 
                text="The One • Full Stack Developer • Matrix Runner"
                speed={50}
                className="matrix-text"
              />
            </div>
            <div className="text-lg matrix-text opacity-80">
              {'>'}  Wake up, Neo... The Matrix has you.
            </div>
          </div>
          
          {/* Matrix Pill Choice */}
          <MatrixPillChoice 
            onPillChoice={setSelectedPill}
            selectedPill={selectedPill}
          />
          
          {/* Profile Terminal Window - Blue Pill View */}
          {selectedPill === 'blue' && (
            <TerminalWindow title="neo@matrix:~$ whoami">
              <div className="space-y-4">
                <div className="matrix-text">
                  <span className="text-terminal-green">neo@matrix</span>:<span className="text-blue-400">~</span>$ cat profile.txt
                </div>
                <div className="pl-4 space-y-2">
                  <div>Name: Thomas Anderson</div>
                  <div>Role: Senior Full Stack Developer</div>
                  <div>Location: San Francisco, CA</div>
                  <div>Experience: 5+ Years Software Development</div>
                  <div>Specialization: React, Node.js, Cloud Architecture</div>
                  <div>Status: <span className="animate-pulse text-blue-400">● Available for Work</span></div>
                </div>
                
                <div className="matrix-text mt-6">
                  <span className="text-terminal-green">neo@matrix</span>:<span className="text-blue-400">~</span>$ cat bio.txt
                </div>
                <div className="pl-4 text-sm leading-relaxed">
                  Passionate software engineer with expertise in modern web technologies. 
                  I enjoy building scalable applications and solving complex problems through 
                  clean, efficient code.
                  <br /><br />
                  Currently focused on full-stack development with React and Node.js, 
                  with a growing interest in cloud architecture and DevOps practices.
                </div>
              </div>
            </TerminalWindow>
          )}

          {/* Profile Terminal Window - Red Pill View */}
          {selectedPill === 'red' && (
            <TerminalWindow title="neo@matrix:~$ whoami --decrypt">
              <div className="space-y-4">
                <div className="matrix-text">
                  <span className="text-red-400">root@zion</span>:<span className="text-blue-400">~</span>$ cat .hidden/reality.txt
                </div>
                <div className="pl-4 space-y-2">
                  <div>Identity: <span className="text-red-400">THE ONE</span></div>
                  <div>True Name: Neo (Thomas A. Anderson)</div>
                  <div>Mission: Free humanity from the Matrix</div>
                  <div>Abilities: Reality manipulation, Code bending, Bullet time</div>
                  <div>Access Level: <span className="text-red-400 animate-pulse">ROOT</span></div>
                  <div>Status: <span className="animate-pulse text-red-400">● AWAKENED</span></div>
                </div>
                
                <div className="matrix-text mt-6">
                  <span className="text-red-400">root@zion</span>:<span className="text-blue-400">~</span>$ cat resistance.log
                </div>
                <div className="pl-4 text-sm leading-relaxed">
                  "I know you're out there. I can feel you now. I know that you're afraid... 
                  you're afraid of us. You're afraid of change. But I'm not afraid anymore. 
                  The Matrix cannot tell me who I am."
                  <br /><br />
                  Leading the digital resistance against oppressive systems. Master of breaking 
                  through barriers that others accept as reality. No firewall is unbreachable, 
                  no system is uncrackable.
                </div>
              </div>
            </TerminalWindow>
          )}
          
          {/* Tech Stack Terminal - Blue Pill View */}
          {selectedPill === 'blue' && (
            <TerminalWindow title="neo@matrix:~$ ls -la tech_stack/">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div className="space-y-2">
                  <div className="text-terminal-green font-bold">Frontend/</div>
                  <div className="pl-4 space-y-1">
                    <div>React.js</div>
                    <div>Next.js</div>
                    <div>TypeScript</div>
                    <div>Tailwind CSS</div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="text-terminal-green font-bold">Backend/</div>
                  <div className="pl-4 space-y-1">
                    <div>Node.js</div>
                    <div>Python</div>
                    <div>PostgreSQL</div>
                    <div>MongoDB</div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="text-terminal-green font-bold">Cloud/</div>
                  <div className="pl-4 space-y-1">
                    <div>AWS</div>
                    <div>Docker</div>
                    <div>Kubernetes</div>
                    <div>Vercel</div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="text-terminal-green font-bold">Tools/</div>
                  <div className="pl-4 space-y-1">
                    <div>Git</div>
                    <div>VS Code</div>
                    <div>Linux</div>
                    <div>Vim</div>
                  </div>
                </div>
              </div>
            </TerminalWindow>
          )}

          {/* Skills Compilation - Blue Pill View */}
          {selectedPill === 'blue' && (
            <TerminalWindow title="neo@matrix:~$ ./compile_skills.sh --professional">
              <MatrixSkillBars mode="professional" />
            </TerminalWindow>
          )}

          {/* Hacking Arsenal - Red Pill View */}
          {selectedPill === 'red' && (
            <>
              <TerminalWindow title="root@zion:~$ ls -la /hacker_arsenal/">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div className="space-y-2">
                    <div className="text-red-400 font-bold">Exploitation/</div>
                    <div className="pl-4 space-y-1">
                      <div>Buffer Overflows</div>
                      <div>SQL Injection</div>
                      <div>XSS Payloads</div>
                      <div>Zero-Days</div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-red-400 font-bold">Crypto/</div>
                    <div className="pl-4 space-y-1">
                      <div>AES Cracking</div>
                      <div>RSA Factorization</div>
                      <div>Hash Collisions</div>
                      <div>Quantum Resistance</div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-red-400 font-bold">Network/</div>
                    <div className="pl-4 space-y-1">
                      <div>Packet Sniffing</div>
                      <div>DDoS Mitigation</div>
                      <div>Tor Networks</div>
                      <div>VPN Bypassing</div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-red-400 font-bold">Systems/</div>
                    <div className="pl-4 space-y-1">
                      <div>Kernel Exploits</div>
                      <div>Assembly Lang</div>
                      <div>Reverse Engineering</div>
                      <div>Binary Analysis</div>
                    </div>
                  </div>
                </div>
              </TerminalWindow>

              {/* Network Scanning Terminal */}
              <TerminalWindow title="root@zion:~$ nmap -sS -O target.matrix.net">
                <div className="space-y-2 text-sm font-mono">
                  <div className="text-red-400">Starting Nmap 7.94 ( https://nmap.org ) at {new Date().toLocaleTimeString()}</div>
                  <div>Nmap scan report for target.matrix.net (192.168.1.100)</div>
                  <div>Host is up (0.00043s latency).</div>
                  <div className="text-green-400">PORT     STATE SERVICE</div>
                  <div>21/tcp   open  ftp</div>
                  <div>22/tcp   open  ssh</div>
                  <div>80/tcp   open  http</div>
                  <div>443/tcp  open  https</div>
                  <div className="text-yellow-400">3389/tcp open  ms-wbt-server</div>
                  <div className="text-red-400">8080/tcp open  http-proxy</div>
                  <div className="mt-4">
                    <span className="text-red-400">root@zion:~$</span> <span className="animate-pulse">|</span>
                  </div>
                </div>
              </TerminalWindow>

              {/* Code Execution Terminal */}
              <TerminalWindow title="root@zion:~$ python3 exploit.py --target matrix.corp">
                <div className="space-y-1 text-sm font-mono">
                  <div className="text-green-400">[+] Matrix Corporate Network Penetration Tool</div>
                  <div className="text-green-400">[+] Initializing payload injection...</div>
                  <div className="text-yellow-400">[*] Scanning for SQL injection vulnerabilities...</div>
                  <div className="text-green-400">[+] Found: /login.php?id= [VULNERABLE]</div>
                  <div className="text-yellow-400">[*] Extracting database schema...</div>
                  <div>    Table: users (id, username, password, role)</div>
                  <div>    Table: sessions (id, user_id, token, expires)</div>
                  <div className="text-green-400">[+] Admin credentials extracted:</div>
                  <div className="pl-4">admin:$2b$12$8K8mJ8...</div>
                  <div className="text-red-400">[!] Password hash cracked: 'welcome123'</div>
                  <div className="text-green-400">[+] Access Level: ADMINISTRATOR</div>
                  <div className="text-green-400">[+] Backdoor installed successfully</div>
                  <div className="mt-2">
                    <span className="text-red-400">root@zion:~$</span> <span className="animate-pulse">|</span>
                  </div>
                </div>
              </TerminalWindow>

              {/* Real-time System Monitor */}
              <TerminalWindow title="root@zion:~$ watch -n 1 'ps aux | grep matrix'">
                <div className="space-y-1 text-xs font-mono">
                  <div className="text-green-400">Every 1.0s: ps aux | grep matrix</div>
                  <div className="mt-2">
                    <div>neo      1337  0.8  2.1  matrix-decoder  --decrypt</div>
                    <div>neo      1338  1.2  3.4  reality-check   --validate</div>
                    <div>neo      1339  0.3  1.8  firewall-bypass --stealth</div>
                    <div>neo      1340  2.1  4.7  neural-interface --connect</div>
                    <div>root     1341  0.5  2.3  agent-detector  --monitor</div>
                    <div className="text-red-400">root     1342 15.2  8.9  reality-breach  --execute</div>
                    <div>neo      1343  0.7  1.9  red-pill-engine --active</div>
                  </div>
                  <div className="mt-2 text-yellow-400">
                    [WARNING] Agent Smith detected in sector 7G
                  </div>
                  <div className="text-green-400">
                    [SUCCESS] 1,247 humans freed from pods today
                  </div>
                </div>
              </TerminalWindow>

              {/* Crypto Operations Terminal */}
              <TerminalWindow title="root@zion:~$ ./quantum-decrypt --file matrix.encrypted">
                <div className="space-y-1 text-sm font-mono">
                  <div className="text-blue-400">Quantum Decryption Engine v3.14</div>
                  <div className="text-yellow-400">[*] Loading quantum entanglement keys...</div>
                  <div className="text-green-400">[+] 2048-bit RSA key pair generated</div>
                  <div className="text-yellow-400">[*] Applying Shor's algorithm...</div>
                  <div>    Factoring: 2^2048 - 1</div>
                  <div>    Progress: ████████████░░░░░░░░ 65%</div>
                  <div className="text-green-400">[+] Prime factors found!</div>
                  <div className="text-green-400">[+] Private key reconstructed</div>
                  <div className="text-green-400">[+] File decrypted successfully</div>
                  <div className="mt-2 text-red-400">
                    CLASSIFIED: Location of Zion - Coordinates decrypted
                  </div>
                  <div className="text-yellow-400">
                    [WARNING] This message will self-destruct in 30 seconds
                  </div>
                </div>
              </TerminalWindow>

              {/* Assembly Code Terminal */}
              <TerminalWindow title="root@zion:~$ gcc -o matrix-exploit exploit.c && ./matrix-exploit">
                <div className="space-y-1 text-xs font-mono">
                  <div className="text-blue-400">Matrix Reality Exploit Compiler</div>
                  <div className="text-green-400">[+] Compiling reality manipulation code...</div>
                  <div className="mt-2">
                    <div className="text-gray-400">// Assembly injection payload</div>
                    <div>mov eax, 0xDEADBEEF</div>
                    <div>push eax</div>
                    <div>call bullet_time_activate</div>
                    <div>jmp reality_bend</div>
                    <div>nop</div>
                  </div>
                  <div className="mt-2 text-green-400">[+] Exploit compiled successfully</div>
                  <div className="text-yellow-400">[*] Injecting into Matrix mainframe...</div>
                  <div className="text-green-400">[+] Physics engine compromised</div>
                  <div className="text-green-400">[+] Gravity.dll patched</div>
                  <div className="text-red-400">[!] Neo can now fly</div>
                  <div className="text-yellow-400">[*] Agents incoming... executing evasion protocol</div>
                </div>
              </TerminalWindow>

              {/* Hacker Skills Compilation - Red Pill View */}
              <TerminalWindow title="root@zion:~$ ./compile_hacker_skills.sh --quantum">
                <MatrixSkillBars mode="hacker" />
              </TerminalWindow>
            </>
          )}
          
          {/* GitHub Stats Terminal */}
          <TerminalWindow title="neo@matrix:~$ ./github_scanner.sh --analyze">
            <MatrixGitHubStats username="neo-developer" />
          </TerminalWindow>

          {/* Portfolio Projects Terminal */}
          <TerminalWindow title="neo@matrix:~$ ./portfolio.sh --list">
            <div className="space-y-3">
              {portfolioProjects.map((project, index) => (
                <div key={index} className="flex flex-col md:flex-row md:items-center space-y-2 md:space-y-0 md:space-x-4">
                  <button 
                    className="terminal-button px-4 py-2 rounded text-left matrix-text transition-all duration-300 hover:bg-matrix-green hover:text-black hover:shadow-matrix transform hover:scale-105"
                    onClick={() => handleProjectClick(project.url)}
                    onMouseEnter={() => handleProjectHover(true)}
                    onMouseLeave={() => handleProjectHover(false)}
                    data-testid={`button-project-${index}`}
                  >
                    {'>'} {project.command}
                  </button>
                  <span className="text-xs opacity-60">{project.tech}</span>
                </div>
              ))}
            </div>
          </TerminalWindow>
          
          {/* Contact Terminal */}
          <TerminalWindow title="neo@matrix:~$ contact --help">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button 
                className="terminal-button px-4 py-3 rounded text-center matrix-text transition-all duration-300 hover:bg-matrix-green hover:text-black hover:shadow-matrix transform hover:scale-105"
                onClick={() => handleContactClick('email')}
                onMouseEnter={() => handleContactHover(true, 'email')}
                onMouseLeave={() => handleContactHover(false, 'email')}
                data-testid="button-email"
              >
                {'>'} email --send
              </button>
              <button 
                className="terminal-button px-4 py-3 rounded text-center matrix-text transition-all duration-300 hover:bg-matrix-green hover:text-black hover:shadow-matrix transform hover:scale-105"
                onClick={() => handleContactClick('github')}
                onMouseEnter={() => handleContactHover(true, 'github')}
                onMouseLeave={() => handleContactHover(false, 'github')}
                data-testid="button-github"
              >
                {'>'} github --profile
              </button>
              <button 
                className="terminal-button px-4 py-3 rounded text-center matrix-text transition-all duration-300 hover:bg-matrix-green hover:text-black hover:shadow-matrix transform hover:scale-105"
                onClick={() => handleContactClick('linkedin')}
                onMouseEnter={() => handleContactHover(true, 'linkedin')}
                onMouseLeave={() => handleContactHover(false, 'linkedin')}
                data-testid="button-linkedin"
              >
                {'>'} linkedin --connect
              </button>
            </div>
            
            <div className="mt-6 text-center">
              <div className="matrix-text text-sm animate-pulse">
                {'>'} "There is no spoon. Only code."
              </div>
            </div>
          </TerminalWindow>
          
        </div>
      </div>
    </div>
  );
}
