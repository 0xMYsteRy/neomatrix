import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Send, Terminal, User, Mail, MessageSquare } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

// Contact form schema
const contactFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(50, 'Name must be less than 50 characters'),
  email: z.string().email('Invalid email address'),
  message: z.string().min(10, 'Message must be at least 10 characters').max(1000, 'Message must be less than 1000 characters'),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

interface MatrixContactFormProps {
  className?: string;
}

export default function MatrixContactForm({ className = '' }: MatrixContactFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [terminalOutput, setTerminalOutput] = useState<string[]>([
    '$ ./contact_protocol.sh --initialize',
    '> Matrix communication channel established',
    '> Encryption protocols activated',
    '> Ready to receive transmission...',
  ]);
  const { toast } = useToast();

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      email: '',
      message: '',
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    
    // Simulate Matrix-style processing
    const processingSteps = [
      '$ echo "Processing transmission..."',
      '> Encrypting message with quantum protocols...',
      '> Routing through secure Matrix channels...',
      '> Validating digital signature...',
      '> Message successfully transmitted to Zion',
      '$ echo "Contact established - Neo will respond soon"',
    ];

    setTerminalOutput(prev => [...prev, '']);
    
    for (let i = 0; i < processingSteps.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 500));
      setTerminalOutput(prev => [...prev, processingSteps[i]]);
    }

    // Simulate form submission
    try {
      // In a real implementation, you would send the data to your backend
      console.log('Contact form submission:', data);
      
      toast({
        title: "Message Transmitted",
        description: "Your message has been successfully sent through the Matrix. Neo will respond soon.",
        className: "bg-green-900 border-green-400 text-green-100",
      });

      form.reset();
      setTerminalOutput(prev => [...prev, '> Terminal ready for new transmission...']);
      
    } catch (error) {
      setTerminalOutput(prev => [...prev, '! ERROR: Transmission failed', '> Please try again...']);
      toast({
        title: "Transmission Failed",
        description: "The Matrix encountered an error. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={`space-y-4 ${className}`} data-testid="matrix-contact-form">
      {/* Terminal Output */}
      <div className="bg-black border border-green-500 rounded p-4 h-48 overflow-y-auto" data-testid="contact-terminal-output">
        <div className="font-mono text-sm space-y-1">
          {terminalOutput.map((line, index) => (
            <div 
              key={index} 
              className={`${
                line.startsWith('$') ? 'text-cyan-400' : 
                line.startsWith('>') ? 'text-green-400' : 
                line.startsWith('!') ? 'text-red-400' :
                'text-gray-300'
              } ${index === terminalOutput.length - 1 ? 'animate-pulse' : ''}`}
              data-testid={`terminal-output-${index}`}
            >
              {line || '\u00A0'}
            </div>
          ))}
          {isSubmitting && (
            <div className="text-green-400 animate-pulse" data-testid="processing-indicator">
              <span className="animate-pulse">▋</span> Processing...
            </div>
          )}
        </div>
      </div>

      {/* Contact Form */}
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4" data-testid="contact-form">
        {/* Name Field */}
        <div className="space-y-2">
          <label className="flex items-center space-x-2 text-green-400 font-mono text-sm" data-testid="label-name">
            <User className="w-4 h-4" />
            <span>Operative Name:</span>
          </label>
          <input
            {...form.register('name')}
            type="text"
            placeholder="Enter your name..."
            className="w-full bg-black border border-green-500 rounded px-3 py-2 text-green-400 font-mono text-sm placeholder-green-600 focus:outline-none focus:border-green-300 focus:ring-1 focus:ring-green-300"
            disabled={isSubmitting}
            data-testid="input-name"
          />
          {form.formState.errors.name && (
            <div className="text-red-400 font-mono text-xs" data-testid="error-name">
              ! {form.formState.errors.name.message}
            </div>
          )}
        </div>

        {/* Email Field */}
        <div className="space-y-2">
          <label className="flex items-center space-x-2 text-green-400 font-mono text-sm" data-testid="label-email">
            <Mail className="w-4 h-4" />
            <span>Communication Channel:</span>
          </label>
          <input
            {...form.register('email')}
            type="email"
            placeholder="your.email@matrix.net"
            className="w-full bg-black border border-green-500 rounded px-3 py-2 text-green-400 font-mono text-sm placeholder-green-600 focus:outline-none focus:border-green-300 focus:ring-1 focus:ring-green-300"
            disabled={isSubmitting}
            data-testid="input-email"
          />
          {form.formState.errors.email && (
            <div className="text-red-400 font-mono text-xs" data-testid="error-email">
              ! {form.formState.errors.email.message}
            </div>
          )}
        </div>

        {/* Message Field */}
        <div className="space-y-2">
          <label className="flex items-center space-x-2 text-green-400 font-mono text-sm" data-testid="label-message">
            <MessageSquare className="w-4 h-4" />
            <span>Encrypted Message:</span>
          </label>
          <textarea
            {...form.register('message')}
            placeholder="Enter your message... (The message will be encrypted before transmission)"
            rows={6}
            className="w-full bg-black border border-green-500 rounded px-3 py-2 text-green-400 font-mono text-sm placeholder-green-600 focus:outline-none focus:border-green-300 focus:ring-1 focus:ring-green-300 resize-vertical"
            disabled={isSubmitting}
            data-testid="input-message"
          />
          {form.formState.errors.message && (
            <div className="text-red-400 font-mono text-xs" data-testid="error-message">
              ! {form.formState.errors.message.message}
            </div>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-green-600 hover:bg-green-500 disabled:bg-gray-600 disabled:cursor-not-allowed text-black font-mono font-bold py-3 px-4 rounded flex items-center justify-center space-x-2 transition-colors duration-200"
          data-testid="button-submit"
        >
          {isSubmitting ? (
            <>
              <Terminal className="w-4 h-4 animate-spin" />
              <span>Transmitting...</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span>Transmit Message</span>
            </>
          )}
        </button>
      </form>

      {/* Terminal Status */}
      <div className="flex items-center justify-between text-xs font-mono text-green-600" data-testid="terminal-status">
        <span>Matrix Terminal v2.0</span>
        <span className="flex items-center space-x-1">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <span>SECURE</span>
        </span>
      </div>
    </div>
  );
}