import React, { useEffect, useRef } from "react";
// import { gsap } from "gsap";

const Aboutus = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    // gsap.fromTo(
    //   sectionRef.current,
    //   { opacity: 0, y: 40 },
    //   { opacity: 1, y: 0, duration: 1.2, ease: "power3.out" }
    // );
  }, []);

  return (
    <section
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-purple-900 to-black px-6 py-16"
    >
      <title>Game Hub - About</title>

      {/* Glass effect container */}
      <div className="max-w-3xl text-center bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl shadow-2xl p-10 text-gray-100">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-indigo-400 mb-6">
          About <span className="text-pink-400">Game Hub</span>
        </h1>
        <p className="text-lg leading-relaxed text-gray-300">
          Welcome to <span className="text-indigo-400 font-semibold">Game Hub</span> — 
          your one-stop destination for discovering the most exciting and trending games worldwide. 
          Our mission is to bring gamers together, helping you explore new adventures, 
          learn about your favorite developers, and experience the thrill of gaming like never before.
        </p>

        <p className="mt-5 text-lg leading-relaxed text-gray-300">
          Whether you’re a casual player or a hardcore gamer, Game Hub provides 
          reviews, ratings, and download links for all your favorite titles. 
          We’re passionate about gaming — and we built this platform for players just like you.
        </p>

        <div className="mt-10">
          <p className="text-sm text-gray-400">🎮 Stay connected. Stay gaming.</p>
        </div>
      </div>
    </section>
  );
};

export default Aboutus;
