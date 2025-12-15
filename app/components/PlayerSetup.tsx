"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Props = {
  onStart: (players: string[]) => void;
};

const PlayerSetup = ({ onStart }: Props) => {
  const [name, setName] = useState("");
  const [players, setPlayers] = useState<string[]>([]);

  const addPlayer = () => {
    const trimmed = name.trim();
    if (!trimmed || players.includes(trimmed)) return;
    setPlayers((prev) => [...prev, trimmed]);
    setName("");
  };

  return (
    <main className="flex items-center justify-center h-screen max-w-sm mx-auto">
      <div className="flex flex-col gap-4 w-full">
        <Input
          placeholder="اسم اللاعب"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <Button onClick={addPlayer}>إضافة لاعب</Button>

        {players.length > 0 && (
          <>
            <div className="mt-2 flex flex-col gap-1">
              {players.map((p) => (
                <p key={p} className="text-sm">{p}</p>
              ))}
            </div>
            <Button variant="secondary" onClick={() => onStart(players)}>
              ابدأ اللعب
            </Button>
          </>
        )}
      </div>
    </main>
  );
};

export default PlayerSetup;
