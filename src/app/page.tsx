"use client";

import Image from "next/image";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-gradient-to-tr from-indigo-900 via-black to-rose-900 text-white flex items-center justify-center overflow-hidden">
      {/* Floating animated background blobs */}
      <div className="absolute w-72 h-72 bg-pink-500 opacity-30 rounded-full mix-blend-multiply filter blur-3xl animate-blob top-10 left-10"></div>
      <div className="absolute w-96 h-96 bg-cyan-500 opacity-30 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000 top-40 right-20"></div>
      <div className="absolute w-72 h-72 bg-purple-500 opacity-30 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000 bottom-10 left-1/3"></div>

      {/* Content Card */}
      <div className="z-10 max-w-xl p-10 rounded-3xl bg-white/10 backdrop-blur-xl shadow-lg border border-white/20 text-center animate-fade-in-up">
        <div className="flex justify-center mb-6">
          <Image
            src="/next.svg"
            alt="Next.js Logo"
            width={100}
            height={100}
            className="dark:invert"
          />
        </div>

        <h1 className="text-4xl font-bold text-white mb-4">
          Hello, I&apos;m sss
 <span className="text-teal-300">Pavithra</span>
        </h1>
        <p className="text-lg text-gray-200 mb-6">
          A passionate <span className="text-pink-400">Web Developer</span> building responsive and modern websites.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#projects"
            className="bg-gradient-to-r from-pink-500 to-indigo-500 text-white px-6 py-3 rounded-full hover:scale-105 transition transform duration-300 shadow-lg"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="border-2 border-pink-400 text-pink-400 px-6 py-3 rounded-full hover:bg-pink-500 hover:text-white transition duration-300"
          >
            Contact Me
          </a>
        </div>

        {/* Social Icons */}
        <div className="flex justify-center gap-6 mt-8 text-2xl">
          <a href="#" className="hover:text-pink-400 transition">
            🐱 GitHub
          </a>
          <a href="#" className="hover:text-teal-400 transition">
            💼 LinkedIn
          </a>
          <a href="#" className="hover:text-yellow-400 transition">
            ✉️ Email
          </a>
        </div>
      </div>

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes blob {
          0%,
          100% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -20px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }

        .animate-fade-in-up {
          animation: fade-in-up 1s ease-out both;
        }

        .animate-blob {
          animation: blob 8s infinite;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }

        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}
