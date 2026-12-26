import { useEffect, useRef, useState, type MouseEvent } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Github,
  Mail,
  Pause,
  Phone,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { DAILY_ROTATION_TRACKS, PROFILE, SPOTIFY_EMBED, UI_COPY } from '../../data/portfolioData';

export function Hero() {
  const { t } = useLanguage();

  // Typewriter role animation
  const [roleIdx, setRoleIdx] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = PROFILE.typingRoles[roleIdx];
    const delay = isDeleting ? 45 : typedText === currentWord ? 1800 : 85;

    const timer = window.setTimeout(() => {
      if (!isDeleting && typedText === currentWord) {
        setIsDeleting(true);
      } else if (isDeleting && typedText === '') {
        setIsDeleting(false);
        setRoleIdx((prev) => (prev + 1) % PROFILE.typingRoles.length);
      } else {
        setTypedText(
          isDeleting
            ? currentWord.slice(0, typedText.length - 1)
            : currentWord.slice(0, typedText.length + 1)
        );
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [typedText, isDeleting, roleIdx]);

  // Real HTML5 Audio player for วสันต์17 tracks
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [audioDuration, setAudioDuration] = useState(30);
  const [audioError, setAudioError] = useState('');
  const autoPlayNextRef = useRef(false);

  const activeTrack = DAILY_ROTATION_TRACKS[trackIndex];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = isMuted;
  }, [isMuted]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    setAudioError('');
    setCurrentTime(0);
    audio.load();
    if (autoPlayNextRef.current) {
      autoPlayNextRef.current = false;
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          setIsPlaying(false);
          setAudioError('กดปุ่ม Play เพื่อเริ่มเล่นเพลง');
        });
    }
  }, [trackIndex]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      setAudioError('');
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          setIsPlaying(false);
          setAudioError('ไม่สามารถเล่นไฟล์เสียงอัตโนมัติได้ กรุณาลองกดอีกครั้ง');
        });
    }
  };

  const selectTrack = (idx: number) => {
    if (idx === trackIndex) {
      togglePlay();
      return;
    }
    autoPlayNextRef.current = true;
    setTrackIndex(idx);
  };

  const handlePrev = () => {
    autoPlayNextRef.current = isPlaying;
    setTrackIndex((i) => (i - 1 + DAILY_ROTATION_TRACKS.length) % DAILY_ROTATION_TRACKS.length);
  };

  const handleNext = () => {
    autoPlayNextRef.current = isPlaying;
    setTrackIndex((i) => (i + 1) % DAILY_ROTATION_TRACKS.length);
  };

  const handleSeek = (e: MouseEvent<HTMLDivElement>) => {
    const audio = audioRef.current;
    if (!audio || !audioDuration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    audio.currentTime = ratio * audioDuration;
    setCurrentTime(audio.currentTime);
  };

  const progressPct = audioDuration > 0 ? Math.min(100, (currentTime / audioDuration) * 100) : 0;
  const formatTime = (sec: number) => {
    if (!Number.isFinite(sec)) return '00:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative z-10 flex min-h-screen items-center px-4 pb-16 pt-28 sm:px-8 sm:pb-20 sm:pt-32 lg:px-10"
    >
      <audio
        ref={audioRef}
        src={activeTrack.previewUrl}
        preload="metadata"
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => {
          if (e.currentTarget.duration && Number.isFinite(e.currentTarget.duration)) {
            setAudioDuration(e.currentTarget.duration);
          }
        }}
        onEnded={() => {
          autoPlayNextRef.current = true;
          setTrackIndex((i) => (i + 1) % DAILY_ROTATION_TRACKS.length);
        }}
        onError={() => {
          setIsPlaying(false);
          setAudioError('โหลดเสียงไม่สำเร็จ ลองเปลี่ยนเพลงหรือเปิดบน Spotify');
        }}
      />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 md:gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        {/* Left Column */}
        <div className="animate-fade-up text-center lg:text-left">
          <h1 className="font-display text-[2.5rem] font-extrabold leading-[1.08] tracking-tight sm:text-6xl lg:text-[4.25rem]">
            <span className="block text-[#3b82f6] drop-shadow-[0_0_32px_rgba(59,130,246,0.4)]">
              {t(PROFILE.heroLine1)}
            </span>
            <span className="mt-1 block text-white">{t(PROFILE.heroLine2)}</span>
          </h1>

          <div className="mt-4 flex h-8 items-center justify-center text-base font-medium text-slate-200 sm:mt-5 sm:text-xl lg:justify-start">
            <span>{typedText}</span>
            <span className="animate-cursor ml-0.5 inline-block h-5 w-[2px] bg-blue-400" />
          </div>

          <p className="mx-auto mt-3.5 max-w-lg text-sm leading-relaxed text-slate-400 sm:mt-4 sm:text-base lg:mx-0">
            {t(PROFILE.heroBio)}
          </p>

          <div className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:mt-8 sm:flex-row sm:items-center lg:justify-start">
            <button
              type="button"
              onClick={() => scrollToSection('portfolio')}
              className="btn-electric inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white"
            >
              <span>{t(UI_COPY.hero.projectsBtn)}</span>
              <ExternalLink className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-500/30 bg-slate-900/60 px-6 py-3 text-sm font-semibold text-slate-100 backdrop-blur-md transition hover:border-blue-400/50 hover:bg-slate-800/70 active:scale-95 active:opacity-80"
            >
              <span>{t(UI_COPY.hero.contactBtn)}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-8 flex items-center justify-center gap-4 sm:mt-9 lg:justify-start">
            <span className="text-[11px] font-semibold tracking-[0.18em] text-slate-400">
              {UI_COPY.hero.findMe}
            </span>
            <div className="flex items-center gap-2.5">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-500/25 bg-slate-900/60 text-slate-300 transition hover:border-blue-400/50 hover:text-white"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-500/25 bg-slate-900/60 text-slate-300 transition hover:border-blue-400/50 hover:text-white"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.phoneHref}
                aria-label="Phone"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-500/25 bg-slate-900/60 text-slate-300 transition hover:border-blue-400/50 hover:text-white"
              >
                <Phone className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Column — Custom Multi-Track Real Audio Player for วสันต์17 */}
        <div className="animate-fade-up" style={{ animationDelay: '120ms' }}>
          <div className="cosmic-card spotlight-surface tilt-surface rounded-2xl p-4 sm:p-6 lg:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl font-bold text-white">
                  {PROFILE.playlistTitle}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400 sm:text-sm">
                  {t(PROFILE.playlistDesc)}
                </p>
              </div>
              {isPlaying && (
                <div className="flex h-5 items-end gap-1 pt-1" aria-label="Playing">
                  <span className="eq-bar-1 w-1 rounded-full bg-emerald-400" />
                  <span className="eq-bar-2 w-1 rounded-full bg-emerald-400" />
                  <span className="eq-bar-3 w-1 rounded-full bg-emerald-400" />
                </div>
              )}
            </div>

            <div className="mt-5 overflow-hidden rounded-xl border border-white/10 bg-[#12161f]/95 shadow-2xl">
              <div className="p-4 sm:p-5">
                <div className="flex items-center gap-4">
                  {/* Real Album Artwork */}
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-slate-800 shadow-lg ring-1 ring-white/15 sm:h-24 sm:w-24">
                    <img
                      src={activeTrack.artworkUrl}
                      alt={activeTrack.title}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="truncate font-display text-lg font-bold text-white sm:text-xl">
                          {activeTrack.title}
                        </h3>
                        <p className="truncate text-xs text-slate-400 sm:text-sm">
                          {activeTrack.artist}
                        </p>
                      </div>
                      <a
                        href={SPOTIFY_EMBED.artistUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Open on Spotify"
                        title="ฟังเต็มเพลงบน Spotify"
                        className="text-slate-300 transition hover:text-emerald-400"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </div>

                    <a
                      href={activeTrack.spotifyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-300 transition hover:border-emerald-300/50 hover:text-white"
                    >
                      <span>ฟังเต็มเพลงบน Spotify</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>

                {/* Seekable Progress Bar */}
                <div
                  role="slider"
                  aria-label="Audio progress"
                  aria-valuemin={0}
                  aria-valuemax={Math.round(audioDuration)}
                  aria-valuenow={Math.round(currentTime)}
                  tabIndex={0}
                  onClick={handleSeek}
                  className="group mt-4 cursor-pointer py-1.5"
                >
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10 transition group-hover:h-2">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-blue-400 to-emerald-400 transition-[width] duration-150"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                </div>

                {/* Real Controls */}
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <span className="rounded bg-white/10 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-slate-200 sm:text-[10px]">
                      PREVIEW 30S
                    </span>
                    <span className="font-mono text-[10px] text-slate-400">
                      {formatTime(currentTime)} / {formatTime(audioDuration)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-2.5">
                    <button
                      type="button"
                      onClick={() => setIsMuted((m) => !m)}
                      aria-label={isMuted ? 'Unmute' : 'Mute'}
                      className="text-slate-300 transition hover:text-white"
                    >
                      {isMuted ? (
                        <VolumeX className="h-4 w-4 text-rose-400" />
                      ) : (
                        <Volume2 className="h-4 w-4" />
                      )}
                    </button>
                    <button
                      type="button"
                      aria-label="Previous track"
                      onClick={handlePrev}
                      className="text-slate-300 transition hover:text-white"
                    >
                      <SkipBack className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next track"
                      onClick={handleNext}
                      className="text-slate-300 transition hover:text-white"
                    >
                      <SkipForward className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={togglePlay}
                      aria-label={isPlaying ? 'Pause' : 'Play'}
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#0f172a] shadow-lg transition hover:scale-105"
                    >
                      {isPlaying ? (
                        <Pause className="h-4 w-4 fill-current" />
                      ) : (
                        <Play className="ml-0.5 h-4 w-4 fill-current" />
                      )}
                    </button>
                  </div>
                </div>

                {audioError && <p className="mt-2 text-[11px] text-amber-300">{audioError}</p>}
              </div>

              {/* Real Multi-Track List */}
              <div className="cosmic-scroll max-h-[212px] divide-y divide-white/5 overflow-y-auto border-t border-white/10 bg-[#0b0e16]/90">
                {DAILY_ROTATION_TRACKS.map((track, idx) => {
                  const selected = idx === trackIndex;
                  return (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => selectTrack(idx)}
                      className={`flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left transition sm:px-5 ${
                        selected ? 'bg-blue-500/15 text-white' : 'text-slate-300 hover:bg-white/5'
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span
                          className={`w-4 shrink-0 font-mono text-xs ${
                            selected ? 'font-bold text-blue-400' : 'text-slate-500'
                          }`}
                        >
                          {selected && isPlaying ? '▶' : track.index}
                        </span>
                        <div className="min-w-0">
                          <div className="truncate text-xs font-semibold sm:text-sm">
                            {track.title}
                          </div>
                          <div className="truncate text-[11px] text-slate-400">{track.artist}</div>
                        </div>
                      </div>
                      <span className="shrink-0 font-mono text-[11px] text-slate-400">
                        {track.duration}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
