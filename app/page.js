'use client';

import { useEffect, useRef, useState } from 'react';

const storyLines = [
  'hey...',
  'about yesterday...',
  "i'm sorry...",
  'i was just afraid...',
  'of losing someone so close...',
  'i love you...',
  'i held these words back...',
  'but i was more afraid of you leaving...',
  'i want you to know you are important...',
  'thank you for staying with me...',
];

const audioUrl = 'https://assets.mixkit.co/music/preview/mixkit-emotional-piano-1120.mp3';

export default function Page() {
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState(null);
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const audioRef = useRef(null);

  const isFinalChoice = index >= storyLines.length;
  const currentText = index < storyLines.length ? storyLines[index] : 'i love you...';

  const startStory = () => {
    if (!started) {
      setStarted(true);
    }
    if (audioRef.current) {
      audioRef.current.play().catch(() => {
        // no-op if blocked; interaction should allow play on mobile
      });
    }
  };

  const advance = () => {
    if (!started) {
      startStory();
      return;
    }
    if (isFinalChoice) return;
    if (isTyping) {
      setDisplayedText(currentText);
      setIsTyping(false);
      return;
    }
    setIndex((prev) => prev + 1);
  };

  const handleChoice = (value) => {
    setChoice(value);
  };

  useEffect(() => {
    if (started && audioRef.current) {
      audioRef.current.loop = true;
      audioRef.current.volume = 0.22;
    }
  }, [started]);

  useEffect(() => {
    if (!started || choice) {
      return;
    }

    setDisplayedText('');
    setIsTyping(true);
    let currentIndex = 0;
    const nextText = currentText;
    const interval = window.setInterval(() => {
      currentIndex += 1;
      setDisplayedText(nextText.slice(0, currentIndex));
      if (currentIndex >= nextText.length) {
        setIsTyping(false);
        window.clearInterval(interval);
      }
    }, 55);

    return () => window.clearInterval(interval);
  }, [started, currentText, choice]);

  const backgroundCircles = [
    { className: 'absolute -top-24 -left-24 h-60 w-60 rounded-full bg-cyan-500/10 blur-3xl' },
    { className: 'absolute top-16 right-4 h-32 w-32 rounded-full bg-amber-300/8 blur-3xl' },
    { className: 'absolute bottom-8 left-10 h-44 w-44 rounded-full bg-fuchsia-400/10 blur-3xl' },
  ];

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050b16] text-slate-100">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {backgroundCircles.map((item, index) => (
          <div key={index} className={`${item.className} animate-float`} />
        ))}
      </div>
      <audio ref={audioRef} src={audioUrl} preload="auto" />

      <div className="relative z-20 flex min-h-screen flex-col items-center justify-center px-6 py-10 text-center">
        {!started ? (
          <div className="mx-auto flex max-w-3xl flex-col items-center justify-center gap-8 rounded-[32px] border border-white/10 bg-white/5 p-10 shadow-soft backdrop-blur-xl transition duration-200 hover:shadow-lg sm:p-14">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.35em] text-slate-400">apology interactive story</p>
              <h1 className="text-4xl font-semibold leading-tight text-slate-100 sm:text-5xl">forgive me</h1>
              <p className="text-base leading-7 text-slate-300 sm:text-lg">
                Press the start button below to begin. The music will start once you interact with the page.
              </p>
            </div>
            <button
              type="button"
              onClick={startStory}
              onTouchStart={startStory}
              className="rounded-full bg-rose-500 px-8 py-4 text-base font-semibold text-white shadow-lg shadow-rose-500/20 transition duration-200 hover:-translate-y-0.5 active:scale-[0.98] sm:px-10 sm:py-5"
            >
              Start
            </button>
            <p className="text-sm text-slate-400 sm:text-base">or tap the screen if you're on a touch device</p>
          </div>
        ) : choice ? (
          <div className="mx-auto flex max-w-3xl flex-col items-center justify-center gap-8 rounded-[28px] border border-white/10 bg-slate-950/70 p-10 shadow-soft backdrop-blur-xl sm:p-14">
            {choice === 'love' ? (
              <>
                <div className="relative overflow-hidden rounded-3xl border border-amber-200/20 bg-amber-100/10 p-8 text-left text-slate-950 shadow-2xl shadow-amber-500/5 sm:p-10">
                  <div className="absolute inset-0 bg-rose-500/10 blur-3xl" />
                  <div className="flower absolute right-5 top-5">
                    <div className="flower-petal petal-1" />
                    <div className="flower-petal petal-2" />
                    <div className="flower-petal petal-3" />
                    <div className="flower-petal petal-4" />
                    <div className="flower-petal petal-5" />
                    <div className="flower-center" />
                  </div>
                  <p className="relative z-10 text-lg leading-8 text-sky-100 sm:text-xl">
                    thank you for coming into my life 💛
                  </p>
                </div>
                <p className="max-w-xl text-sm text-slate-400 sm:text-base">
                  i appreciate you being here and making this moment feel warm and alive.
                </p>
              </>
            ) : (
              <>
                <div className="rounded-3xl border border-slate-700/80 bg-slate-950/90 p-8 text-left text-slate-200 shadow-2xl shadow-slate-950/40 sm:p-10">
                  <p className="text-lg leading-8 text-slate-100 sm:text-xl">
                    oh, okay...<br /> screenshot please and send it to me 😔
                  </p>
                </div>
                <p className="max-w-xl text-sm text-slate-500 sm:text-base">
                  sometimes stories end differently, and that's okay. thank you for staying until the end.
                </p>
              </>
            )}
          </div>
        ) : (
          <div
            onClick={advance}
            onTouchStart={advance}
            className="group flex h-full w-full cursor-pointer flex-col items-center justify-center px-6 py-10"
          >
            <div className="fade-slide mx-auto flex max-w-3xl flex-col items-center justify-center gap-8 rounded-[32px] border border-white/10 bg-slate-950/80 p-10 shadow-soft backdrop-blur-xl sm:p-14">
              <p className="text-sm uppercase tracking-[0.32em] text-slate-500">story mode</p>
              <p className="max-w-2xl text-3xl font-semibold leading-[1.1] text-slate-100 sm:text-5xl">
                <span className="inline-block animate-fadeInUp text-left whitespace-pre-wrap">
                  {displayedText || (isTyping ? '' : currentText)}
                </span>
                <span className="ml-1 inline-block text-cyan-200">{isTyping ? '|' : ''}</span>
              </p>
              {isFinalChoice ? (
                <div className="space-y-4">
                  <p className="text-base text-slate-400 sm:text-lg">choose your answer gently.</p>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation();
                        handleChoice('love');
                      }}
                      className="rounded-3xl bg-rose-500 px-5 py-4 text-base font-semibold text-white shadow-lg shadow-rose-500/20 transition duration-200 hover:-translate-y-0.5 active:scale-[0.99] sm:px-7 sm:py-5"
                    >
                      I love u more
                    </button>
                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation();
                        handleChoice('gone');
                      }}
                      className="rounded-3xl border border-white/15 bg-slate-800 px-5 py-4 text-base font-semibold text-slate-100 transition duration-200 hover:-translate-y-0.5 active:scale-[0.99] sm:px-7 sm:py-5"
                    >
                      I don't love u anymore
                    </button>
                  </div>
                </div>
              ) : (
                <p className="max-w-xl text-base leading-7 text-slate-400 sm:text-lg">
                  tap or click to continue.
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
