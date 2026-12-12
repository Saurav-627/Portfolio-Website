import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MessageSquare, Send, CheckCircle2, Copy, Check, Calendar, MapPin, Globe } from 'lucide-react';
import { useForm } from 'react-hook-form';

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [copied, setCopied] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    setSubmitError('');

    try {
      const response = await fetch('https://formspree.io/f/mvojlpbk', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          message: data.message
        })
      });

      if (response.ok) {
        setIsSuccess(true);
        reset();
        setTimeout(() => setIsSuccess(false), 5000);
      } else {
        const resData = await response.json().catch(() => null);
        setSubmitError(
          resData?.errors?.[0]?.message || 'Failed to send message. Please try again or email directly.'
        );
      }
    } catch {
      setSubmitError('Network error while sending message. Please try again or email directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyEmailToClipboard = () => {
    navigator.clipboard.writeText('sauravluitel.work@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="section-padding relative overflow-hidden bg-transparent">
      <div className="relative z-10">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true, amount: 0.15 }}
            className="w-full lg:w-5/12 space-y-6"
          >
            <div className="space-y-3.5">
              <div className="mb-2 inline-flex items-center space-x-2 px-3.5 py-1.5 glass rounded-full border border-slate-200/80 dark:border-white/10">
                <MessageSquare className="h-3.5 w-3.5 text-primary-600 dark:text-accent-blue" />
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-600 dark:text-slate-300">
                  Communications Hub
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black leading-tight tracking-tighter text-slate-900 dark:text-white font-heading">
                Let&apos;s start a <br />
                <span className="text-gradient">collaboration.</span>
              </h2>
              <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm font-medium leading-relaxed max-w-md">
                Have a new product idea or contract requirement? Let&apos;s construct it with speed, clean components, and production performance.
              </p>
            </div>

            <div className="space-y-3">
              {/* Copy Email Card */}
              <button
                type="button"
                onClick={copyEmailToClipboard}
                className="w-full text-left p-3.5 sm:p-4 glass rounded-xl border border-slate-200/80 dark:border-white/10 hover:border-primary-500/40 flex items-center justify-between gap-3 cursor-pointer transition-colors group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="p-2.5 bg-slate-100 dark:bg-slate-900 rounded-lg text-primary-600 dark:text-primary-400 shrink-0">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[9px] font-black uppercase tracking-widest text-slate-500 block mb-0.5">Direct Email</span>
                    <span className="text-slate-900 dark:text-white text-xs sm:text-sm font-bold font-mono block truncate">
                      sauravluitel.work@gmail.com
                    </span>
                  </div>
                </div>

                <div className="p-2 bg-slate-100 dark:bg-slate-900/70 rounded-lg text-slate-500 dark:text-slate-400 shrink-0">
                  {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                </div>
              </button>

              {/* Location & Timezone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3.5 sm:p-4 glass rounded-xl border border-slate-200/80 dark:border-white/10 flex items-center gap-3">
                  <div className="p-2.5 bg-slate-100 dark:bg-slate-900 rounded-lg text-primary-600 dark:text-accent-blue shrink-0">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="text-[9px] font-black uppercase tracking-widest text-slate-500 block mb-0.5">Location</span>
                    <span className="text-slate-900 dark:text-white text-[11px] font-black uppercase tracking-wider">Kathmandu, NP</span>
                  </div>
                </div>

                <div className="p-3.5 sm:p-4 glass rounded-xl border border-slate-200/80 dark:border-white/10 flex items-center gap-3">
                  <div className="p-2.5 bg-slate-100 dark:bg-slate-900 rounded-lg text-purple-600 dark:text-purple-400 shrink-0">
                    <Globe className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="text-[9px] font-black uppercase tracking-widest text-slate-500 block mb-0.5">Timezone</span>
                    <span className="text-slate-900 dark:text-white text-[11px] font-black uppercase tracking-wider">GMT +5:45</span>
                  </div>
                </div>
              </div>

              {/* Calendly */}
              <a
                href="https://calendly.com/luitelsaurav627/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full p-3.5 sm:p-4 glass rounded-xl border border-slate-200/80 dark:border-white/10 hover:border-purple-500/40 flex items-center justify-between gap-3 transition-colors group cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="p-2.5 bg-slate-100 dark:bg-slate-900 rounded-lg text-purple-600 dark:text-purple-400 shrink-0">
                    <Calendar className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[9px] font-black uppercase tracking-widest text-slate-500 block mb-0.5">Calendly Portal</span>
                    <span className="text-slate-900 dark:text-white text-xs font-black uppercase tracking-wider block truncate">Schedule a 15m Call</span>
                  </div>
                </div>

                <span className="text-[9px] font-black uppercase tracking-widest text-indigo-700 bg-indigo-50 border border-indigo-200 dark:text-purple-300 dark:bg-purple-500/10 dark:border-purple-500/20 px-2.5 py-1 rounded shrink-0">
                  Book Slot
                </span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true, amount: 0.15 }}
            className="w-full lg:w-7/12"
          >
            <div className="glass p-5 sm:p-6 md:p-7 rounded-2xl shadow-xl border border-slate-200/80 dark:border-white/10 relative overflow-hidden">
              <AnimatePresence mode="wait">
                {isSuccess ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center py-12"
                  >
                    <div className="w-14 h-14 bg-primary-500/10 border border-primary-500/30 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                      <CheckCircle2 className="h-7 w-7 text-primary-500" />
                    </div>
                    <h3 className="text-xl font-black text-slate-900 dark:text-white mb-1.5 font-heading">Transmission Deployed</h3>
                    <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm font-medium max-w-xs mx-auto">
                      Message synchronized. Saurav will return contacts within 24 hours.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 ml-1">Identify Name</label>
                        <input
                          {...register('name', { required: 'Name is required' })}
                          placeholder="Your Full Name..."
                          className="w-full px-3.5 py-2.5 bg-slate-100 dark:bg-slate-900/70 border border-slate-200 dark:border-white/10 focus:border-primary-500/50 rounded-xl outline-none text-slate-800 dark:text-white text-xs sm:text-sm placeholder:text-slate-400 dark:placeholder:text-slate-500 font-semibold transition-colors"
                        />
                        {errors.name && <p className="text-rose-500 text-[10px] font-black uppercase tracking-wider ml-1">{errors.name.message}</p>}
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 ml-1">Secure Email</label>
                        <input
                          {...register('email', {
                            required: 'Email is required',
                            pattern: { value: /^\S+@\S+$/i, message: 'Invalid email structure' }
                          })}
                          placeholder="your-email@example.com"
                          className="w-full px-3.5 py-2.5 bg-slate-100 dark:bg-slate-900/70 border border-slate-200 dark:border-white/10 focus:border-primary-500/50 rounded-xl outline-none text-slate-800 dark:text-white text-xs sm:text-sm placeholder:text-slate-400 dark:placeholder:text-slate-500 font-semibold transition-colors"
                        />
                        {errors.email && <p className="text-rose-500 text-[10px] font-black uppercase tracking-wider ml-1">{errors.email.message}</p>}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 ml-1">Project Scope &amp; Details</label>
                      <textarea
                        {...register('message', { required: 'Message is required' })}
                        placeholder="Detail your request scope or role requirements..."
                        rows="4"
                        className="w-full px-3.5 py-2.5 bg-slate-100 dark:bg-slate-900/70 border border-slate-200 dark:border-white/10 focus:border-primary-500/50 rounded-xl outline-none text-slate-800 dark:text-white text-xs sm:text-sm placeholder:text-slate-400 dark:placeholder:text-slate-500 font-semibold transition-colors resize-none"
                      />
                      {errors.message && <p className="text-rose-500 text-[10px] font-black uppercase tracking-wider ml-1">{errors.message.message}</p>}
                    </div>

                    {submitError && (
                      <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-400 text-xs font-semibold">
                        {submitError}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-primary w-full !py-3 !px-5 group flex items-center justify-center gap-2 relative overflow-hidden cursor-pointer text-xs font-black uppercase tracking-wider"
                    >
                      {isSubmitting ? (
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          <span className="text-xs font-black uppercase tracking-widest">Deploying...</span>
                        </div>
                      ) : (
                        <>
                          <span className="text-xs font-black uppercase tracking-widest">Transmit Message</span>
                          <Send className="h-3.5 w-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
