
/**
 * @author John Kamiru Mwangi
 * @date Oct 27 2025
 * @purpose This app helps me easily track and use online tools for faster navigation and coding.
 * @content Cheat-sheets for Next.js, React, must-use VS Code extensions, and React Native (Expo).
 */

import { HyperText } from "@/components/ui/hyper-text";
import { TypingAnimation } from "@/components/ui/typing-animation";

export function Component() {
  return (
    <TypingAnimation
      words={["Fast typing", "Slow delete"]}
      typeSpeed={50}
      deleteSpeed={150}
      pauseDelay={2000}
      loop
    />
  )
}

import {
  LocateIcon,
  BriefcaseIcon,
  FacebookIcon,
  GithubIcon,
  Linkedin,
  Instagram,
  DownloadCloudIcon,
  ArrowRight,
} from "lucide-react";
import Image from "next/image";

function Page() {
  return (
    <div className="min-h-screen bg-linear-to-r from-black via-emerald-900 to-green-800 flex flex-col md:flex-row items-center justify-between px-8 md:px-20 py-16 text-white">
      
      {/* Left Section */}
      <div className="flex flex-col gap-5 max-w-xl">
        
        <HyperText>Hi, I'm John Kamiru Mwangi</HyperText>
        <p className="text-xl font-semibold text-green-300">
           <TypingAnimation
      words={["Frontend Software Engineer @ Digisoft Limited", "Full Stack Moonlighter!!"]}
      typeSpeed={50}
      deleteSpeed={150}
      pauseDelay={2000}
      loop
    />
      
        </p>

        <p className="text-white/80 leading-relaxed">
          I’m passionate about <span className="text-green-400 font-medium">developing solutions</span> 
          to real-world problems using modern web technologies.  
          I specialize in crafting interactive, scalable, and efficient user interfaces 
          with <span className="text-green-300">React</span>, <span className="text-green-300">Next.js</span>, 
          and <span className="text-green-300">TypeScript</span>.
        </p>

        <div className="flex flex-wrap gap-6 text-white/90">
          <div className="flex items-center gap-2">
            <LocateIcon size={18} />
            <span>Nairobi, Kenya</span>
          </div>
          <div className="flex items-center gap-2">
            <BriefcaseIcon size={18} />
            <span>Available Now</span>
          </div>
        </div>

        <div className="flex gap-4 mt-4">
          <button className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg transition">
            <ArrowRight />
            <span>Hire Me</span>
          </button>
          <button className="flex items-center gap-2 border border-green-500 hover:bg-green-700 px-5 py-2 rounded-lg transition">
            <DownloadCloudIcon />
            <span>Download CV</span>
          </button>
        </div>

        <div className="flex items-center gap-4 mt-6">
          <p className="text-sm uppercase tracking-wider text-white/70">Follow Me</p>
          <div className="flex gap-4 text-green-300">
            <FacebookIcon className="hover:text-white cursor-pointer" />
            <GithubIcon className="hover:text-white cursor-pointer" />
            <Linkedin className="hover:text-white cursor-pointer" />
            <Instagram className="hover:text-white cursor-pointer" />
          </div>
        </div>
      </div>

      {/* Right Section (Image) */}
      <div className="mt-10 md:mt-0">
        <Image
          src="https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=800&q=80"
          alt="John Kamiru coding"
          width={400}
          height={400}
          className="rounded-2xl shadow-2xl border border-white/10 object-cover"
        />
      </div>
    </div>
  );
}

export default Page;
