import { createClient } from "@/utils/supabase/client";

export async function getPlayerData(gameId: number, playerId: number) {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("player")
    .select("*")
    .eq("game_id", gameId)
    .eq("id", playerId)
    .single();

  if (error) {
    console.error("Error fetching player data:", error);
    return null;
  }

  return data;
}

export async function transferMoney(
  gameId: number,
  toPlayerId: number,
  fromPlayerId: number,
  amount: number,
  description?: string
) {
  // check if transfer is possible or not

  if (amount <= 0) {
    console.log("Transfer amount must be positive");
    throw new Error("Transfer ");
  }

  const supabase = createClient();

  let { data, error } = await supabase.rpc("transfer_money_atomic", {
    amount,
    from_player_id: fromPlayerId,
    game_id: gameId,
    to_player_id: toPlayerId,
  });
  if (error) throw new Error(error.message);
}

export async function transferToBanker(gameId: number) {}

export async function getAllTransactions(gameId: number) {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("transactions")
    .select(
      `
      *,
      from_player:player!transactions_from_player_id_fkey(name),
      to_player:player!transactions_to_player_id_fkey(name)
    `
    )
    .eq("game_id", gameId)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching transactions:", error);
    return [];
  }

  return data.map((transaction) => ({
    ...transaction,
    from_player_name: transaction.from_player?.name || "Unknown",
    to_player_name: transaction.to_player?.name || "Unknown",
  }));
}

export async function getPlayerTransactions(
  gameId: number,
  playerId: number,
  bankId: number
) {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("transactions")
    .select(
      `
      *,
      from_player:player!transactions_from_player_id_fkey(name),
      to_player:player!transactions_to_player_id_fkey(name)
    `
    )
    .eq("game_id", gameId)
    .or(
      `from_player_id.eq.${playerId},to_player_id.eq.${playerId},from_player_id.eq.${bankId},to_player_id.eq.${bankId}`
    )
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching transactions:", error);
    return [];
  }

  return data.map((transaction) => ({
    ...transaction,
    from_player_name:
      transaction.from_player?.name ||
      (transaction.from_player_id === bankId ? "Bank" : "Unknown"),
    to_player_name:
      transaction.to_player?.name ||
      (transaction.to_player_id === bankId ? "Bank" : "Unknown"),
  }));
}

export async function getGameResult(gameId: number) {
  if (!gameId) {
    console.error("Game ID is undefined");
    throw new Error("Game ID is required to fetch players in lobby");
  }
  const { data, error } = await createClient()
    .from("player")
    .select("id, name, color, balance")
    .eq("game_id", gameId)
    .eq("is_active", true)
    .eq("is_banker", false)
    .order("balance", { ascending: false });
  if (error) {
    console.error("Error fetching players in lobby:", error);
    throw new Error("Failed to fetch players in lobby");
  }
  return data;
}

export async function deleteGame(gameId: number) {
  if (!gameId) {
    console.error("Game ID is undefined");
    throw new Error("Game ID is required to fetch players in lobby");
  }
  const { error } = await createClient().from("game").delete().eq("id", gameId);
  if (error) {
    console.error("Error deleting game:", error);
    throw new Error("Failed to delete game");
  }
}
