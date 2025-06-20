import React from "react";
import { Play, Plus, Heart } from "lucide-react";
import Link from "next/link";
import Image from "next/image"; // Import Image from next/image
const Homepage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-800 via-green-700 to-emerald-900 flex flex-col animate-gradient">
      <div className="flex-1 flex flex-col justify-center items-center px-6 py-8 min-h-screen bg-gradient-to-br from-green-800 via-green-700 to-em">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-4">
            <Image
              src="/image.png" // Replace with the actual path to your image
              alt="Monopoly Icon"
              width={100}
              height={100}
              className="mb-4 align-center"
              priority
            />
          </div>
          <h1 className="text-4xl md:text-7xl font-extrabold text-white mb-6 drop-shadow-lg leading-tight tracking-wide">
            Monop' Money
          </h1>
          <h2 className="text-md md:text-2xl font-medium text-yellow-300 tracking-wide">
            Manage Your Monopoly Finances
          </h2>
        </div>

        {/* Action Buttons */}
        <div className="w-full max-w-md space-y-6 flex flex-col gap-0">
          <Link href="/create-room">
            <button className="w-full flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white py-4 px-6 rounded-xl text-lg font-semibold transition-transform transform hover:scale-105 shadow-lg">
              <Plus size={24} />
              Start Game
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
          <b>Start Game</b> to create a new game <br />
          or <br />
          <b>Join Game</b> to connect with an existing game
        </p>
      </div>

      {/* Footer Section */}
      <footer className="text-center py-6 px-6 border-t border-green-700">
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
