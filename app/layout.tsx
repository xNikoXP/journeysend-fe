import type { Metadata } from "next";
import { Geist, Geist_Mono, Lilita_One } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const lilitaOne = Lilita_One({
  weight: "400",
});

export const metadata: Metadata = {
  title: "Journey's End",
  description: "New site dedicated to telling you the latest Geopolitical news",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  let buttonStyle = "text-[1.5em] h-[1.5em] w-[7em] cursor-pointer";
  let hoverStyle = "hover:bg-gray-200";
  let activateStyle = "active:bg-gray-300";

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <h1 className="text-[3.5em] text-center font-black py-[2dvh]">
          Journey's End
        </h1>
        <header className="flex flex-row justify-center mb-[10dvh]">
          <nav className="border-b w-[70%]">
            <ul className="flex flex-row justify-center">
              <button className={`${buttonStyle} ${hoverStyle} ${activateStyle}`}>Home</button>
              <button className={`${buttonStyle} ${hoverStyle} ${activateStyle}`}>World</button>
              <button className={`${buttonStyle} ${hoverStyle} ${activateStyle}`}>Military</button>
              <button className={`${buttonStyle} ${hoverStyle} ${activateStyle}`}>Diplomacy</button>
              <button className={`${buttonStyle} ${hoverStyle} ${activateStyle}`}>Trade</button>
              <button className={`${buttonStyle} ${hoverStyle} ${activateStyle}`}>Games</button>
            </ul>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
