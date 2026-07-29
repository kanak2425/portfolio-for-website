import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar as CalendarIcon, Clock, CheckCircle2, User, Mail, Globe, ArrowRight, Sparkles } from 'lucide-react';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  prefilledService?: string;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  onClose,
  prefilledService = 'Website Design',
}) => {
  if (!isOpen) return null;

  const [step, setStep] = useState<number>(1);
  const [selectedDate, setSelectedDate] = useState<string>('Thu, Jul 30');
  const [selectedTime, setSelectedTime] = useState<string>('10:00 AM EST');
  const [clientInfo, setClientInfo] = useState({
    name: '',
    email: '',
    website: '',
    goals: '',
  });

  const dates = ['Thu, Jul 30', 'Fri, Jul 31', 'Mon, Aug 3', 'Tue, Aug 4', 'Wed, Aug 5'];
  const times = ['09:30 AM EST', '10:00 AM EST', '01:30 PM EST', '03:00 PM EST', '04:30 PM EST'];

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(3);

    try {
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.5 },
        colors: ['#C8A96A', '#2563EB', '#0F172A', '#FAFAFA'],
      });
    } catch (err) {
      // ignore
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-2xl bg-white text-slate-900 rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-auto"
        >
          {/* Header */}
          <div className="p-6 bg-[#0F172A] text-white flex items-center justify-between border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#C8A96A] text-[#0F172A] flex items-center justify-center font-bold">
                <CalendarIcon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold font-display text-white">
                  Schedule Strategy Consultation
                </h3>
                <p className="text-xs text-[#C8A96A]">
                  1-on-1 Strategy Session with Principal Designer
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
              aria-label="Close booking modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body Steps */}
          <div className="p-6 md:p-8">
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#C8A96A] block mb-1">
                    Step 1 of 2: Select Date & Time
                  </span>
                  <h4 className="text-xl font-bold font-display text-[#0F172A]">
                    Choose a Convenient Slot
                  </h4>
                  <p className="text-xs text-slate-500 mt-1">
                    Free 15-minute video consultation to review your current website metrics and strategic goals.
                  </p>
                </div>

                {/* Date Pills */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    Available Dates
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {dates.map((d) => (
                      <button
                        key={d}
                        onClick={() => setSelectedDate(d)}
                        className={`p-3 rounded-xl text-xs font-bold transition-all border ${
                          selectedDate === d
                            ? 'bg-[#0F172A] text-white border-[#0F172A] shadow-md'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Time Pills */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    Available Time Slots
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {times.map((t) => (
                      <button
                        key={t}
                        onClick={() => setSelectedTime(t)}
                        className={`p-3 rounded-xl text-xs font-bold transition-all border flex items-center justify-center gap-1.5 ${
                          selectedTime === t
                            ? 'bg-[#C8A96A] text-slate-950 border-[#C8A96A] shadow-md'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        <Clock className="w-3.5 h-3.5" />
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => setStep(2)}
                  className="w-full py-3.5 text-xs font-bold uppercase tracking-wider text-white bg-[#0F172A] hover:bg-slate-800 rounded-full shadow transition-all flex items-center justify-center gap-2"
                >
                  <span>Continue to Details</span>
                  <ArrowRight className="w-4 h-4 text-[#C8A96A]" />
                </button>
              </div>
            )}

            {step === 2 && (
              <form onSubmit={handleBook} className="space-y-5">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#C8A96A] block mb-1">
                    Step 2 of 2: Your Information
                  </span>
                  <h4 className="text-xl font-bold font-display text-[#0F172A]">
                    Confirm Slot for {selectedDate} at {selectedTime}
                  </h4>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Julian Vance"
                      value={clientInfo.name}
                      onChange={(e) => setClientInfo({ ...clientInfo, name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-[#0F172A] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="julian@company.com"
                      value={clientInfo.email}
                      onChange={(e) => setClientInfo({ ...clientInfo, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-[#0F172A] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Current Website URL (Optional)
                    </label>
                    <input
                      type="url"
                      placeholder="https://company.com"
                      value={clientInfo.website}
                      onChange={(e) => setClientInfo({ ...clientInfo, website: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-[#0F172A] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="w-1/3 py-3 text-xs font-bold uppercase tracking-wider text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-full"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="w-2/3 py-3 text-xs font-bold uppercase tracking-wider text-slate-950 bg-[#C8A96A] hover:bg-amber-300 rounded-full shadow-lg font-bold"
                  >
                    Confirm Consultation
                  </button>
                </div>
              </form>
            )}

            {step === 3 && (
              <div className="text-center py-8 space-y-4 animate-in fade-in">
                <CheckCircle2 className="w-16 h-16 text-emerald-600 mx-auto" />
                <h4 className="text-2xl font-extrabold font-display text-[#0F172A]">
                  Consultation Confirmed!
                </h4>
                <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                  We look forward to speaking with you on <span className="font-bold text-[#0F172A]">{selectedDate}</span> at <span className="font-bold text-[#0F172A]">{selectedTime}</span>. A calendar invitation with Zoom details has been dispatched to your email.
                </p>
                <button
                  onClick={onClose}
                  className="px-8 py-3 text-xs font-bold uppercase tracking-wider text-white bg-[#0F172A] hover:bg-slate-800 rounded-full shadow"
                >
                  Return To Portfolio
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
