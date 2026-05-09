import { Space_Grotesk } from "next/font/google";
import { ScaffoldEthAppWithProviders } from "../components/ScaffoldEthAppWithProviders";
import { ThemeProvider } from "../components/ThemeProvider";
// @ts-ignore: CSS imports are handled by Next.js
import "../styles/globals.css";
import { getMetadata } from "../utils/scaffold-eth/getMetadata";
// @ts-ignore: CSS imports are handled by Next.js
import "@rainbow-me/rainbowkit/styles.css";
// @ts-ignore: CSS imports are handled by Next.js
import "@scaffold-ui/components/styles.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata = getMetadata({
  title: "Sorae | Crypto Intelligence Dashboard",
  description: "AI-powered crypto prediction & market intelligence engine",
});

const ScaffoldEthApp = ({ children }: { children: React.ReactNode }) => {
  return (
    <html suppressHydrationWarning className={`${spaceGrotesk.variable} font-space-grotesk`}>
      <body className="bg-black text-white">
        <ThemeProvider enableSystem>
          <ScaffoldEthAppWithProviders>{children}</ScaffoldEthAppWithProviders>
        </ThemeProvider>
      </body>
    </html>
  );
};

export default ScaffoldEthApp;
