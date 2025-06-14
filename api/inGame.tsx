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
    console.error("Transfer amount must be positive");
    return null;
  }

  const supabase = createClient();

  let { data, error } = await supabase.rpc("transfer_money_atomic", {
    amount,
    from_player_id: fromPlayerId,
    game_id: gameId,
    to_player_id: toPlayerId,
  });
  if (error) console.error(error);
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
