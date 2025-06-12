// monopoly-cash-manager/app/waiting-room/page.tsx
"use client"; // Add this line at the top

import React from "react";
import { Heart, Clock } from "lucide-react";

const WaitingRoom: React.FC = () => {
  const gameId = "#1234"; // Example Game ID
  const hostName = "HostName"; // Example Host Name

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-800 via-green-700 to-emerald-900 flex flex-col">
      <div className="flex-1 flex flex-col justify-center items-center px-6 py-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg leading-tight">
            Game ID: {gameId}
          </h1>
          <h2 className="text-xl md:text-2xl font-semibold text-green-100">
            Host: {hostName}
          </h2>
        </div>

        <div className="w-full max-w-sm space-y-4">
          <div className="flex items-center justify-center gap-3 bg-white text-green-800 py-4 px-6 rounded-2xl text-lg font-semibold shadow-xl">
            <Clock size={24} />
            <span>Wait for the game to start</span>
          </div>
        </div>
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

export default WaitingRoom;
