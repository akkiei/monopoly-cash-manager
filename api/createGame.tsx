import { createClient } from "@/utils/supabase/client";
import { generateRandomAlphanumeric } from "@/utils/utils";

export default async function CreateGameAPI(
  host_name: string,
  starting_money: number
) {
  const unique_game_id = generateRandomAlphanumeric();
  const { data, error } = await createClient()
    .from("game")
    .insert({
      host_name,
      starting_money,
      unique_game_id,
    })
    .select()
    .single();
  if (error) {
    console.error("Error creating game:", error);
    throw new Error("Failed to create game");
  }
  localStorage.setItem("gameId", unique_game_id);
  localStorage.setItem("hostName", host_name);

  // update players table with host details
  const { data: playerData, error: playerError } = await createClient()
    .from("player")
    .insert({
      game_id: data.id,
      name: data.host_name,
      color: "red", // Default color for the host
      balance: data.starting_money,
      is_host: true,
      is_active: true,
    });
  if (playerError) {
    console.error("Error creating player:", playerError);
    throw new Error("Failed to create player");
  }

  return data;
}

export async function getGameRoomById(gameId: string) {
  const { data, error } = await createClient()
    .from("game")
    .select("id, host_name, starting_money, unique_game_id")
    .eq("unique_game_id", gameId)
    .single();
  if (error) {
    console.error("Error fetching game:", error);
    throw new Error("Failed to fetch game");
  }
  return data;
}

export async function getPlayersInLobby(gameId: number | undefined) {
  if (!gameId) {
    console.error("Game ID is undefined");
    throw new Error("Game ID is required to fetch players in lobby");
  }
  const { data, error } = await createClient()
    .from("player")
    .select("*")
    .eq("game_id", gameId)
    .eq("is_active", true);
  if (error) {
    console.error("Error fetching players in lobby:", error);
    throw new Error("Failed to fetch players in lobby");
  }
  return data;
}
