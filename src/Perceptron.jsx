import React, { useEffect, useState } from 'react';
import { Brain } from 'lucide-react';
import { motion } from 'framer-motion';

const MotionWrap = ({ children, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, delay }}
    viewport={{ once: true, amount: 0.2 }}
  >
    {children}
  </motion.div>
);

export default function Perceptron() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [orbRotation, setOrbRotation] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setOrbRotation((prev) => (prev + 0.6) % 360);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  const handleJoin = () => {
    if (email) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setEmail('');
      }, 3000);
    }
  };

  const scrollToWaitlist = () => {
    const el = document.getElementById('waitlist');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-black text-white min-h-screen font-sans">
      <div className="fixed top-8 left-8 z-50">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-400 via-fuchsia-400 to-cyan-400 p-[1px] shadow-lg shadow-fuchsia-500/30">
            <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
              <Brain className="w-6 h-6 text-white" />
            </div>
          </div>
          <span className="uppercase tracking-[0.2em] text-xs text-white/60">Perceptron</span>
        </div>
      </div>

      <div className="min-h-screen flex flex-col">
        <section className="relative bg-[#F5F3ED] text-[#4A4539] py-24 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-white via-[#F5F3ED] to-[#E7E0D4]" />
          <div className="absolute inset-0 bg-gradient-to-tr from-violet-200/20 via-transparent to-cyan-200/25 blur-3xl" />
          <div className="relative max-w-6xl mx-auto px-8 grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
            <MotionWrap>
              <div className="text-left space-y-6">
                <p className="uppercase tracking-[0.25em] text-xs text-[#7A7467]">Perceptron</p>
                <h1 className="text-5xl sm:text-6xl leading-[1.05] font-serif text-[#3C372E]">
                  The interface for work.
                </h1>
                <p className="text-lg text-[#5A5347] max-w-xl">
                  Ask, act, and orchestrate your tools from a single glass-like workspace. No tab hopping, just fast decisions.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={scrollToWaitlist}
                    className="h-14 px-8 text-base font-semibold rounded-full bg-gradient-to-r from-[#0f1113] via-[#181b1f] to-[#0f1113] text-[#F5F3ED] border border-white/20 shadow-lg shadow-black/20 hover:brightness-110 transition-all"
                  >
                    Join waitlist
                  </button>
                  <div className="h-14 px-5 inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/70 backdrop-blur-xl text-[#2F2A22] shadow-md">
                    <div className="w-2 h-2 rounded-full bg-emerald-500" />
                    Answers that glide across every tool you use
                  </div>
                </div>
              </div>
            </MotionWrap>

            <MotionWrap delay={0.05}>
              <div className="relative flex justify-center">
                <motion.div
                  className="absolute inset-0 blur-3xl bg-gradient-to-br from-violet-300/30 via-fuchsia-200/25 to-cyan-200/25"
                  animate={{ opacity: [0.55, 0.7, 0.55] }}
                  transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
                />
                <div className="absolute -inset-6 rounded-[40px] border border-white/40 opacity-50" />

                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative w-full max-w-[28rem] rounded-[34px] overflow-hidden bg-white/25 backdrop-blur-3xl border border-white/60 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.45)] glass-shine"
                >
                  <div className="absolute inset-0 bg-gradient-to-b from-white/40 via-transparent to-white/10 pointer-events-none" />
                  <video
                    className="relative w-full h-full object-cover"
                    src="/hero.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    aria-label="Product loop"
                  />
                </motion.div>

                <motion.div
                  className="absolute -left-16 bottom-8 h-16 w-16 rounded-full bg-gradient-to-br from-violet-300/70 via-white/30 to-fuchsia-200/60 blur-lg"
                  animate={{ y: [0, 10, 0], opacity: [0.4, 0.6, 0.4] }}
                  transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
                />
                <motion.div
                  className="absolute -right-12 top-6 h-14 w-14 rounded-full bg-gradient-to-br from-cyan-300/70 via-white/20 to-violet-200/60 blur-xl"
                  animate={{ y: [0, -12, 0], opacity: [0.35, 0.55, 0.35] }}
                  transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
                />
              </div>
            </MotionWrap>
          </div>
        </section>

        <section className="bg-white text-[#2A2A2A] py-32">
          <div className="max-w-4xl mx-auto px-8 text-center">
            <MotionWrap>
              <p className="text-6xl md:text-7xl leading-[1.1] font-serif tracking-tight">
                Introducing the Work OS
              </p>
            </MotionWrap>
          </div>
        </section>

        <section className="bg-[#F8F8F6] text-[#3A3A3A] py-32">
          <div className="max-w-4xl mx-auto px-8 text-center">
            <MotionWrap delay={0.05}>
              <div className="relative inline-block px-8 py-6 rounded-[32px] bg-white/65 border border-white/70 backdrop-blur-3xl shadow-[0_25px_80px_-45px_rgba(0,0,0,0.35)]">
                <div className="absolute inset-0 bg-gradient-to-br from-white/70 via-transparent to-white/40 rounded-[32px]" />
                <p className="relative text-5xl md:text-6xl leading-[1.15] font-serif text-[#2F2A22]">
                  Reply in Slack here.<br />
                  Check Stripe here.<br />
                  Search Drive here.<br />
                  Write with Claude here.<br />
                  Ask ChatGPT here.
                </p>
              </div>
            </MotionWrap>
          </div>
        </section>

        <section className="bg-[#EBE8E0] text-[#4A4539] py-32">
          <div className="max-w-4xl mx-auto px-8 text-center">
            <MotionWrap delay={0.1}>
              <p className="text-5xl md:text-6xl leading-[1.15] font-serif text-[#6B6554]">
                Ask a question.<br />
                Get an answer.<br />
                From anywhere.
              </p>
            </MotionWrap>
          </div>
        </section>

        <section className="bg-[#FDFCFA] text-[#2A2A2A] py-32">
          <div className="max-w-4xl mx-auto px-8 text-center">
            <MotionWrap delay={0.15}>
              <p className="text-5xl md:text-6xl leading-[1.2] font-serif">
                Stop switching tabs.<br />
                Start getting answers.
              </p>
            </MotionWrap>
          </div>
        </section>

        <section className="bg-[#F5F3ED] text-[#4A4539] py-32">
          <div className="max-w-4xl mx-auto px-8 text-center">
            <MotionWrap delay={0.2}>
              <div className="relative rounded-3xl overflow-hidden aspect-video">
                <div className="absolute inset-0 bg-gradient-to-br from-violet-500/20 via-fuchsia-500/20 to-cyan-500/20 backdrop-blur-3xl" />
                <div
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage: 'linear-gradient(rgba(0,0,0,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.05) 1px, transparent 1px)',
                    backgroundSize: '40px 40px',
                  }}
                />
                <div className="absolute inset-0 flex items-center justify-center p-12">
                  <div className="backdrop-blur-xl bg-white/60 border border-white/80 rounded-3xl shadow-2xl p-10 max-w-2xl w-full">
                    <div className="flex items-start gap-4 mb-6 text-left">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center shadow-lg">
                        <Brain className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="text-sm text-gray-500 mb-2">You asked</div>
                        <div className="text-xl text-gray-700">What's our revenue this month?</div>
                      </div>
                    </div>
                    <div className="pl-16 text-left">
                      <div className="text-2xl leading-relaxed text-gray-800 mb-4">
                        Your MRR is $847K, up 34% from last month. New signups are strong, churn is down 2.3%.
                      </div>
                      <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/60 border border-gray-200 rounded-full">
                        <div className="w-2 h-2 rounded-full bg-emerald-400" />
                        <span className="text-sm text-gray-600">From Stripe · 2 seconds ago</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </MotionWrap>
          </div>
        </section>

        <section className="bg-[#F9F7F4] text-[#3A3A3A] py-32">
          <div className="max-w-4xl mx-auto px-8 text-center">
            <MotionWrap delay={0.25}>
              <p className="text-5xl md:text-6xl leading-[1.2] font-serif mb-16">
                One canvas.<br />
                Everything you need.
              </p>
              <p className="text-4xl md:text-5xl leading-[1.3] font-serif text-[#5A5A5A]">
                Your work OS.
              </p>
            </MotionWrap>
          </div>
        </section>

        <section className="relative bg-black text-white py-32 overflow-hidden">
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)',
              backgroundSize: '30px 30px',
            }}
          />
          <div className="absolute inset-0 flex items-center justify-center opacity-5">
            <div className="text-[20vw] font-bold tracking-tighter">Perceptron</div>
          </div>
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px]">
            <svg viewBox="0 0 800 400" className="w-full h-full">
              {[...Array(16)].map((_, i) => {
                const angle = (i * 22.5 - 90) * (Math.PI / 180);
                const baseX = 400;
                const baseY = 350;
                const length = 180 - (i % 2) * 30;
                const width = 40;
                const endX = baseX + length * Math.cos(angle);
                const endY = baseY + length * Math.sin(angle);
                const colors = ['#6366F1', '#8B5CF6', '#EC4899', '#06B6D4'];
                const gradient = colors[i % colors.length];

                return (
                  <ellipse
                    key={i}
                    cx={(baseX + endX) / 2}
                    cy={(baseY + endY) / 2}
                    rx={width / 2}
                    ry={length / 2}
                    fill={gradient}
                    opacity="0.6"
                    transform={`rotate(${i * 22.5}, ${(baseX + endX) / 2}, ${(baseY + endY) / 2})`}
                    style={{
                      filter: 'blur(1px)',
                      mixBlendMode: 'screen',
                    }}
                  />
                );
              })}
              <circle cx="400" cy="350" r="60" fill="url(#center-glow)" opacity="0.8" />
              <defs>
                <radialGradient id="center-glow">
                  <stop offset="0%" stopColor="#FCD34D" />
                  <stop offset="50%" stopColor="#F59E0B" />
                  <stop offset="100%" stopColor="#DC2626" />
                </radialGradient>
              </defs>
            </svg>
          </div>

          <div className="relative z-10 max-w-4xl mx-auto px-8 text-center mb-32" id="waitlist">
            <MotionWrap>
              <p className="text-6xl md:text-7xl leading-[1.1] font-serif mb-20">
                This changes everything.
              </p>
            </MotionWrap>
            <MotionWrap delay={0.05}>
              <div className="flex flex-col sm:flex-row justify-center gap-3 mb-12">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className="h-16 px-7 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full text-white text-lg placeholder:text-white/40 outline-none focus:border-white/40 transition-all w-full sm:w-96"
                />
                <button
                  onClick={handleJoin}
                  disabled={!email || submitted}
                  className="h-16 px-10 bg-white text-black text-lg font-semibold rounded-full hover:bg-white/90 transition-all disabled:opacity-50"
                >
                  {submitted ? 'Welcome' : 'Join Waitlist'}
                </button>
              </div>
            </MotionWrap>

            <div className="flex items-center justify-center gap-8 text-sm text-white/40 mb-8">
              <a href="#" className="hover:text-white/70 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white/70 transition-colors">Privacy Policy</a>
            </div>
          </div>

          <div className="relative z-10 text-center text-xs tracking-[0.15em] text-white/30">
            © 2025 • PERCEPTRON • by FORM COLLECTIVE INC
          </div>
        </section>
      </div>
    </div>
  );
}
