import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import TargetCursor from "../components/shared/TargetCursor";
import LenisProvider from "../components/shared/LenisProvider";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"] });

export const metadata = {
  title: "Althafino | Data Scientist & ML Engineer",
  description: "This is my portfolio website built with Next.js.",
  icons: {
    icon: "Logoku.svg",
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={jakarta.className}>
        <TargetCursor />
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}