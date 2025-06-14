import { createClient } from "@/utils/supabase/client";

export async function joinGame(
  name: string,
  color: string,
  unique_game_id: string
) {
  const { data: gameData, error: gameError } = await createClient()
    .from("game")
    .select()
    .eq("unique_game_id", unique_game_id)
    .single();
  if (gameError) {
    console.error("Error getting game details:", gameError);
    throw new Error("Failed to get game");
  }

  const { data, error } = await createClient()
    .from("player")
    .insert({
      name,
      color,
      game_id: gameData.id,
      is_host: false,
      is_active: true,
      balance: gameData.starting_money,
    })
    .select()
    .single();

  const { data: bankerData, error: bankerError } = await createClient()
    .from("player")
    .select("id")
    .eq("game_id", gameData.id)
    .eq("is_banker", true)
    .single();

  if (bankerError) {
    console.error("Error getting banker details:", bankerError);
    throw new Error("Failed to get banker");
  }

  if (error) {
    console.error("Error joining game:", error);
    throw new Error("Failed to join game");
  }
  return { ...data, hostName: gameData.host_name, bank_id: bankerData.id };
}

export async function retrieveGame(game_id: number) {
  const { data, error } = await createClient()
    .from("game")
    .select("*")
    .eq("id", game_id)
    .single();
  if (error) {
    console.error("Error retrieving game:", error);
    throw new Error("Failed to retrieve game");
  }
  return data;
}
