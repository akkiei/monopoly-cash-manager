import React from "react";
import { Play, Plus, Heart } from "lucide-react";
import Link from "next/link";

const Homepage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-800 via-green-700 to-emerald-900 flex flex-col animate-gradient">
      <div className="flex-1 flex flex-col justify-center items-center px-6 py-8">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 drop-shadow-lg leading-tight tracking-wide">
            MONOPOLY
          </h1>
          <h2 className="text-lg md:text-2xl font-medium text-yellow-300 tracking-wide">
            Your friendly cash manager for Monopoly games
          </h2>
        </div>

        {/* Action Buttons */}
        <div className="w-full max-w-md space-y-6 flex flex-col gap-0">
          <Link href="/create-room">
            <button className="w-full flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white py-4 px-6 rounded-xl text-lg font-semibold transition-transform transform hover:scale-105 shadow-lg">
              <Plus size={24} />
              Create Game
            </button>
          </Link>
          <Link href="/join-room">
            <button className="w-full flex items-center justify-center gap-3 bg-green-600 hover:bg-green-700 active:bg-green-800 text-white py-4 px-6 rounded-xl text-lg font-semibold transition-transform transform hover:scale-105 shadow-lg">
              <Play size={24} />
              Join Game
            </button>
          </Link>
        </div>

        {/* Description */}
        <p className="text-yellow-200 text-center mt-10 text-sm max-w-xs leading-relaxed">
          <b>Create Game</b> to start a new server, or <br /> <b>Join Game</b>{" "}
          to join an existing game.
        </p>
      </div>

      {/* Footer Section */}
      <footer className="text-center py-6 px-6">
        <div className="flex items-center justify-center gap-2 text-yellow-200">
          <span>Made with</span>
          <Heart size={16} className="text-red-400 fill-current" />
          <span>
            by <span className="font-semibold text-white">Akkiei</span>
          </span>
        </div>
      </footer>
    </div>
  );
};

export default Homepage;
