import Link from "next/link";
import * as Lucide from "lucide-react";

function DiscordIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.192.372-.291a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.099.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.182 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
  );
}

function TwitterIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M22 5.92c-.66.3-1.37.5-2.12.59a3.7 3.7 0 0 0 1.62-2.04 7.26 7.26 0 0 1-2.34.9 3.63 3.63 0 0 0-6.2 3.31A10.31 10.31 0 0 1 3.15 4.6a3.63 3.63 0 0 0 1.12 4.84c-.54 0-1.05-.17-1.5-.42v.04a3.63 3.63 0 0 0 2.91 3.56c-.28.08-.58.12-.88.12-.21 0-.42-.02-.62-.06a3.64 3.64 0 0 0 3.39 2.52A7.28 7.28 0 0 1 2 18.57 10.28 10.28 0 0 0 7.29 20c6.02 0 9.32-4.98 9.32-9.31v-.42A6.65 6.65 0 0 0 22 5.92z" />
    </svg>
  );
}

function TwitchIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M4 3v14h4v3l3-3h5l4-4V3H4zm13 8h-2v3h-3v-3H9V6h8v5z" />
    </svg>
  );
}

const footerLinks = [
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Support", href: "#support" },
  { label: "Privacy Policy", href: "#" },
];

const socials = [
  { label: "Twitter / X", href: "#", Icon: TwitterIcon },
  { label: "Discord", href: "#", Icon: DiscordIcon },
  { label: "Twitch", href: "#", Icon: TwitchIcon },
];

export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-card/30">
      <div className="container py-12">
        <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
          <div className="flex flex-col items-center gap-2 md:items-start">
            <Link href="#home" className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary/15 text-primary">
                <Lucide.Spade className="h-4 w-4 fill-current" />
              </span>
              <span className="text-lg font-bold tracking-tight">
                Wager<span className="text-primary">Hub</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground">The all-in-one gambling stream companion.</p>
          </div>

          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {footerLinks.map((link) => (
              <Link key={link.label} href={link.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex gap-3">
            {socials.map(({ label, href, Icon }) => (
              <Link
                key={label}
                href={href}
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
              >
                <Icon className="h-4 w-4" />
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-10 border-t border-border/60 pt-6 text-center text-sm text-muted-foreground">© 2026 WagerHub. All rights reserved.</div>
      </div>
    </footer>
  );
}
