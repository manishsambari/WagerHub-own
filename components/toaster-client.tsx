"use client";
import { Toaster } from "sonner";

export default function ToasterClient() {
  return (
    <Toaster
      theme="dark"
      position="bottom-center"
      toastOptions={{
        style: {
          background: "hsl(240 15% 9%)",
          border: "1px solid hsl(240 12% 18%)",
          color: "hsl(220 20% 96%)",
        },
      }}
    />
  );
}
