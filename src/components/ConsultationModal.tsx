import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, CheckCircle, Calendar, Clock, User, Phone, Mail } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const [serviceType, setServiceType] = useState('Bridal Trouseau Styling');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('11:00 AM');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#C6A36B', '#35131F', '#F8F3EA']
    });
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setFullName('');
    setEmail('');
    setPhone('');
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-[#241B19]/85 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-2xl bg-[#F8F3EA] text-[#241B19] shadow-2xl overflow-hidden border border-[#C6A36B]/40 my-auto"
        >
          {/* Close button */}
          <button
            onClick={handleResetAndClose}
            className="absolute top-4 right-4 z-20 p-2.5 bg-[#35131F] text-[#F8F3EA] hover:bg-[#C6A36B] hover:text-[#241B19] transition-colors rounded-full shadow-lg"
          >
            <X size={20} />
          </button>

          <div className="p-8 md:p-12">
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-[#35131F] text-[#C6A36B] rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle size={32} />
                </div>
                <h3 className="font-serif text-3xl md:text-4xl text-[#35131F] mb-4">
                  Appointment Confirmed
                </h3>
                <p className="font-sans text-sm md:text-base text-[#241B19]/80 font-light max-w-md mx-auto mb-8">
                  Thank you, <strong className="text-[#35131F]">{fullName}</strong>. Our senior bridal consultant will contact you shortly to confirm your private viewing for <strong className="text-[#35131F]">{serviceType}</strong>.
                </p>
                <button
                  onClick={handleResetAndClose}
                  className="px-8 py-3.5 bg-[#35131F] text-[#F8F3EA] uppercase tracking-[0.25em] text-xs hover:bg-[#C6A36B] hover:text-[#241B19] transition-all"
                >
                  Return to Aurévya
                </button>
              </div>
            ) : (
              <div>
                <div className="text-center mb-8">
                  <div className="flex items-center justify-center space-x-2 text-[#C6A36B] text-xs uppercase tracking-[0.3em] mb-2">
                    <Sparkles size={14} />
                    <span>Haute Joaillerie Concierge</span>
                  </div>
                  <h2 className="font-serif text-3xl md:text-4xl text-[#35131F]">
                    Book a Private <span className="italic text-[#C6A36B]">Consultation</span>
                  </h2>
                  <p className="text-xs text-[#241B19]/70 uppercase tracking-widest mt-2">
                    Ateliers in Mumbai & New Delhi or Secure Virtual Viewing
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-[#35131F] mb-2 font-semibold">
                      Select Service
                    </label>
                    <select
                      value={serviceType}
                      onChange={(e) => setServiceType(e.target.value)}
                      className="w-full bg-white border border-[#C6A36B]/50 px-4 py-3 text-xs uppercase tracking-wider text-[#241B19] focus:outline-none focus:border-[#35131F]"
                    >
                      <option value="Bridal Trousseau Styling">Bridal Trousseau Styling & Fitting</option>
                      <option value="Custom Bespoke Commission">Custom Bespoke Heirloom Commission</option>
                      <option value="High Jewellery Private Viewing">High Jewellery Private Viewing (Mumbai / New Delhi)</option>
                      <option value="Virtual Concierge Consultation">Virtual Concierge Consultation (Global)</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-[#35131F] mb-2 font-semibold flex items-center space-x-1">
                        <Calendar size={14} className="text-[#C6A36B]" />
                        <span>Preferred Date</span>
                      </label>
                      <input
                        type="date"
                        required
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full bg-white border border-[#C6A36B]/50 px-4 py-3 text-xs text-[#241B19] focus:outline-none focus:border-[#35131F]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-widest text-[#35131F] mb-2 font-semibold flex items-center space-x-1">
                        <Clock size={14} className="text-[#C6A36B]" />
                        <span>Preferred Time Slot</span>
                      </label>
                      <select
                        value={preferredTime}
                        onChange={(e) => setPreferredTime(e.target.value)}
                        className="w-full bg-white border border-[#C6A36B]/50 px-4 py-3 text-xs uppercase tracking-wider text-[#241B19] focus:outline-none focus:border-[#35131F]"
                      >
                        <option value="11:00 AM">11:00 AM - 12:30 PM</option>
                        <option value="02:00 PM">02:00 PM - 03:30 PM</option>
                        <option value="04:30 PM">04:30 PM - 06:00 PM</option>
                        <option value="07:00 PM">07:00 PM - 08:30 PM (Evening Gala)</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-[#35131F] mb-2 font-semibold flex items-center space-x-1">
                        <User size={14} className="text-[#C6A36B]" />
                        <span>Full Name</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Princess / Mr. / Ms."
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full bg-white border border-[#C6A36B]/50 px-4 py-3 text-xs text-[#241B19] focus:outline-none focus:border-[#35131F]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-widest text-[#35131F] mb-2 font-semibold flex items-center space-x-1">
                        <Mail size={14} className="text-[#C6A36B]" />
                        <span>Email Address</span>
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="connoisseur@domain.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-white border border-[#C6A36B]/50 px-4 py-3 text-xs text-[#241B19] focus:outline-none focus:border-[#35131F]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-widest text-[#35131F] mb-2 font-semibold flex items-center space-x-1">
                        <Phone size={14} className="text-[#C6A36B]" />
                        <span>Phone Number</span>
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-white border border-[#C6A36B]/50 px-4 py-3 text-xs text-[#241B19] focus:outline-none focus:border-[#35131F]"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-[#35131F] text-[#F8F3EA] uppercase tracking-[0.25em] text-xs font-semibold hover:bg-[#C6A36B] hover:text-[#241B19] transition-all duration-300 shadow-xl"
                  >
                    Confirm Private Consultation Appointment
                  </button>
                </form>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
