"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Club, Diamond, Heart, Spade, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const suits = [
  { Icon: Spade, color: "text-emerald-400", rotate: -24, x: -54 },
  { Icon: Heart, color: "text-rose-400", rotate: -8, x: -18 },
  { Icon: Diamond, color: "text-amber-400", rotate: 8, x: 18 },
  { Icon: Club, color: "text-violet-400", rotate: 24, x: 54 },
];

const particles = [
  { left: "8%", top: "22%", size: 5, delay: 0 },
  { left: "16%", top: "68%", size: 4, delay: 1.2 },
  { left: "28%", top: "34%", size: 3, delay: 2.4 },
  { left: "42%", top: "78%", size: 5, delay: 0.6 },
  { left: "58%", top: "18%", size: 4, delay: 1.8 },
  { left: "70%", top: "62%", size: 3, delay: 3 },
  { left: "82%", top: "30%", size: 5, delay: 0.9 },
  { left: "90%", top: "70%", size: 4, delay: 2.1 },
];

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden pt-16"
    >
      {/* gradient glow background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[-20%] h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-primary/10 blur-[140px] animate-pulse-glow" />
        <div className="absolute bottom-[-30%] left-[10%] h-[400px] w-[500px] rounded-full bg-accent/10 blur-[120px] animate-pulse-glow" />
        <div className="absolute bottom-[-20%] right-[5%] h-[350px] w-[450px] rounded-full bg-gold/5 blur-[120px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,hsl(var(--background))_85%)]" />
      </div>

      {/* floating particles */}
      {particles.map((p, i) => (
        <motion.span
          key={i}
          className="pointer-events-none absolute rounded-full bg-primary/50"
          style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
          animate={{ y: [0, -30, 0], opacity: [0.2, 0.8, 0.2] }}
          transition={{
            duration: 7,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      <div className="container relative z-10 py-24 text-center">
        {/* fanned card suits */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-10 flex justify-center"
        >
          <div className="relative h-20 w-48">
            {suits.map(({ Icon, color, rotate, x }, i) => (
              <motion.div
                key={i}
                className="absolute left-1/2 top-1/2 flex h-16 w-12 items-center justify-center rounded-lg border border-border bg-card shadow-xl"
                initial={{ rotate: 0, x: "-50%", y: "-50%", opacity: 0 }}
                animate={{
                  rotate,
                  x: `calc(-50% + ${x}px)`,
                  y: "-50%",
                  opacity: 1,
                }}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
              >
                <Icon className={`h-6 w-6 fill-current ${color}`} />
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary">
            <Sparkles className="h-3.5 w-3.5" />
            The all-in-one stream companion
          </div>

          <h1 className="mx-auto max-w-4xl text-balance text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
            Supercharge your <span className="text-gradient">gambling stream</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-balance text-lg text-muted-foreground sm:text-xl">
            Leaderboards, bonus hunts, tournaments, raffles, and viewer rewards
            — all in one platform.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" className="w-full sm:w-auto" asChild>
              <Link href="/signup">Start Free Trial</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto"
              asChild
            >
              <Link href="#features">See Features</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
