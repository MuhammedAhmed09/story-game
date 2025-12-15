"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import sentencesData from '@/app/data/sentences.json';
import { getRandomUnusedSentence } from "../utils/sentences";

type Player = {
  name: string;
  score: number;
};

type Props = {
  players: Player[];
  setPlayers: React.Dispatch<React.SetStateAction<Player[] | null>>;
};

const GameController = ({ players: initialPlayers, setPlayers }: Props) => {
  const [players, setLocalPlayers] = useState<Player[]>(initialPlayers);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentPlayer, setCurrentPlayer] = useState<Player | null>(null);
  const [sentence, setSentence] = useState<string | null>(null);
  const [usedSentences, setUsedSentences] = useState<string[]>([]);
  const [isRevealed, setIsRevealed] = useState(false);
  const [phase, setPhase] = useState<"sentence" | "guess">("sentence");
  const [correctGuesses, setCorrectGuesses] = useState<string[]>([]);

  // حساب إذا انتهت اللعبة
  const isFinished = currentIndex >= players.length;

  // اختيار الدور والجملة عند الضغط على "ابدأ الدور" أو بعد تأكيد الجولة
  const startRound = () => {
    if (isFinished) return;

    const nextPlayer = players[currentIndex];
    const newSentence = getRandomUnusedSentence(sentencesData.sentences, usedSentences);
    if (!newSentence) {
      alert("خلصت كل الجمل 😄");
      return;
    }

    setCurrentPlayer(nextPlayer);
    setSentence(newSentence);
    setUsedSentences((prev) => [...prev, newSentence]);
    setIsRevealed(false);
    setPhase("sentence");
    setCorrectGuesses([]);
  };

  const toggleCorrect = (name: string) => {
    setCorrectGuesses((prev) =>
      prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]
    );
  };

  const confirmRound = () => {
    const updatedPlayers = players.map((p) =>
      correctGuesses.includes(p.name) ? { ...p, score: p.score + 100 } : p
    );
    setLocalPlayers(updatedPlayers);
    setPlayers(updatedPlayers);
    setCurrentIndex((prev) => prev + 1);
    setCurrentPlayer(null);
    setSentence(null);
  };

  // إذا انتهت اللعبة
  if (isFinished) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <Card className="w-full max-w-md text-center">
          <CardContent className="p-6 flex flex-col gap-6">
            <h2 className="text-2xl font-bold">النتائج النهائية</h2>
            <ul>
              {players
                .slice()
                .sort((a, b) => b.score - a.score)
                .map((p) => (
                  <li key={p.name} className="flex justify-between my-1">
                    <span>{p.name}</span>
                    <span>{p.score}</span>
                  </li>
                ))}
            </ul>
            <Button className="mt-4" onClick={() => setPlayers(null)}>
              إعادة اللعب
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <Card className="w-full max-w-md text-center">
        <CardContent className="p-6 flex flex-col gap-6">
          {!currentPlayer || !sentence ? (
            <>
              <p className="text-xl font-semibold">Round {currentIndex + 1}</p>
              <Button onClick={startRound}>ابدأ الدور</Button>
              <p className="text-xs text-muted-foreground mt-2">
                الجمل المتبقية: {sentencesData.sentences.length - usedSentences.length}
              </p>
            </>
          ) : (
            <>
              <p className="text-xl font-semibold">الدور على: {currentPlayer.name}</p>

              <div
                className={`relative px-6 py-4 rounded-xl text-lg font-medium
                transition-all duration-500
                ${isRevealed ? "blur-0" : "blur-md select-none"}`}
              >
                {sentence}
              </div>

              {!isRevealed && (
                <Button variant="secondary" onClick={() => setIsRevealed(true)}>
                  Reveal الجملة
                </Button>
              )}

              {isRevealed && phase === "sentence" && (
                <Button onClick={() => setPhase("guess")}>اختار اللي قال صح</Button>
              )}

              {phase === "guess" && (
                <>
                  <div className="flex flex-col gap-2 mt-4">
                    {players
                      .filter((p) => p.name !== currentPlayer.name)
                      .map((p) => (
                        <label key={p.name} className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={correctGuesses.includes(p.name)}
                            onChange={() => toggleCorrect(p.name)}
                          />
                          {p.name}
                        </label>
                      ))}
                  </div>
                  <Button className="mt-4" onClick={confirmRound}>
                    تأكيد وتسجيل النقاط
                  </Button>
                </>
              )}

              <p className="text-xs text-muted-foreground mt-2">
                الجمل المتبقية: {sentencesData.sentences.length - usedSentences.length}
              </p>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default GameController;
