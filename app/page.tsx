"use client";

import { useState } from "react";
import PlayerSetup from "./components/PlayerSetup";
import GameController from "./components/GameController";
import InstructionsModal from "./components/InstructionsModal";

type Player = {
  name: string;
  score: number;
};

export default function Home() {
  const [players, setPlayers] = useState<Player[] | null>(null);

  return (
    <>
      <InstructionsModal />
      {!players ? (
        <PlayerSetup
          onStart={(names) =>
            setPlayers(names.map((name) => ({ name, score: 0 })))
          }
        />
      ) : (
        <>
          <GameController players={players} setPlayers={setPlayers} />
        </>
      )}
    </>
  );
}
