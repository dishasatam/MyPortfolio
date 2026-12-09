import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  MapPin,
  Send,
  Phone,
  CheckCircle,
  AlertCircle,
  Copy,
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/SocialIcons';
import confetti from 'canvas-confetti';
import { personalInfo } from '../data/portfolioData';

interface ContactProps {
  playHover: () => void;
  playClick: () => void;
  playSuccess: () => void;
}

export const Contact: React.FC<ContactProps> = ({ playHover, playClick, playSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleCopyEmail = () => {
    playClick();
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    playClick();

    // Client-side validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus('error');
      setErrorMessage('Please fill out all required fields (Name, Email, and Message).');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    const web3FormsKey = (import.meta as unknown as { env?: Record<string, string> }).env?.VITE_WEB3FORMS_KEY;

    // If a Web3Forms Access Key is provided in .env, submit via API
    if (web3FormsKey) {
      try {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: web3FormsKey,
            name: formData.name,
            email: formData.email,
            subject: formData.subject || `New Portfolio Message from ${formData.name}`,
            message: formData.message,
            from_name: 'Disha Satam Portfolio',
          }),
        });

        const data = await response.json();
        if (data.success) {
          setStatus('success');
          playSuccess();
          confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.7 },
            colors: ['#00F5FF', '#8B5CF6', '#38BDF8'],
          });
          return;
        } else {
          throw new Error(data.message || 'Submission failed');
        }
      } catch (err) {
        console.warn('API submission failed, falling back to mail client:', err);
      }
    }

    // Direct fallback: Open user's email client directly with pre-populated message
    const emailSubject = encodeURIComponent(
      formData.subject || `Portfolio Inquiry from ${formData.name}`
    );
    const emailBody = encodeURIComponent(
      `Hello Disha,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}\n\nSent via Disha Satam Portfolio`
    );

    window.open(
      `mailto:${personalInfo.email}?subject=${emailSubject}&body=${emailBody}`,
      '_blank'
    );

    setStatus('success');
    playSuccess();
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.7 },
      colors: ['#00F5FF', '#8B5CF6', '#38BDF8'],
    });
  };

  const handleOpenEmailClient = () => {
    playClick();
    const emailSubject = encodeURIComponent(
      formData.subject || `Inquiry from Portfolio`
    );
    const emailBody = encodeURIComponent(
      formData.message || `Hi Disha, I would like to connect regarding...`
    );
    window.location.href = `mailto:${personalInfo.email}?subject=${emailSubject}&body=${emailBody}`;
  };

  return (
    <section id="contact" className="relative py-12 sm:py-16 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[450px] bg-electric-violet/15 blur-[160px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-cyber-cyan text-xs sm:text-sm font-mono uppercase tracking-widest mb-3">
            <Mail className="w-4 h-4" />
            <span>Let's Connect</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
            Seeking a 6-Month Internship? <span className="text-gradient-cyan-violet">I Would Love to Connect.</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-lg max-w-2xl mt-3 font-normal leading-relaxed">
            As a final-year MCA student, I am sincerely looking for a 6-month software development internship (Jan 2027 – Jun 2027) to apply my full-stack, mobile, and AI skills, learn from experienced teams, and contribute meaningfully. Please feel free to reach out anytime.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-cyber-cyan to-electric-violet rounded-full mt-4" />
        </div>

        {/* Contact Grid: Details & Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 max-w-6xl mx-auto">
          
          {/* Left Column: Direct Info Cards */}
          <div className="lg:col-span-5 space-y-5">
            
            {/* Identity Card */}
            <div className="p-6 sm:p-7 rounded-3xl bg-midnight-900/85 border border-white/10 backdrop-blur-xl shadow-xl">
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-white mb-1">
                {personalInfo.name}
              </h3>
              <p className="text-xs sm:text-sm font-mono text-cyber-cyan uppercase tracking-wider mb-3">
                Final-Year MCA Student &bull; Seeking 6-Month Internship
              </p>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-5">
                Thank you for taking the time to review my portfolio. I would be grateful for an opportunity to discuss internship openings or collaborate on your upcoming projects.
              </p>

              <div className="space-y-3.5">
                {/* Email Item */}
                <div className="flex items-center justify-between p-3.5 sm:p-4 rounded-2xl bg-midnight-950/80 border border-white/5 hover:border-cyber-cyan/30 transition-all group">
                  <div className="flex items-center gap-3 overflow-hidden">
                    <div className="w-11 h-11 rounded-xl bg-cyber-cyan/10 border border-cyber-cyan/30 flex items-center justify-center text-cyber-cyan shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="truncate">
                      <span className="text-xs font-mono text-slate-400 block uppercase tracking-wider">Email Address</span>
                      <a
                        href={`mailto:${personalInfo.email}`}
                        className="text-sm sm:text-base font-semibold text-slate-100 hover:text-cyber-cyan transition-colors truncate block"
                      >
                        {personalInfo.email}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0 ml-2">
                    <button
                      onClick={handleCopyEmail}
                      title="Copy Email"
                      className="p-2 sm:p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
                    >
                      {copied ? (
                        <CheckCircle className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                    <a
                      href={`mailto:${personalInfo.email}`}
                      title="Send Email"
                      className="p-2 sm:p-2.5 rounded-xl bg-cyber-cyan/15 hover:bg-cyber-cyan/25 text-cyber-cyan transition-colors"
                    >
                      <Send className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                {/* LinkedIn Contact Row */}
                <div className="flex items-center justify-between p-3.5 sm:p-4 rounded-2xl bg-midnight-950/80 border border-white/5 hover:border-[#0A66C2]/50 transition-all group">
                  <div className="flex items-center gap-3 overflow-hidden">
                    <div className="w-11 h-11 rounded-xl bg-[#0A66C2]/15 border border-[#0A66C2]/30 flex items-center justify-center text-[#38BDF8] shrink-0">
                      <LinkedinIcon className="w-5 h-5" />
                    </div>
                    <div className="truncate">
                      <span className="text-xs font-mono text-slate-400 block uppercase tracking-wider">LinkedIn Profile</span>
                      <a
                        href={personalInfo.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm sm:text-base font-semibold text-slate-100 hover:text-[#38BDF8] transition-colors truncate block"
                      >
                        linkedin.com/in/disha-satam
                      </a>
                    </div>
                  </div>
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={playClick}
                    title="Open LinkedIn"
                    className="p-2 sm:p-2.5 rounded-xl bg-[#0A66C2]/15 hover:bg-[#0A66C2]/30 text-[#38BDF8] transition-colors shrink-0 ml-2"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>

                {/* GitHub Contact Row */}
                <div className="flex items-center justify-between p-3.5 sm:p-4 rounded-2xl bg-midnight-950/80 border border-white/5 hover:border-purple-500/40 transition-all group">
                  <div className="flex items-center gap-3 overflow-hidden">
                    <div className="w-11 h-11 rounded-xl bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-purple-300 shrink-0">
                      <GithubIcon className="w-5 h-5" />
                    </div>
                    <div className="truncate">
                      <span className="text-xs font-mono text-slate-400 block uppercase tracking-wider">GitHub Repositories</span>
                      <a
                        href={personalInfo.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm sm:text-base font-semibold text-slate-100 hover:text-purple-300 transition-colors truncate block"
                      >
                        github.com/dishasatam
                      </a>
                    </div>
                  </div>
                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={playClick}
                    title="Open GitHub"
                    className="p-2 sm:p-2.5 rounded-xl bg-purple-500/15 hover:bg-purple-500/25 text-purple-300 transition-colors shrink-0 ml-2"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>

                {/* Location */}
                <div className="flex items-center gap-3 p-3.5 sm:p-4 rounded-2xl bg-midnight-950/80 border border-white/5">
                  <div className="w-11 h-11 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-slate-400 block uppercase tracking-wider">Location</span>
                    <span className="text-sm sm:text-base text-slate-200 font-semibold">
                      {personalInfo.location}
                    </span>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-center gap-3 p-3.5 sm:p-4 rounded-2xl bg-midnight-950/80 border border-white/5">
                  <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-slate-400 block uppercase tracking-wider">Phone / WhatsApp</span>
                    <a
                      href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
                      className="text-sm sm:text-base text-slate-200 hover:text-emerald-300 transition-colors font-semibold"
                    >
                      {personalInfo.phone}
                    </a>
                  </div>
                </div>
              </div>

              {/* Direct Profile CTA Buttons */}
              <div className="pt-6 mt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={playClick}
                  onMouseEnter={playHover}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 sm:py-3.5 rounded-xl text-xs sm:text-sm font-bold bg-[#0A66C2]/20 text-[#38BDF8] border border-[#0A66C2]/50 hover:bg-[#0A66C2]/35 hover:scale-[1.02] transition-all shadow-[0_0_15px_rgba(10,102,194,0.2)]"
                >
                  <LinkedinIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span>Connect on LinkedIn</span>
                </a>

                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={playClick}
                  onMouseEnter={playHover}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 sm:py-3.5 rounded-xl text-xs sm:text-sm font-bold bg-white/10 text-white border border-white/20 hover:bg-white/15 hover:border-white/30 hover:scale-[1.02] transition-all shadow-sm"
                >
                  <GithubIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span>View GitHub Profile</span>
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Functional Message Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-3xl bg-midnight-900/85 border border-white/10 backdrop-blur-xl shadow-xl">
              <h3 className="font-display font-bold text-xl sm:text-2xl text-white mb-2 flex items-center gap-2">
                <Send className="w-5 h-5 sm:w-6 sm:h-6 text-cyber-cyan" />
                <span>Send a Direct Message</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                I truly appreciate your visit. If you have a 6-month internship opportunity, project discussion, or any feedback to share, please send a note below—I will gladly respond within 24 hours.
              </p>

              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-6 sm:p-8 rounded-2xl bg-cyber-cyan/10 border border-cyber-cyan/30 text-center space-y-4"
                >
                  <div className="w-14 h-14 rounded-full bg-cyber-cyan/20 text-cyber-cyan mx-auto flex items-center justify-center shadow-[0_0_20px_rgba(0,245,255,0.3)]">
                    <CheckCircle className="w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-xl sm:text-2xl text-white">
                      Thank You So Much for Reaching Out!
                    </h4>
                    <p className="text-xs sm:text-sm text-cyber-cyan font-mono mt-1 font-semibold">
                      Direct Inbox: dishasatam8@gmail.com
                    </p>
                  </div>
                  <p className="text-sm sm:text-base text-slate-200 max-w-md mx-auto leading-relaxed">
                    I sincerely appreciate your message. It has been prepared for Disha&apos;s inbox—if your email app didn&apos;t open automatically, please click below to finish sending.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <button
                      onClick={handleOpenEmailClient}
                      className="px-5 py-3 rounded-xl text-xs sm:text-sm font-bold bg-cyber-cyan text-midnight-950 hover:bg-white transition-all shadow-[0_0_15px_rgba(0,245,255,0.3)]"
                    >
                      Open in Gmail / Email Client
                    </button>
                    <button
                      onClick={() => {
                        setStatus('idle');
                        setFormData({ name: '', email: '', subject: '', message: '' });
                      }}
                      className="px-5 py-3 rounded-xl text-xs sm:text-sm font-mono font-medium bg-midnight-950 border border-white/20 text-slate-200 hover:text-white hover:border-white/40 transition-all"
                    >
                      Send Another Note
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                  {status === 'error' && (
                    <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs sm:text-sm flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs sm:text-sm font-mono font-medium text-slate-300 mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="e.g. Alex Morgan"
                        className="w-full px-4 py-3.5 rounded-xl bg-midnight-950/80 border border-white/10 text-slate-100 text-base focus:outline-none focus:border-cyber-cyan focus:ring-1 focus:ring-cyber-cyan transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs sm:text-sm font-mono font-medium text-slate-300 mb-1.5">
                        Your Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="alex@domain.com"
                        className="w-full px-4 py-3.5 rounded-xl bg-midnight-950/80 border border-white/10 text-slate-100 text-base focus:outline-none focus:border-cyber-cyan focus:ring-1 focus:ring-cyber-cyan transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs sm:text-sm font-mono font-medium text-slate-300 mb-1.5">
                      Subject
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="6-Month Internship Opportunity / Collaboration / Inquiry"
                      className="w-full px-4 py-3.5 rounded-xl bg-midnight-950/80 border border-white/10 text-slate-100 text-base focus:outline-none focus:border-cyber-cyan focus:ring-1 focus:ring-cyber-cyan transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs sm:text-sm font-mono font-medium text-slate-300 mb-1.5">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      required
                      placeholder="Hello Disha, I would like to connect regarding a 6-month internship or project opportunity..."
                      className="w-full px-4 py-3.5 rounded-xl bg-midnight-950/80 border border-white/10 text-slate-100 text-base focus:outline-none focus:border-cyber-cyan focus:ring-1 focus:ring-cyber-cyan transition-colors resize-none"
                    />
                  </div>

                  <div className="space-y-3 pt-2">
                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      onMouseEnter={playHover}
                      className="w-full py-4 rounded-xl font-bold text-base sm:text-lg bg-gradient-to-r from-cyber-cyan via-electric-violet to-cyber-cyan bg-[length:200%_auto] text-midnight-950 hover:bg-right transition-all duration-500 shadow-[0_0_20px_rgba(0,245,255,0.3)] hover:shadow-[0_0_30px_rgba(139,92,246,0.4)] flex items-center justify-center gap-2.5 disabled:opacity-50"
                    >
                      {status === 'submitting' ? (
                        <>
                          <div className="w-5 h-5 border-2 border-midnight-950 border-t-transparent rounded-full animate-spin" />
                          <span>Sending Your Message...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          <span>Send Message Kindly</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleOpenEmailClient}
                      className="w-full py-3 rounded-xl text-xs sm:text-sm font-mono text-slate-300 hover:text-white hover:bg-white/5 border border-transparent hover:border-white/10 transition-all flex items-center justify-center gap-2"
                    >
                      <Mail className="w-4 h-4 text-cyber-cyan" />
                      <span>Or launch in your preferred Email Client (Gmail / Outlook)</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
