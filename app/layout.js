import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ProfileProvider from "./core/provider/ProfileProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Poritfolio",
  description: "Portifolio",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="h-screen flex flex-col">
        <ProfileProvider>
          <div className="flex flex-row">
          {children}
          </div>
        </ProfileProvider>
      </body>
    </html>
  );
}
