import { TypingText } from "../components/TypingText";
import { Terminal } from "lucide-react";

import imgUrl from "../assets/ajay-dhangar.png";

export function HomeSection() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-4 pt-16"
    >
      <div className="max-w-7xl w-full">
        <div className="bg-black/80 border-2 border-green-500 p-8 md:p-12 shadow-[0_0_30px_rgba(0,255,0,0.2)] animate-[pulse_3s_ease-in-out_infinite]">
          <div className="flex items-center gap-3 mb-6">
            <Terminal className="text-green-500" size={32} />
            <span className="text-green-500 font-mono text-sm md:text-base">
              // ROOT_ACCESS_GRANTED
            </span>
          </div>

          <div className="mb-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div className="text-center md:text-left">
                <div className="text-cyan-400 font-mono text-sm mb-2">
                  user@portfolio:~$
                </div>
                <h1 className="text-3xl md:text-5xl lg:text-6xl font-mono font-bold text-green-500 mb-4">
                  <TypingText text="AJAY_DHANGAR" delay={100} />
                </h1>
                <h2 className="text-xl md:text-2xl lg:text-3xl font-mono text-cyan-400 mb-6">
                  Full-Stack Developer & Security Researcher
                </h2>
              </div>

              <div className="mt-6 md:mt-0 flex justify-center">
                <img
                  src={imgUrl}
                  alt="Ajay Dhangar"
                  className="w-32 h-32 md:w-40 md:h-40 lg:w-48 lg:h-48 rounded-lg border-1 border-green-500 object-cover shadow-[0_0_8px_rgba(0,255,0,0.3)]"
                />
              </div>
            </div>
          </div>

          <div className="border-l-2 border-green-500 pl-4 mb-8">
            <p className="font-mono text-gray-300 text-sm md:text-base leading-relaxed">
              Architecting scalable web applications with modern frameworks.
              Exploring security vulnerabilities and best practices. Mission:
              Build secure, high-performance solutions that solve real-world
              problems.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <button
              onClick={() =>
                document
                  .getElementById("projects")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="bg-green-500 text-black px-6 py-3 font-mono font-bold hover:bg-cyan-400 transition-all hover:shadow-[0_0_20px_rgba(0,255,0,0.5)] border-2 border-green-500 hover:border-cyan-400"
            >
              {">"} EXECUTE_SCAN
            </button>
            <button
              onClick={() =>
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="border-2 border-cyan-400 text-cyan-400 px-6 py-3 font-mono font-bold hover:bg-cyan-400 hover:text-black transition-all"
            >
              {">"} ESTABLISH_LINK
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
