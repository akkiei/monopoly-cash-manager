import { getPlayersInGame } from "@/api/createGame";
import { IPlayer } from "@/app/room/page";
import { createClient } from "@/utils/supabase/client";
import React, { useEffect, useState, useCallback } from "react";
import { RealtimeChannel } from "@supabase/supabase-js";

const PlayerList: React.FC<{
  gameId: number | null;
  bankId: number | null;
}> = ({ gameId, bankId }) => {
  const [channel, setChannel] = useState<RealtimeChannel | null>(null);
  const [players, setPlayers] = useState<IPlayer[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updatePlayerList = useCallback(async () => {
    if (!gameId) {
      setPlayers([]);
      return;
    }

    try {
      setIsLoading(true);
      setError(null);
      console.log(`Fetching players for game ${gameId}...`);
      const updatedPlayers = await getPlayersInGame(gameId);
      setPlayers(updatedPlayers || []);
      console.log(`Found ${updatedPlayers?.length || 0} players`);
    } catch (error) {
      console.error("Error updating player list:", error);
      setError("Failed to load players");
      setPlayers([]);
    } finally {
      setIsLoading(false);
    }
  }, [gameId]);

  useEffect(() => {
    let currentChannel: RealtimeChannel | null = null;

    const setupRealtimeSubscription = async () => {
      // Clean up existing channel
      if (channel) {
        console.log("Cleaning up existing channel...");
        await channel.unsubscribe();
        setChannel(null);
      }

      if (!gameId || typeof gameId !== "number") {
        console.log("No valid gameId, skipping subscription");
        return;
      }

      try {
        const supabase = createClient();
        console.log(`Setting up realtime subscription for game ${gameId}...`);

        currentChannel = supabase
          .channel(`players-game-${gameId}-${Date.now()}`) // Add timestamp to ensure unique channel
          .on(
            "postgres_changes",
            {
              event: "*", // Listen to all events (INSERT, UPDATE, DELETE)
              schema: "public",
              table: "player",
              filter: `game_id=eq.${gameId}`,
            },
            async (payload) => {
              console.log(
                "Player data changed:",
                payload.eventType,
                payload.new || payload.old
              );
              // Add a small delay to ensure database consistency
              setTimeout(() => {
                updatePlayerList();
              }, 100);
            }
          )
          .subscribe((status, error) => {
            console.log(`Subscription status: ${status}`);
            if (status === "SUBSCRIBED") {
              console.log("Successfully subscribed to player updates");
            } else if (status === "CHANNEL_ERROR") {
              console.error("Channel subscription error:", error);
              setError("Real-time updates unavailable");
              setTimeout(() => {
                console.log("Retrying subscription...");
                setError("retrying...");

                setupRealtimeSubscription();
              }, 2000);
            } else if (status === "TIMED_OUT") {
              console.error("Channel subscription timed out");
              setError("Connection timed out");
              setTimeout(() => {
                console.log("Retrying subscription...");
                setupRealtimeSubscription();
              }, 2000);
            } else if (status === "CLOSED") {
              console.log("Channel subscription closed");
            }
          });

        setChannel(currentChannel);
      } catch (error) {
        console.error("Error setting up realtime subscription:", error);
        setError("Failed to setup real-time updates");
        setTimeout(() => {
          console.log("Retrying subscription...");
          setError("retrying...");

          setupRealtimeSubscription();
        }, 2000);
      }
    };

    setupRealtimeSubscription();

    // Cleanup function
    return () => {
      if (currentChannel) {
        console.log("Cleaning up realtime subscription...");
        currentChannel.unsubscribe();
      }
    };
  }, [gameId]); // Only depend on gameId

  // Initial load
  useEffect(() => {
    updatePlayerList();
  }, [updatePlayerList]);

  // Debug logging
  useEffect(() => {
    console.log(
      "PlayerList - gameId:",
      gameId,
      "players count:",
      players.length
    );
  }, [gameId, players.length]);

  if (!gameId) {
    return (
      <div className="w-full max-w-md bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold mb-4 text-center">Players</h2>
        <p className="text-center text-red-500">Invalid game ID</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md bg-yellow-50 rounded-lg shadow-md p-6">
      <h2 className="text-xl font-bold mb-4 text-center">
        Scorecard
        {isLoading && (
          <span className="text-sm text-gray-500 ml-2">(updating...)</span>
        )}
      </h2>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-3 py-2 rounded mb-4 text-sm">
          {error}
        </div>
      )}

      <ul>
        {players && players.length > 0 ? (
          players.map((player, index) => {
            if (player.id == bankId) return null;
            return (
              <li
                key={player.id || index}
                className="flex justify-between items-center mb-2 p-2 hover:bg-gray-50 rounded"
              >
                <span className="font-medium capitalize">
                  {player?.name || "Unknown Player"}
                </span>
                <span className="font-semibold text-green-600">
                  ${(player?.balance || 0).toLocaleString()}
                </span>
              </li>
            );
          })
        ) : (
          <li className="text-center text-gray-500 py-4">
            {isLoading ? "Loading players..." : "No players in this game"}
          </li>
        )}
      </ul>

      <div className="text-xs text-gray-400 mt-4 text-center">
        Game ID: {localStorage.getItem("gameId") || gameId} | {players.length}{" "}
        player
        {players.length !== 1 ? "s" : ""}
      </div>
    </div>
  );
};

export default PlayerList;
