// monopoly-cash-manager/app/room/page.tsx
"use client"; // Add this line at the top

import Link from "next/link";
import React, { useState } from "react";
import { FaUsers, FaGamepad } from "react-icons/fa"; // Import icons from react-icons

const CreateRoom: React.FC = () => {
  const [gameId] = useState("#123456"); // Example Game ID
  const [players] = useState(["Player1", "Player2", "Player3"]); // Example list of players

  const handleStartGame = () => {
    // Handle start game logic here
    console.log("Game Started");
  };

  return (
    <div className="bg-gradient-to-br from-green-800 via-green-700 to-emerald-900 flex flex-col items-center justify-center min-h-screen p-4">
      <div className="w-[90vw] h-[90vh] max-w-md p-5 bg-white rounded-lg shadow-md border border-white flex flex-col">
        <h1 className="text-xl font-bold mb-4 text-center">
          🎮 Game ID: {gameId}
        </h1>
        <div className="mt-10">
          <h2 className="text-lg font-bold mb-4 flex items-center">
            <FaUsers className="mr-2" /> Players in Lobby:
          </h2>
          <ul className="mb-4 flex-grow">
            {players.map((player, index) => (
              <li key={index} className="mb-2 flex items-center">
                👤 {player}
              </li>
            ))}
          </ul>
        </div>
        <Link href="/game" className="mb-4">
          <button
            onClick={handleStartGame}
            className="p-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 w-full flex items-center justify-center mt-auto"
          >
            <FaGamepad className="mr-2" /> Start Game
          </button>
        </Link>
      </div>
    </div>
  );
};

export default CreateRoom;
