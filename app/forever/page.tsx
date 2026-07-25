"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Heart, Sparkles } from "lucide-react";
import Link from "next/link";

export default function ForeverPage() {
  const [opened, setOpened] = useState(false);

  // Static dust motes to prevent hydration mismatch
  const dustMotes = [
    { x: -40, delay: 0 },
    { x: -10, delay: 0.5 },
    { x: 15, delay: 1 },
    { x: 40, delay: 1.5 },
    { x: -25, delay: 2 },
  ];

  return (
    <main className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-midnight px-6 py-20 text-center">
      <StarryBackground />

      <div className="relative z-10 flex w-full max-w-3xl flex-col items-center">
        <AnimatePresence mode="wait">
          {!opened ? (
            /* --- THE UNOPENED ENVELOPE --- */
            <motion.div
              key="envelope"
              exit={{ opacity: 0, scale: 1.5, transition: { duration: 0.4 } }}
              className="flex flex-col items-center"
            >
              <motion.div
                onClick={() => setOpened(true)}
                whileHover={{ scale: 1.05, rotateY: 10 }}
                whileTap={{ scale: 0.95 }}
                className="relative flex h-72 w-80 cursor-pointer items-center justify-center rounded-lg border border-gold/40 bg-gradient-to-br from-charcoal to-midnight shadow-2xl md:h-96 md:w-96"
                style={{
                  boxShadow:
                    "0 0 50px rgba(212, 175, 55, 0.2), inset 0 0 20px rgba(212, 175, 55, 0.1)",
                  perspective: "1000px",
                }}
              >
                {/* Floating Dust Motes */}
                {dustMotes.map((mote, i) => (
                  <motion.div
                    key={i}
                    className="absolute h-1 w-1 rounded-full bg-gold"
                    initial={{ y: 50, opacity: 0, x: mote.x }}
                    animate={{
                      y: -100,
                      opacity: [0, 1, 0],
                      transition: {
                        duration: 3,
                        delay: mote.delay,
                        repeat: Infinity,
                      },
                    }}
                  />
                ))}

                {/* Wax Seal */}
                <motion.div
                  className="relative flex h-24 w-24 items-center justify-center rounded-full bg-rose-900 shadow-lg"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <div className="absolute inset-1 rounded-full border border-rose-400/30"></div>
                  <Heart className="text-rose-300" size={32} fill="#e5a0a0" />
                </motion.div>

                <p className="absolute bottom-10 font-serif text-xl text-gold italic">
                  For You
                </p>
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-8 text-xs uppercase tracking-[0.3em] text-white/40"
              >
                Tap to Open
              </motion.p>

              <Link
                href="/choose"
                className="mt-12 text-xs uppercase tracking-[0.3em] text-white/30 hover:text-white/60 transition-colors"
              >
                Go Back
              </Link>
            </motion.div>
          ) : (
            /* --- THE REVEALED LETTER --- */
            <motion.div
              key="letter"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="w-full"
            >
              {/* Light Burst on Open */}
              <motion.div
                initial={{ scale: 0, opacity: 0.8 }}
                animate={{ scale: 10, opacity: 0 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="absolute top-1/2 left-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold blur-2xl"
              ></motion.div>

              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
              >
                <Sparkles className="mx-auto text-gold mb-8" size={32} />
                <h2 className="font-serif text-4xl md:text-6xl font-semibold text-gradient-gold mb-12">
                  One Last Thing
                </h2>
              </motion.div>

              <motion.div
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: { opacity: 0 },
                  visible: { opacity: 1, transition: { staggerChildren: 1.2 } },
                }}
                className="space-y-6 font-light leading-relaxed text-white/80 md:text-xl"
              >
                <motion.p
                  variants={{
                    hidden: { opacity: 0, y: 10 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  className="drop-shadow-md"
                >
                  If you&apos;ve made it this far, thank you for walking through
                  my heart with me.
                </motion.p>
                <motion.p
                  variants={{
                    hidden: { opacity: 0, y: 10 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  className="drop-shadow-md"
                >
                  I know I don&apos;t always get it right. I know I can be
                  difficult, and I know that love isn&apos;t just a
                  feeling it&apos;s a choice I have to make every single day.
                </motion.p>
                <motion.p
                  variants={{
                    hidden: { opacity: 0, y: 10 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  className="drop-shadow-md"
                >
                  But I want you to know that I choose you. In the quiet moments
                  and the loud ones. In the mess and in the magic. You are the
                  best thing I have, and I will spend the rest of my life making
                  sure you know that.
                </motion.p>
                <motion.p
                  variants={{
                    hidden: { opacity: 0, y: 10 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  className="text-rose font-normal pt-4 text-xl md:text-2xl drop-shadow-[0_0_10px_rgba(229,160,160,0.3)]"
                >
                  This website will fade. The screen will turn off. But my love
                  for you is permanent.
                </motion.p>
              </motion.div>

              {/* Decorative Divider */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 5, duration: 1 }}
                className="mx-auto my-12 flex items-center justify-center gap-4"
              >
                <div className="h-px w-16 bg-gold/50"></div>
                <Heart className="text-rose" size={16} fill="#e5a0a0" />
                <div className="h-px w-16 bg-gold/50"></div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 6, duration: 1 }}
                className="flex flex-col items-center"
              >
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <Heart className="text-rose mb-8" size={48} fill="#e5a0a0" />
                </motion.div>

                <p className="font-serif text-3xl md:text-4xl text-white italic mb-2 drop-shadow-lg">
                  You are my today and all of my tomorrows.
                </p>
                <p className="mt-8 text-xs uppercase tracking-[0.3em] text-white/40">
                  Forever Yours
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}

/* =========================================
   DENSE STARRY NIGHT BACKGROUND
========================================= */
function StarryBackground() {
  // 25 static stars for cinematic depth
  const stars = [
    { top: "5%", left: "10%", size: 2, delay: 0 },
    { top: "15%", left: "25%", size: 1, delay: 1.5 },
    { top: "10%", left: "40%", size: 3, delay: 0.8 },
    { top: "25%", left: "60%", size: 2, delay: 2 },
    { top: "5%", left: "85%", size: 1, delay: 0.3 },
    { top: "35%", left: "15%", size: 2, delay: 1.2 },
    { top: "40%", left: "50%", size: 1, delay: 2.5 },
    { top: "30%", left: "80%", size: 3, delay: 0.6 },
    { top: "50%", left: "5%", size: 2, delay: 1.8 },
    { top: "55%", left: "35%", size: 1, delay: 0.2 },
    { top: "60%", left: "65%", size: 2, delay: 2.2 },
    { top: "65%", left: "90%", size: 1, delay: 1.1 },
    { top: "75%", left: "20%", size: 3, delay: 0.9 },
    { top: "80%", left: "45%", size: 2, delay: 1.7 },
    { top: "70%", left: "75%", size: 1, delay: 2.8 },
    { top: "85%", left: "10%", size: 2, delay: 0.4 },
    { top: "90%", left: "55%", size: 1, delay: 2.1 },
    { top: "95%", left: "85%", size: 2, delay: 1.4 },
    { top: "20%", left: "5%", size: 1, delay: 0.7 },
    { top: "45%", left: "95%", size: 2, delay: 2.6 },
    { top: "12%", left: "70%", size: 1, delay: 1.9 },
    { top: "38%", left: "30%", size: 2, delay: 0.1 },
    { top: "68%", left: "40%", size: 1, delay: 2.3 },
    { top: "82%", left: "70%", size: 2, delay: 1.6 },
    { top: "8%", left: "55%", size: 1, delay: 0.5 },
  ];

  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {/* Deep Ambient Glows */}
      <div className="absolute top-[-10%] left-[20%] h-[600px] w-[600px] rounded-full bg-rose/5 blur-[150px]"></div>
      <div className="absolute bottom-[10%] right-[10%] h-[500px] w-[500px] rounded-full bg-gold/5 blur-[150px]"></div>
      <div className="absolute top-[40%] left-[-10%] h-[400px] w-[400px] rounded-full bg-rose/5 blur-[120px]"></div>

      {/* Twinkling Stars */}
      {stars.map((star, index) => (
        <div
          key={index}
          className="absolute rounded-full bg-white"
          style={{
            top: star.top,
            left: star.left,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animation: `twinkle 3s ease-in-out ${star.delay}s infinite`,
            boxShadow: "0 0 4px rgba(255,255,255,0.8)",
          }}
        ></div>
      ))}
    </div>
  );
}
