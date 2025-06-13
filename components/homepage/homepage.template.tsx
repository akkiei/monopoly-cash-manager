import React from "react";
import { Play, Plus, Heart } from "lucide-react";
import Link from "next/link";

const Homepage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-800 via-green-700 to-emerald-900 flex flex-col">
      <div className="flex-1 flex flex-col justify-center items-center px-6 py-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg leading-tight">
            MONOPOLY
          </h1>
          <h2 className="text-xl md:text-2xl font-semibold text-green-100">
            Your friendly cash manager for Monopoly games
          </h2>
        </div>

        <div className="w-full max-w-sm space-y-4">
          <Link href="/create-room" className="mr-4">
            <button className="w-full flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white py-4 px-6 rounded-2xl text-lg font-semibold transition-all transform active:scale-95 shadow-xl">
              <Plus size={24} />
              Create Game
            </button>
          </Link>
          <Link href="/join-room" className="mr-4">
            <button className="w-full flex items-center justify-center gap-3 bg-green-600 hover:bg-green-700 active:bg-green-800 text-white py-4 px-6 rounded-2xl text-lg font-semibold transition-all transform active:scale-95 shadow-xl">
              <Play size={24} />
              Join Game
            </button>
          </Link>
        </div>

        <p className="text-green-200 text-center mt-8 text-sm max-w-xs">
          <b>Create Game</b> to start a new server, or <br /> <b>Join Game</b> to join an
          existing game.
        </p>
      </div>

      <footer className="text-center py-6 px-6">
        <div className="flex items-center justify-center gap-2 text-green-200">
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
