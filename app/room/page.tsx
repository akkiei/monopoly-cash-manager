"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { FaUsers, FaGamepad } from "react-icons/fa";
import { WifiHigh, WifiOff, Copy, Gamepad2 } from "lucide-react";

const CreateRoomContent: React.FC = () => {
  const searchParams = useSearchParams();
  const gameIdFromParams = searchParams.get("gameId");
  const hostName = searchParams.get("hostName") || "HostName";
  const startingCash = searchParams.get("startingCash") || "1500";
  const playerName = searchParams.get("playerName") || "Player";
  const playerId = searchParams.get("playerId") || "1";
  const bankId = searchParams.get("bankId");

  const [storedGameId, setStoredGameId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const router = useRouter();
  const updateGameStatus = useMutation(api.functions.game.updateGameStatus);

  const gameData = useQuery(
    api.functions.game.getGameByUniqueId,
    storedGameId ? { uniqueGameId: storedGameId } : "skip"
  );
  const playersInLobby = useQuery(
    api.functions.player.listActive,
    gameData?._id ? { gameId: gameData._id } : "skip"
  );

  useEffect(() => {
    const localGameId = localStorage.getItem("uniqueGameId");
    if (!localGameId) {
      console.error("Game ID not found in localStorage");
      return;
    }
    setStoredGameId(localGameId);
  }, []);

  const handleStartGame = async () => {
    if (!gameData?._id) {
      console.error("Game Data ID is undefined, cannot start game.");
      return;
    }
    await updateGameStatus({ gameId: gameData._id });
    router.push(
      `/game?gameId=${gameIdFromParams}&hostName=${hostName}&startingCash=${startingCash}&playerName=${playerName}&playerId=${playerId}&bankId=${bankId}`
    );
  };

  const getRandomAvatar = ({ name = "", color = "" }) => (
    <div
      style={{
        backgroundColor: color,
        width: "30px",
        height: "30px",
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#fff",
        fontSize: "20px",
      }}
    >
      {name.charAt(0).toUpperCase()}
    </div>
  );

  const handleCopy = () => {
    navigator.clipboard.writeText(storedGameId || "");
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="bg-gradient-to-br from-green-800 via-green-700 to-emerald-900 flex flex-col items-center justify-center min-h-screen p-4 animate-gradient">
      <div className="w-[90vw] h-[90vh] max-w-md p-5 rounded-lg shadow-lg flex flex-col bg-green-800 border-1 border-green-700">
        <div className="flex flex-col items-center mb-8">
          <span className="uppercase text-sm tracking-widest text-green-200 mb-2 flex items-center flex-direction-row space-between">
            <>
              Game Code &nbsp; <Gamepad2 />
            </>
          </span>
          <div className="flex items-center gap-2 bg-white/90 px-6 py-3 rounded-xl shadow-inner">
            <span className="text-2xl md:text-3xl font-mono font-bold text-green-800 tracking-widest select-all">
              {storedGameId || "...."}
            </span>
            <button
              onClick={handleCopy}
              className="ml-2 p-1 rounded hover:bg-green-100 transition"
              aria-label="Copy game code"
              type="button"
            >
              <Copy size={18} className="text-green-700" />
            </button>
            {copied && (
              <span className="ml-2 text-xs text-green-700 font-semibold animate-pulse">
                Copied!
              </span>
            )}
          </div>
        </div>
        <div className="mt-10">
          <h2 className="text-lg font-bold mb-4 flex items-center text-white">
            <FaUsers size={30} className="mr-2" /> Players in Lobby:
          </h2>
          <ul className="mb-4 flex-grow">
            {playersInLobby && playersInLobby.length > 0 ? (
              playersInLobby.map((player, index) => (
                <li
                  key={index}
                  className={`mb-4 flex items-center capitalize text-lg ${
                    player.isActive || player.isHost || player.isBanker
                      ? "text-white"
                      : "text-gray-400"
                  }`}
                >
                  {getRandomAvatar(player)}
                  <span className="ml-3 flex items-center gap-2">
                    {player.name}
                    {player.isActive || player.isHost || player.isBanker ? (
                      <WifiHigh size={16} className="text-green-500" />
                    ) : (
                      <WifiOff size={16} className="text-red-500" />
                    )}
                  </span>
                </li>
              ))
            ) : (
              <li className="mb-2 flex items-center text-gray-300">
                Waiting for players to join ...
              </li>
            )}
          </ul>
        </div>
        <button
          onClick={handleStartGame}
          className="p-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 w-full flex items-center justify-center mt-auto shadow-md transition duration-300 ease-in-out transform hover:scale-105"
        >
          <FaGamepad className="mr-2" /> Start Game
        </button>
      </div>
    </div>
  );
};

const CreateRoom: React.FC = () => (
  <Suspense fallback={<div>Loading...</div>}>
    <CreateRoomContent />
  </Suspense>
);

export default CreateRoom;
