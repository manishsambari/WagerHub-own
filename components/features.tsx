"use client";

import { motion } from "framer-motion";
import {
  Gift,
  MonitorPlay,
  Star,
  Swords,
  Target,
  Trophy,
} from "lucide-react";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const features = [
  {
    icon: Trophy,
    title: "Leaderboards",
    description:
      "Realtime rankings for your viewers. Track wagers and climb the boards live on stream.",
  },
  {
    icon: Target,
    title: "Bonus Hunt Tracker",
    description:
      "Track every slot bonus live — buy-ins, multipliers, and payouts in one clean dashboard.",
  },
  {
    icon: Swords,
    title: "Tournaments",
    description:
      "Run community competitions with brackets, prize pools, and automatic scoring.",
  },
  {
    icon: Gift,
    title: "Raffles",
    description:
      "Reward your loyal viewers with provably fair raffles and instant winner draws.",
  },
  {
    icon: Star,
    title: "Viewer Rewards",
    description:
      "A points system for engagement. Let viewers earn, redeem, and stay hooked.",
  },
  {
    icon: MonitorPlay,
    title: "Stream Overlay",
    description:
      "OBS-ready widgets that drop straight into your scenes. Zero setup headaches.",
  },
];

export function Features() {
  return (
    <section id="features" className="relative py-24 sm:py-32">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Everything your stream needs
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Purpose-built tools for gambling streamers and their communities.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: (i % 3) * 0.1 }}
            >
              <Card className="card-glow h-full border-border/80 bg-card/60">
                <CardHeader>
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/25">
                    <feature.icon className="h-5 w-5" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                  <CardDescription className="text-sm leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
