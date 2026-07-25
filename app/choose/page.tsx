"use client";

import { motion, PanInfo } from "framer-motion";
import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Sparkles,
  Image as ImageIcon,
  Lock,
} from "lucide-react";
import Link from "next/link";

export default function ChoosePage() {
  const [view, setView] = useState<"choose" | "memories" | "future">("choose");
  const [seenMemories, setSeenMemories] = useState(false);
  const [seenFuture, setSeenFuture] = useState(false);

  const handleSetView = (newView: "choose" | "memories" | "future") => {
    if (newView === "memories") setSeenMemories(true);
    if (newView === "future") setSeenFuture(true);
    setView(newView);
  };

  const handleDragEnd = (
    event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    const threshold = 100;
    const { offset, velocity } = info;

    if (Math.abs(velocity.x) > 500) {
      if (view === "choose" && offset.x > 0) return handleSetView("memories");
      if (view === "choose" && offset.x < 0) return handleSetView("future");
      if (view === "memories" && offset.x < 0) return handleSetView("choose");
      if (view === "future" && offset.x > 0) return handleSetView("choose");
    }

    if (view === "choose" && offset.x > threshold) handleSetView("memories");
    if (view === "choose" && offset.x < -threshold) handleSetView("future");
    if (view === "memories" && offset.x < -threshold) handleSetView("choose");
    if (view === "future" && offset.x > threshold) handleSetView("choose");
  };

  return (
    <main className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-rose-300 via-pink-400 to-rose-500 px-6 py-20 text-center text-rose-950">
      <FloatingHearts />

      <motion.div
        key={view}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10 flex w-full max-w-5xl flex-col items-center"
      >
        {view === "choose" && (
          <ChooseSection
            onSwipe={handleDragEnd}
            setView={handleSetView}
            unlockFinale={seenMemories && seenFuture}
          />
        )}
        {view === "memories" && <MemorySection onSwipe={handleDragEnd} />}
        {view === "future" && <FutureSection onSwipe={handleDragEnd} />}
      </motion.div>
    </main>
  );
}

/* =========================================
   FLOATING HEARTS BACKGROUND
========================================= */
function FloatingHearts() {
  const hearts = [
    { left: "5%", size: 24, duration: 12, delay: 0, color: "text-white/60" },
    {
      left: "15%",
      size: 18,
      duration: 15,
      delay: 2,
      color: "text-rose-100/70",
    },
    {
      left: "25%",
      size: 30,
      duration: 10,
      delay: 4,
      color: "text-pink-100/80",
    },
    { left: "35%", size: 20, duration: 14, delay: 1, color: "text-white/50" },
    { left: "45%", size: 28, duration: 11, delay: 3, color: "text-rose-50/80" },
    {
      left: "55%",
      size: 16,
      duration: 16,
      delay: 5,
      color: "text-pink-100/60",
    },
    { left: "65%", size: 22, duration: 13, delay: 2.5, color: "text-white/70" },
    {
      left: "75%",
      size: 26,
      duration: 12.5,
      delay: 4.5,
      color: "text-rose-100/60",
    },
    {
      left: "85%",
      size: 19,
      duration: 14.5,
      delay: 1.5,
      color: "text-pink-50/80",
    },
    {
      left: "95%",
      size: 32,
      duration: 10.5,
      delay: 3.5,
      color: "text-white/60",
    },
  ];

  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {hearts.map((heart, index) => (
        <div
          key={index}
          className={`absolute ${heart.color}`}
          style={{
            left: heart.left,
            bottom: "-50px",
            animation: `floatUp ${heart.duration}s linear ${heart.delay}s infinite`,
          }}
        >
          <Heart size={heart.size} fill="currentColor" />
        </div>
      ))}
    </div>
  );
}

/* =========================================
   THE CHOOSING CARD
========================================= */
function ChooseSection({
  onSwipe,
  setView,
  unlockFinale,
}: {
  onSwipe: any;
  setView: any;
  unlockFinale: boolean;
}) {
  return (
    <div className="flex flex-col items-center">
      <Sparkles className="text-rose-100 mb-6 animate-pulse" size={32} />
      <h2 className="font-serif text-3xl md:text-5xl font-semibold mb-4 text-rose-950 drop-shadow-md">
        Explore
      </h2>
      <p className="max-w-md text-rose-100/90 font-light mb-12 md:text-lg">
        Drag the card. Swipe right for our memories, left for our future.
      </p>

      {/* Draggable Card */}
      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.6}
        onDragEnd={onSwipe}
        whileTap={{ cursor: "grabbing" }}
        className="relative w-[320px] h-[440px] md:w-[400px] md:h-[500px] cursor-grab active:cursor-grabbing"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-rose-200/50 blur-2xl rounded-3xl opacity-80"></div>

        <div className="relative flex h-full w-full flex-col items-center justify-center rounded-3xl border border-white/40 bg-white/20 p-8 backdrop-blur-xl shadow-2xl">
          <Heart className="text-rose-700 mb-8" size={56} fill="#e11d48" />
          <h3 className="font-serif text-4xl text-rose-950 mb-6">Choose</h3>

          <div className="flex items-center gap-4 text-rose-900/80 font-sans text-sm">
            <span className="flex items-center gap-1">
              <ChevronLeft size={16} /> Future
            </span>
            <span className="h-4 w-px bg-rose-300"></span>
            <span className="flex items-center gap-1">
              Memories <ChevronRight size={16} />
            </span>
          </div>
        </div>
      </motion.div>

      {/* PC Buttons */}
      <div className="mt-12 flex gap-8">
        <button
          onClick={() => setView("future")}
          className="flex items-center gap-2 text-rose-100 hover:text-white transition-colors"
        >
          <ChevronLeft size={20} /> Future
        </button>
        <button
          onClick={() => setView("memories")}
          className="flex items-center gap-2 text-rose-100 hover:text-white transition-colors"
        >
          Memories <ChevronRight size={20} />
        </button>
      </div>

      {/* CONDITIONAL FINALE UNLOCK */}
      {unlockFinale ? (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mt-20 flex flex-col items-center"
        >
          <div className="h-px w-24 bg-rose-100/50 mb-8"></div>
          <p className="text-rose-100/70 text-sm mb-6 uppercase tracking-[0.2em]">
            You&apos;ve seen it all...
          </p>
          <Link
            href="/forever"
            className="group relative inline-flex items-center gap-3 rounded-full bg-rose-950 px-10 py-4 text-sm uppercase tracking-widest text-rose-50 shadow-lg shadow-rose-900/50 transition-transform hover:scale-105"
          >
            <Sparkles size={16} className="text-gold-400" />
            The Final Letter
            <ChevronRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </motion.div>
      ) : (
        <div className="mt-20 flex items-center gap-2 text-rose-100/50 text-xs uppercase tracking-[0.3em]">
          <Lock size={12} /> Explore both to unlock the final letter
        </div>
      )}

      <Link
        href="/"
        className="mt-16 text-xs uppercase tracking-[0.3em] text-rose-100/50 hover:text-white transition-colors"
      >
        Go Back Home
      </Link>
    </div>
  );
}

/* =========================================
   SWIPE RIGHT: MEMORIES (Swipe Left to Return)
========================================= */
function MemorySection({ onSwipe }: { onSwipe: any }) {
  const memories = [
    {
      img: "/memories/memory1.jpeg",
      text: "The day I realized I was entirely yours.",
    },
    {
      img: "/memories/memory2.jpeg",
      text: "Every quiet moment with you feels apeasing.",
    },
    {
      img: "/memories/memory31.jpeg",
      text: "I wouldn't trade a single second of our shenanigans.",
    },
  ];

  return (
    <div className="w-full">
      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.4}
        onDragEnd={onSwipe}
        className="cursor-grab active:cursor-grabbing mb-16 text-center select-none"
      >
        <ImageIcon className="mx-auto text-rose-100 mb-4" size={32} />
        <h2 className="font-serif text-4xl md:text-6xl font-semibold text-rose-950 mb-4 drop-shadow-md">
          Us, In Frames
        </h2>
        <p className="text-rose-100/80 text-sm flex items-center justify-center gap-2 mt-2">
          <ChevronLeft size={16} /> Swipe left anywhere here to go back
        </p>
      </motion.div>

      <div className="space-y-20">
        {memories.map((memory, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className={`flex flex-col md:flex-row items-center gap-8 ${
              index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
            }`}
          >
            <div className="group relative w-full md:w-1/2 aspect-[4/3] p-4 bg-white shadow-xl rounded-md transform rotate-[-2deg] hover:rotate-0 transition-transform duration-500">
              <div className="relative w-full h-full overflow-hidden rounded-sm bg-rose-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={memory.img}
                  alt={`Memory ${index + 1}`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none";
                  }}
                />
              </div>
            </div>

            <div className="w-full md:w-1/2 text-center md:text-left">
              <p className="font-serif text-2xl md:text-3xl text-rose-950 font-light italic leading-relaxed drop-shadow-sm">
                &ldquo;{memory.text}&rdquo;
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* =========================================
   SWIPE LEFT: FUTURE (Swipe Right to Return)
========================================= */
function FutureSection({ onSwipe }: { onSwipe: any }) {
  const futureGoals = [
    {
      title: "The Late Night Talks",
      text: "Volume up, Soft whispering voices, sitting in each others company. I promise we will never stop talking on those random nights.",
    },
    {
      title: "The Wild Outings",
      text: "I promise to explore the world with you, even when we are uncertain of where we are headed. I want the thrill, the laughing, and the vibing.",
    },
    {
      title: "The Shared Moments",
      text: "I look forward to a thousand crazy or lazy days. No agenda, no rush. Just you and me.",
    },
    {
      title: "Growing Old",
      text: "I want to see your hair turn grey. I want to sit on a porch with you 40 years from now, knowing we did it right.",
    },
  ];

  return (
    <div className="w-full">
      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.4}
        onDragEnd={onSwipe}
        className="cursor-grab active:cursor-grabbing mb-16 text-center select-none"
      >
        <Sparkles
          className="mx-auto text-rose-100 mb-4 animate-pulse"
          size={32}
        />
        <h2 className="font-serif text-4xl md:text-6xl font-semibold text-rose-950 mb-4 drop-shadow-md">
          The Road Ahead
        </h2>
        <p className="text-rose-100/80 text-sm flex items-center justify-center gap-2 mt-2">
          Swipe right anywhere here to go back <ChevronRight size={16} />
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {futureGoals.map((goal, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="rounded-2xl border border-white/30 bg-white/20 p-8 backdrop-blur-md shadow-lg hover:shadow-xl hover:border-white/60 transition-all"
          >
            <h3 className="font-serif text-2xl text-rose-50 mb-3">
              {goal.title}
            </h3>
            <p className="text-rose-100/90 font-light leading-relaxed">
              {goal.text}
            </p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-20 text-center"
      >
        <Heart className="mx-auto text-rose-100 mb-4" size={32} fill="#fff" />
        <p className="font-serif text-2xl text-rose-950 italic drop-shadow-sm">
          &ldquo;My future is only bright if you are in it.&rdquo;
        </p>
      </motion.div>
    </div>
  );
}
