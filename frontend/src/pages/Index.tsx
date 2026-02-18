import { useEffect, useState } from "react";
import CamperCard from "@/components/CamperCard";

interface Camper {
  id: number;
  name: string;
  username: string;
  emoji: string;
}

interface ApiUser {
  id: number;
  first_name: string;
  last_name: string;
  username: string;
}

const emojiByIndex = ["🦕", "🦖", "🦴", "🌋", "🦎", "🌴", "🥚", "🗺️"];
const API_BASE_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3001";

const Index = () => {
  const [campers, setCampers] = useState<Camper[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadCampers = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const response = await fetch(`${API_BASE_URL}/users`);
        if (!response.ok) {
          throw new Error(`Failed to fetch users (${response.status})`);
        }

        const users: ApiUser[] = await response.json();
        const mappedCampers: Camper[] = users.map((user, index) => ({
          id: user.id,
          name: `${user.first_name} ${user.last_name}`,
          username: user.username,
          emoji: emojiByIndex[index % emojiByIndex.length],
        }));

        setCampers(mappedCampers);
      } catch (err) {
        const message = err instanceof Error ? err.message : "Failed to load campers";
        setError(message);
      } finally {
        setIsLoading(false);
      }
    };

    loadCampers();
  }, []);

  const updateUsername = async (id: number, newUsername: string) => {
    const response = await fetch(`${API_BASE_URL}/users/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username: newUsername }),
    });

    if (!response.ok) {
      throw new Error(`Failed to update username (${response.status})`);
    }

    const updatedUser: ApiUser = await response.json();
    setCampers((prev) =>
      prev.map((c) =>
        c.id === id
          ? {
              ...c,
              name: `${updatedUser.first_name} ${updatedUser.last_name}`,
              username: updatedUser.username,
            }
          : c
      )
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="py-10 text-center">
        <p className="text-4xl mb-2">🦕</p>
        <h1 className="font-display text-4xl font-bold text-foreground">
          Dino Discovery Camp
        </h1>
        <p className="mt-2 text-muted-foreground text-lg">
          Summer 2026 · Enrolled Campers
        </p>
      </header>

      <main className="mx-auto max-w-xl px-4 pb-16 space-y-4">
        {isLoading && (
          <p className="text-center text-muted-foreground">Loading campers...</p>
        )}
        {error && !isLoading && (
          <p className="text-center text-destructive">
            Could not load campers: {error}
          </p>
        )}
        {campers.map((c) => (
          <CamperCard
            key={c.id}
            name={c.name}
            username={c.username}
            emoji={c.emoji}
            onSave={(newUsername) => updateUsername(c.id, newUsername)}
          />
        ))}
      </main>
    </div>
  );
};

export default Index;
