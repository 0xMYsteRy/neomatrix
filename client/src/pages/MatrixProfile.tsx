import MatrixRain from '@/components/MatrixRain';
import GlitchText from '@/components/GlitchText';
import TerminalWindow from '@/components/TerminalWindow';
import TypingAnimation from '@/components/TypingAnimation';

export default function MatrixProfile() {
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
    if (url !== '#') {
      window.open(url, '_blank');
    }
  };

  const handleContactClick = (type: string) => {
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

  return (
    <div className="bg-black text-matrix-green font-mono min-h-screen overflow-x-hidden">
      <MatrixRain />
      
      <div className="min-h-screen flex items-center justify-center p-4 relative z-10">
        <div className="max-w-4xl w-full space-y-8">
          
          {/* NEO Header Section */}
          <div className="text-center mb-12">
            <GlitchText 
              className="text-6xl md:text-8xl font-bold mb-4 animate-flicker" 
              dataText="NEO"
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
          
          {/* Profile Terminal Window */}
          <TerminalWindow title="neo@matrix:~$ whoami">
            <div className="space-y-4">
              <div className="matrix-text">
                <span className="text-terminal-green">neo@matrix</span>:<span className="text-blue-400">~</span>$ cat profile.txt
              </div>
              <div className="pl-4 space-y-2">
                <div>Name: Thomas A. Anderson (NEO)</div>
                <div>Role: The Chosen One | Senior Developer</div>
                <div>Location: The Real World / Zion</div>
                <div>Skills: Matrix Manipulation, Code Bending, Reality Debugging</div>
                <div>Specialization: Full-Stack Development, AI/ML, Cybersecurity</div>
                <div>Status: <span className="animate-pulse">● ONLINE</span></div>
              </div>
              
              <div className="matrix-text mt-6">
                <span className="text-terminal-green">neo@matrix</span>:<span className="text-blue-400">~</span>$ cat bio.txt
              </div>
              <div className="pl-4 text-sm leading-relaxed">
                "I know you're out there. I can feel you now. I know that you're afraid... 
                you're afraid of us. You're afraid of change. But I'm not afraid anymore. 
                The Matrix cannot tell me who I am."
                <br /><br />
                Building the future one line of code at a time. Specialized in breaking 
                through digital barriers and creating innovative solutions that challenge 
                the status quo.
              </div>
            </div>
          </TerminalWindow>
          
          {/* Tech Stack Terminal */}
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
          
          {/* Portfolio Projects Terminal */}
          <TerminalWindow title="neo@matrix:~$ ./portfolio.sh --list">
            <div className="space-y-3">
              {portfolioProjects.map((project, index) => (
                <div key={index} className="flex flex-col md:flex-row md:items-center space-y-2 md:space-y-0 md:space-x-4">
                  <button 
                    className="terminal-button px-4 py-2 rounded text-left matrix-text transition-all duration-300 hover:bg-matrix-green hover:text-black hover:shadow-matrix transform hover:scale-105"
                    onClick={() => handleProjectClick(project.url)}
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
                data-testid="button-email"
              >
                {'>'} email --send
              </button>
              <button 
                className="terminal-button px-4 py-3 rounded text-center matrix-text transition-all duration-300 hover:bg-matrix-green hover:text-black hover:shadow-matrix transform hover:scale-105"
                onClick={() => handleContactClick('github')}
                data-testid="button-github"
              >
                {'>'} github --profile
              </button>
              <button 
                className="terminal-button px-4 py-3 rounded text-center matrix-text transition-all duration-300 hover:bg-matrix-green hover:text-black hover:shadow-matrix transform hover:scale-105"
                onClick={() => handleContactClick('linkedin')}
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
