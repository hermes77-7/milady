"use client";

import { motion } from "framer-motion";
import { Heart, Moon, Star } from "lucide-react";
import Link from "next/link";

// Animation variants
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" as const }, 
  },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.3 },
  },
};

export default function Home() {
  return (
    <main className="relative min-h-screen w-full overflow-hidden font-sans">
      {/* Ambient Background Glows */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[20%] h-[500px] w-[500px] rounded-full bg-rose/10 blur-[120px]"></div>
        <div className="absolute bottom-[10%] right-[10%] h-[400px] w-[400px] rounded-full bg-gold/10 blur-[120px]"></div>
      </div>

      <section className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          <motion.div variants={fadeUp} className="mb-6">
            <Moon className="text-rose animate-float" size={40} />
          </motion.div>

          <motion.p
            variants={fadeUp}
            className="text-sm uppercase tracking-[0.3em] text-rose/80 mb-4"
          >
            Our little corner of the internet
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="font-serif text-5xl md:text-8xl font-bold leading-tight text-white"
          >
            For <span className="text-gradient-gold italic">You Milady</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-8 max-w-xl font-light text-white/70 md:text-lg"
          >
            I built this for you. Not because it&apos;s a grand gesture, but
            because sometimes my words get caught in my throat, and I want you
            to have something permanent. Something that proves I see you, I love
            you, and I am trying.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-10">
            <Link
              href="/choose"
              className="group relative inline-flex items-center gap-2 rounded-full border border-gold/50 px-8 py-3 text-sm uppercase tracking-widest text-gold transition-colors hover:bg-gold hover:text-midnight"
            >
              Explore my heart
              <Heart
                size={16}
                className="transition-transform group-hover:scale-110"
              />
            </Link>
          </motion.div>
        </motion.div>
      </section>

      <section
        id="letter"
        className="relative z-10 flex min-h-screen items-center justify-center px-6 py-20"
      >
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={stagger}
          className="max-w-3xl rounded-2xl border border-white/5 bg-charcoal/40 p-8 backdrop-blur-sm md:p-12"
        >
          <motion.h2
            variants={fadeUp}
            className="font-serif text-3xl md:text-5xl font-semibold text-white mb-8 text-center"
          >
            For the times I fell short
          </motion.h2>

          <motion.div
            variants={fadeUp}
            className="space-y-6 text-white/80 font-light leading-relaxed md:text-lg"
          >
            <p>
              I&apos;ve thought about us. About the moments where I could have
              done better. The times I was distracted, the times I didn&apos;t
              listen closely enough, or the days I let my own noise overshadow
              your radiance.
            </p>

            <p className="text-gold font-normal">
              This is my way of saying I&apos;m sorry. Not just with words, but
              with action. I am learning how to love you the way you want or
              rather the way you deserve to be loved, passionately,
              intentionally, and without reservation.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* PROMISES / OATHS SECTION */}
      <section className="relative z-10 flex min-h-screen items-center justify-center px-6 py-20">
        <div className="w-full max-w-5xl">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="font-serif text-3xl md:text-5xl font-semibold text-center text-white mb-16"
          >
            My Oaths to you
          </motion.h2>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 gap-8 md:grid-cols-3"
          >
            {/* Card 1 */}
            <motion.div
              variants={fadeUp}
              className="rounded-2xl border border-white/10 bg-charcoal/30 p-8 text-center transition-transform hover:scale-105 hover:border-rose/30"
            >
              <Star className="mx-auto mb-4 text-rose" size={32} />
              <h3 className="font-serif text-2xl text-gold mb-3">Presence</h3>
              <p className="text-white/60 font-light text-sm">
                To drop all the excuses, to look in your eyes, and to be truly
                there. You will never have to ask for my investment again.
              </p>
            </motion.div>

            {/* Card 2 */}
            <motion.div
              variants={fadeUp}
              className="rounded-2xl border border-white/10 bg-charcoal/30 p-8 text-center transition-transform hover:scale-105 hover:border-rose/30"
            >
              <Heart className="mx-auto mb-4 text-rose" size={32} />
              <h3 className="font-serif text-2xl text-gold mb-3">Effort</h3>
              <p className="text-white/60 font-light text-sm">
                To never let us become a routine. I will plan the dates, I will
                send the texts, I will remind you that you are desired. I will
                do all it takes to keep you happy
              </p>
            </motion.div>

            {/* Card 3 */}
            <motion.div
              variants={fadeUp}
              className="rounded-2xl border border-white/10 bg-charcoal/30 p-8 text-center transition-transform hover:scale-105 hover:border-rose/30"
            >
              <Moon className="mx-auto mb-4 text-rose" size={32} />
              <h3 className="font-serif text-2xl text-gold mb-3">Growth</h3>
              <p className="text-white/60 font-light text-sm">
                To be a man you can be proud of. I will work on my flaws, not
                just for me, but because you deserve a partner who is up to par
                with your grandeur.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* FINAL CLOSING SECTION */}
      <section className="relative z-10 flex min-h-[80vh] items-center justify-center px-6 py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: "easeOut" }} // <-- Inline transition doesn't strictly need 'as const' but it's good practice
          className="text-center"
        >
          <div className="mb-8 flex justify-center">
            <Heart
              className="text-rose animate-pulse"
              size={48}
              fill="#e5a0a0"
            />
          </div>
          <h2 className="font-serif text-4xl md:text-7xl text-white mb-6">
            You are my{" "}
            <span className="text-gradient-gold italic">Everything</span>
          </h2>
          <p className="max-w-xl mx-auto text-white/60 font-light md:text-lg">
            Thank you for your patience. Thank you for staying. Thank you for
            being the best thing that ever happened to me. I love you, Daniella.
          </p>
          <p className="mt-12 text-xs uppercase tracking-[0.3em] text-white/30">
            Forever Yours, Pride
          </p>
        </motion.div>
      </section>
    </main>
  );
}
