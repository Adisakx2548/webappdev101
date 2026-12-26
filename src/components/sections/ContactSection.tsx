import { useState, type FormEvent } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  MessageSquare,
  Send,
  User,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { PROFILE, UI_COPY } from '../../data/portfolioData';
import { SocialBadgeIcon } from '../ui/TechIcons';
import { ScrollReveal } from '../ui/ScrollReveal';

export function ContactSection() {
  const { t } = useLanguage();

  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMsg, setContactMsg] = useState('');
  const [contactSent, setContactSent] = useState(false);
  const [contactError, setContactError] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim() || !contactMsg.trim()) {
      setContactError('Please fill in all fields.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail.trim())) {
      setContactError('Please enter a valid email address.');
      return;
    }
    setContactError('');
    setContactSent(true);
    setContactName('');
    setContactEmail('');
    setContactMsg('');
  };

  return (
    <section id="contact" className="relative z-10 px-4 pb-16 pt-16 sm:px-8 sm:pb-20 sm:pt-24 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal direction="up">
          <h2 className="text-center font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            {t(UI_COPY.contact.heading)}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-sm text-slate-400 sm:text-base">
            {t(UI_COPY.contact.cardSubtitle)}
          </p>
        </ScrollReveal>

        {/* Balanced 2-column Contact layout (no mock comments feed) */}
        <div className="mt-8 grid items-stretch gap-5 sm:mt-10 sm:gap-6 lg:grid-cols-[0.9fr_1.15fr]">
          {/* Left Card: Direct Contact Channels */}
          <ScrollReveal
            direction="left"
            delay={100}
            className="cosmic-card spotlight-surface flex flex-col justify-between rounded-2xl p-5 sm:p-7"
          >
            <div>
              <h3 className="font-display text-sm font-extrabold uppercase tracking-[0.16em] text-blue-300">
                {UI_COPY.contact.findMe}
              </h3>
              <p className="mt-1.5 text-xs text-slate-400 sm:text-sm">
                {t(PROFILE.roleTitle)}
              </p>

              <div className="mt-5 space-y-3">
                <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-3.5 transition hover:border-blue-400/45 hover:bg-blue-950/35">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="flex min-w-0 flex-1 items-center gap-3.5"
                  >
                    <SocialBadgeIcon platform="mail" />
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-white">Email</div>
                      <div className="truncate text-xs text-slate-300">{PROFILE.email}</div>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={t(UI_COPY.contact.copyEmail)}
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-[11px] font-medium text-slate-300 transition hover:border-blue-400/40 hover:text-white"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span>{t(UI_COPY.contact.copied)}</span>
                      </>
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                <a
                  href={PROFILE.phoneHref}
                  className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-white/[0.04] p-3.5 transition hover:border-emerald-400/45 hover:bg-emerald-950/25"
                >
                  <SocialBadgeIcon platform="phone" />
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-white">Phone</div>
                    <div className="truncate text-xs text-slate-300">{PROFILE.phone}</div>
                  </div>
                </a>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-white/[0.04] p-3.5 transition hover:border-slate-300/45 hover:bg-slate-800/40"
                >
                  <SocialBadgeIcon platform="github" />
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-bold text-white">GitHub</div>
                    <div className="truncate text-xs text-slate-300">{PROFILE.githubHandle}</div>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-slate-400" />
                </a>

                <div className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-blue-600 text-white shadow-lg shadow-indigo-900/40">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-white">Location</div>
                    <div className="truncate text-xs text-slate-300">{t(PROFILE.location)}</div>
                  </div>
                </div>
              </div>
            </div>

            <a
              href={PROFILE.resumePdfUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-blue-400/35 bg-blue-950/50 px-4 py-2.5 text-sm font-semibold text-blue-200 transition hover:border-blue-300/60 hover:bg-blue-900/60 hover:text-white"
            >
              <ExternalLink className="h-4 w-4" />
              <span>{t(UI_COPY.resume.openPdf)}</span>
            </a>
          </ScrollReveal>

          {/* Right Card: Send Message Form */}
          <ScrollReveal
            direction="right"
            delay={160}
            className="cosmic-card spotlight-surface flex flex-col rounded-2xl p-5 sm:p-7"
          >
            <h3 className="font-display text-2xl font-bold text-[#3b82f6]">
              {t(UI_COPY.contact.cardTitle)}
            </h3>
            <p className="mt-1 text-xs text-slate-400 sm:text-sm">
              {t(UI_COPY.contact.cardSubtitle)}
            </p>

            {contactSent ? (
              <div className="mt-6 flex flex-1 flex-col items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-950/35 p-8 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
                  <Check className="h-6 w-6" />
                </div>
                <h4 className="mt-3 font-display text-lg font-bold text-white">
                  {t(UI_COPY.contact.sentTitle)}
                </h4>
                <p className="mt-1.5 max-w-sm text-xs text-slate-300 sm:text-sm">
                  {t(UI_COPY.contact.sentDesc)}
                </p>
                <button
                  type="button"
                  onClick={() => setContactSent(false)}
                  className="mt-5 text-xs font-semibold text-blue-300 hover:text-blue-200"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="mt-6 flex flex-1 flex-col gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="relative">
                    <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder={t(UI_COPY.contact.namePlaceholder)}
                      className="w-full rounded-xl border border-white/10 bg-white/[0.06] py-3 pl-10 pr-4 text-sm text-white placeholder-slate-400 transition focus:border-blue-400/60 focus:bg-white/[0.09] focus:outline-none"
                    />
                  </div>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      type="email"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder={t(UI_COPY.contact.emailPlaceholder)}
                      className="w-full rounded-xl border border-white/10 bg-white/[0.06] py-3 pl-10 pr-4 text-sm text-white placeholder-slate-400 transition focus:border-blue-400/60 focus:bg-white/[0.09] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="relative flex-1">
                  <MessageSquare className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                  <textarea
                    rows={6}
                    value={contactMsg}
                    onChange={(e) => setContactMsg(e.target.value)}
                    placeholder={t(UI_COPY.contact.messagePlaceholder)}
                    className="h-full min-h-[168px] w-full resize-none rounded-xl border border-white/10 bg-white/[0.06] py-3 pl-10 pr-4 text-sm text-white placeholder-slate-400 transition focus:border-blue-400/60 focus:bg-white/[0.09] focus:outline-none"
                  />
                </div>

                {contactError && <p className="text-xs text-rose-400">{contactError}</p>}

                <button
                  type="submit"
                  className="btn-electric inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold text-white"
                >
                  <Send className="h-4 w-4" />
                  <span>{t(UI_COPY.contact.sendBtn)}</span>
                </button>
              </form>
            )}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
