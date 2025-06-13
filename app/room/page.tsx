"use client";

import {
  getGameRoomByRoomId,
  getPlayersInLobby,
  updateGameStatus,
} from "@/api/createGame";
import React, { useEffect, useState } from "react";
import { FaUsers, FaGamepad } from "react-icons/fa";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/utils/supabase/client";

export interface IGameData {
  id: number;
  host_name: string;
  starting_money: number;
  unique_game_id: string;
}

export interface IPlayer {
  id: number;
  name: string;
  game_id: number;
  color: string;
  balance: number;
  is_host: boolean;
  is_active: boolean;
}

const CreateRoom: React.FC = () => {
  const searchParams = useSearchParams();
  const gameIdFromParams = searchParams.get("gameId");
  const hostName = searchParams.get("hostName") || "HostName";
  const startingCash = searchParams.get("startingCash") || "1500";
  const playerName = searchParams.get("playerName") || "Player";
  const playerId = searchParams.get("playerId") || "1";
  const [gameId, setGameId] = useState("");
  const [gameData, setGameData] = useState<IGameData>();
  const [playersInLobby, setPlayersInLobby] = useState<IPlayer[]>([]);

  const router = useRouter();

  const handleStartGame = async () => {
    // update game status to true
    if (!gameData?.id) {
      console.error("Game Data ID is undefined, cannot start game.");
      return;
    }
    if (await updateGameStatus(gameData.id))
      router.push(
        "/game" +
          "?gameId=" +
          gameIdFromParams +
          "&hostName=" +
          hostName +
          "&startingCash=" +
          startingCash +
          "&playerName=" +
          playerName +
          "&playerId=" +
          playerId
      );
  };

  const fetchPlayersInLobby = async () => {
    if (!gameData?.id) {
      console.log("Game Data ID is undefined, cannot fetch players.");
      return;
    }

    console.log("Fetching players in lobby for game ID:", gameData.id);
    const players = await getPlayersInLobby(gameData.id);
    setPlayersInLobby(players);
  };

  useEffect(() => {
    const fetchGameDataAndSubscribe = async () => {
      // Initialize Supabase subscription
      if (gameData?.id) {
        const supabase = createClient();
        let channel: any;

        console.log("Subscribing to players-in-lobby channel...");
        channel = supabase
          .channel("players-in-lobby")
          .on(
            "postgres_changes",
            {
              event: "*",
              schema: "public",
              table: "player",
              filter: `game_id=eq.${gameData?.id}`,
            },
            (players: any) => {
              console.log("Players changed:", players);
              fetchPlayersInLobby();
            }
          )
          .subscribe((status, err) => {
            if (status === "SUBSCRIBED") {
              console.log("Subscription successful");
            } else {
              console.error("Subscription error:", err);
            }
          });

        console.log("Subscription initialized:", channel);

        return () => {
          if (channel) {
            console.log("Removing Supabase channel...");
            supabase.removeChannel(channel);
          }
        };
      }
    };

    fetchGameDataAndSubscribe();
  }, [gameData?.id]);

  useEffect(() => {
    fetchPlayersInLobby();
  }, [gameData?.id]);

  const initialSetup = async () => {
    const storedGameId = localStorage.getItem("gameId");
    if (!storedGameId) {
      throw new Error("Game ID not found in localStorage");
    }
    console.log("Game ID from localStorage:", storedGameId);
    setGameId(storedGameId);

    const data = await getGameRoomByRoomId(storedGameId);
    console.log("Game Data fetched:", data);
    setGameData(data);
  };

  useEffect(() => {
    initialSetup();
  }, []);

  return (
    <div className="bg-gradient-to-br from-green-800 via-green-700 to-emerald-900 flex flex-col items-center justify-center min-h-screen p-4">
      <div className="w-[90vw] h-[90vh] max-w-md p-5 bg-white rounded-lg shadow-md border border-white flex flex-col">
        <h1 className="text-xl font-bold mb-4 text-center">
          🎮 Game ID: #{gameId}
        </h1>
        <div className="mt-10">
          <h2 className="text-lg font-bold mb-4 flex items-center">
            <FaUsers className="mr-2" /> Players in Lobby:
          </h2>
          <ul className="mb-4 flex-grow">
            {playersInLobby.length > 0 ? (
              playersInLobby.map((player, index) => (
                <li
                  key={index}
                  className={`mb-2 flex items-center capitalize text-${player.color}`}
                >
                  👤 &nbsp;{player.name} &nbsp;&nbsp;
                  <span
                    style={{
                      backgroundColor: player.color,
                      padding: "4px",
                      borderRadius: "50%",
                    }}
                  />
                </li>
              ))
            ) : (
              <li className="mb-2 flex items-center">
                Waiting for players to join ...
              </li>
            )}
          </ul>
        </div>
        <button
          onClick={handleStartGame}
          className="p-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 w-full flex items-center justify-center mt-auto"
        >
          <FaGamepad className="mr-2" /> Start Game
        </button>
      </div>
    </div>
  );
};

export default CreateRoom;
