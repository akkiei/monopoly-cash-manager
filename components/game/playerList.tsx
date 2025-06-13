// monopoly-cash-manager/app/banker/playerList.tsx
import { IPlayer } from "@/app/room/page";
import React from "react";

const PlayerList: React.FC<{ players: IPlayer[] | undefined }> = ({
  players,
}) => {
  return (
    <div className="w-full max-w-md bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-bold mb-4 text-center">Players</h2>
      <ul>
        {players?.map((player, index) => (
          <li key={index} className="flex justify-between items-center mb-2">
            <span>{player?.name}</span>
            <span>${player?.balance}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PlayerList;
