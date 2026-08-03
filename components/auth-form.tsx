"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { FirebaseError } from "firebase/app";
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from "firebase/auth";
import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { Loader2, Spade } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/components/auth-provider";
import { auth, db } from "@/lib/firebase";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type AuthMode = "login" | "signup";

const copy = {
  login: {
    title: "Welcome back",
    subtitle: "Log in to your WagerHub dashboard.",
    submit: "Login",
    submitting: "Logging in...",
    switchPrompt: "Don't have an account?",
    switchLabel: "Sign up",
    switchHref: "/signup",
  },
  signup: {
    title: "Create your account",
    subtitle: "Start running leaderboards and bonus hunts in minutes.",
    submit: "Sign Up",
    submitting: "Creating account...",
    switchPrompt: "Already have an account?",
    switchLabel: "Login",
    switchHref: "/login",
  },
} satisfies Record<AuthMode, Record<string, string>>;

function friendlyAuthError(error: unknown) {
  if (error instanceof FirebaseError) {
    switch (error.code) {
      case "auth/email-already-in-use":
        return "That email is already registered. Try logging in instead.";
      case "auth/invalid-credential":
      case "auth/user-not-found":
      case "auth/wrong-password":
        return "Incorrect email or password.";
      case "auth/weak-password":
        return "Password is too weak — use at least 6 characters.";
      case "auth/too-many-requests":
        return "Too many attempts. Please wait a moment and try again.";
      case "auth/network-request-failed":
        return "Network error — check your connection and try again.";
    }
  }
  return "Something went wrong. Please try again.";
}

export function AuthForm({ mode }: { mode: AuthMode }) {
  const router = useRouter();
  const { user, loading } = useAuth();
  const [submitting, setSubmitting] = useState(false);
  const c = copy[mode];

  useEffect(() => {
    if (!loading && user && user.emailVerified && !submitting) router.replace("/");
  }, [loading, user, submitting, router]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const email = String(data.get("email"));
    const password = String(data.get("password"));

    setSubmitting(true);
    try {
      if (mode === "login") {
        const credential = await signInWithEmailAndPassword(auth, email, password);
        if (!credential.user.emailVerified) {
          await signOut(auth);
          toast.error("Email not verified", {
            description: "Check your inbox and click the verification link before logging in.",
          });
          return;
        }
        toast.success("Welcome back!");
        router.push("/");
      } else {
        const username = String(data.get("username")).trim();

        const { user } = await createUserWithEmailAndPassword(auth, email, password);

        await updateProfile(user, { displayName: username });

        await setDoc(doc(db, "users", user.uid), {
          uid: user.uid,
          username,
          email,
          createdAt: serverTimestamp(),
        });

        await sendEmailVerification(user);
        await signOut(auth);

        toast.success("Check your email!", {
          description: `We sent a verification link to ${email}. Click it to activate your account.`,
        });
        router.push("/login");
      }
    } catch (error) {
      toast.error(mode === "login" ? "Login failed" : "Sign up failed", {
        description: friendlyAuthError(error),
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <Link href="/" className="mb-8 flex items-center justify-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary/15 text-primary">
            <Spade className="h-4 w-4 fill-current" />
          </span>
          <span className="text-xl font-bold tracking-tight">
            Wager<span className="text-primary">Hub</span>
          </span>
        </Link>

        <Card className="border-border/80 bg-card/60">
          <CardContent className="p-6 sm:p-8">
            <div className="mb-6 text-center">
              <h1 className="text-2xl font-bold tracking-tight">{c.title}</h1>
              <p className="mt-2 text-sm text-muted-foreground">{c.subtitle}</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === "signup" && (
                <Input name="username" placeholder="Username" required />
              )}
              <Input
                name="email"
                type="email"
                placeholder="you@email.com"
                required
              />
              <Input
                name="password"
                type="password"
                placeholder="Password"
                required
              />
              <Button type="submit" className="w-full" disabled={submitting}>
                {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                {submitting ? c.submitting : c.submit}
              </Button>
            </form>

            <p className="mt-6 text-center text-sm text-muted-foreground">
              {c.switchPrompt}{" "}
              <Link
                href={c.switchHref}
                className="font-semibold text-primary hover:underline"
              >
                {c.switchLabel}
              </Link>
            </p>
          </CardContent>
        </Card>
      </motion.div>
    </main>
  );
}
