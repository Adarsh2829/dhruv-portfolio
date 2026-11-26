import React, { useState } from 'react';
import { sound } from '../utils/audio';
import { STUDIO } from '../data/studioData';
import { X, Send, Sparkles, Check, MessageSquare, Mail } from 'lucide-react';
import confetti from 'canvas-confetti';

export const CollaborateModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectScope: 'Co-Development',
    timeline: '3-6 Months',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  React.useEffect(() => {
    if (isOpen) {
      sound.silenceEngine(true);
    } else {
      sound.silenceEngine(false);
    }
    return () => {
      sound.silenceEngine(false);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    sound.playClick();
    setSubmitted(true);
    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-gf-surface border border-white/20 rounded-2xl shadow-2xl overflow-hidden my-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 bg-gf-surface-elevated border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl overflow-hidden bg-white/10 p-0.5 border border-white/20 flex items-center justify-center">
              <img src="/northstar-gold-logo.png" alt="North Star" className="w-full h-full object-contain drop-shadow-[0_2px_8px_rgba(255,185,80,0.4)]" />
            </div>
            <div>
              <div className="font-display font-black text-xl text-white">
                LET'S BUILD SOMETHING TOGETHER
              </div>
              <p className="font-mono text-xs text-gf-text-muted">
                {STUDIO.name} Studios // Project Collaboration Intake
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              sound.playClick();
              onClose();
            }}
            className="p-2.5 rounded-full bg-white/5 border border-white/10 text-gf-text-muted hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8">
          {submitted ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-400/40 mx-auto flex items-center justify-center text-emerald-400">
                <Check className="w-8 h-8" />
              </div>
              <h3 className="font-display font-black text-2xl text-white">
                COLLABORATION PROPOSAL RECEIVED
              </h3>
              <p className="text-sm text-gf-text-muted max-w-md mx-auto font-sans leading-relaxed">
                Thank you for your interest in partnering with GAMEFORGE. Our team leads will review your specifications and schedule a follow-up discussion.
              </p>
              <button
                onClick={() => {
                  sound.playClick();
                  setSubmitted(false);
                  onClose();
                }}
                className="btn-cinema-secondary text-xs px-5 py-2.5 mt-4"
              >
                CLOSE WINDOW
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 font-sans text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gf-text-muted font-mono uppercase mb-1 font-bold">
                    YOUR NAME / STUDIO
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Jordan Cross (Aethel Interactive)"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0b0d13] border border-white/10 focus:border-gf-blue focus:outline-none text-white text-sm"
                  />
                </div>

                <div>
                  <label className="block text-gf-text-muted font-mono uppercase mb-1 font-bold">
                    EMAIL ADDRESS
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="jordan@studio.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0b0d13] border border-white/10 focus:border-gf-blue focus:outline-none text-white text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gf-text-muted font-mono uppercase mb-1 font-bold">
                    COLLABORATION SCOPE
                  </label>
                  <select
                    value={formData.projectScope}
                    onChange={(e) => setFormData({ ...formData, projectScope: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0b0d13] border border-white/10 focus:border-gf-blue focus:outline-none text-white text-sm"
                  >
                    <option value="Co-Development">Full Game Co-Development</option>
                    <option value="Contract Systems">Contract Systems / Physics Programming</option>
                    <option value="Shaders & Art">Technical Art / Shaders & VFX</option>
                    <option value="Publishing">Publishing / Production Funding</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gf-text-muted font-mono uppercase mb-1 font-bold">
                    TARGET TIMELINE
                  </label>
                  <select
                    value={formData.timeline}
                    onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0b0d13] border border-white/10 focus:border-gf-blue focus:outline-none text-white text-sm"
                  >
                    <option value="Immediate">Immediate Kickoff (&lt; 1 Month)</option>
                    <option value="3-6 Months">3 to 6 Months</option>
                    <option value="6-12 Months">6 to 12 Months</option>
                    <option value="Exploratory">Exploratory / Discovery</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-gf-text-muted font-mono uppercase mb-1 font-bold">
                  PROJECT VISION / OBJECTIVES
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Describe your game concept, target platform, target engine, and what you'd like GAMEFORGE to help build..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0b0d13] border border-white/10 focus:border-gf-blue focus:outline-none text-white text-sm resize-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full btn-cinema-primary py-3.5 flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>TRANSMIT COLLABORATION PROPOSAL</span>
                </button>
              </div>
            </form>
          )}
        </div>

      </div>
    </div>
  );
};

