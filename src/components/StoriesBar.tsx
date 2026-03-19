"use client";

import { useEffect, useState } from "react";
import { Story } from "@/lib/types";

export default function StoriesBar() {
  const [stories, setStories] = useState<Story[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeStory, setActiveStory] = useState<Story | null>(null);

  useEffect(() => {
    async function fetchStories() {
      try {
        const res = await fetch("/api/stories");

        if (!res.ok) {
          const text = await res.text();
          console.error("Error fetching stories:", text);
          return;
        }

        const data = await res.json();
        setStories(data);
      } catch (err) {
        console.error("Error fetching stories:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchStories();
  }, []);

  if (loading) {
    return (
      <div className="px-4 py-3 text-sm text-gray-400">
        Loading stories...
      </div>
    );
  }

  return (
    <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide bg-white border border-gray-200 rounded-xl px-4 py-3">
      {stories.map(({ username, seed, isOwn }: Story) => (
        <button key={username} className="flex flex-col items-center gap-1 flex-shrink-0">
          <div
            className={`w-14 h-14 rounded-full p-0.5 ${
              isOwn
                ? "bg-gray-200"
                : "bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600"
            }`}
          >
            <div className="w-full h-full rounded-full border-2 border-white overflow-hidden">
              <img
                src={`https://api.dicebear.com/8.x/notionists/svg?seed=${seed}`}
                alt={username}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {isOwn && (
            <div className="relative -mt-5 ml-8 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center border-2 border-white">
              <svg viewBox="0 0 24 24" fill="white" className="w-3 h-3">
                <path d="M12 5v14M5 12h14" stroke="white" strokeWidth={3} strokeLinecap="round" />
              </svg>
            </div>
          )}

          <span className="text-xs text-gray-500 truncate max-w-[56px]">
            {isOwn ? "Your story" : username.split(".")[0]}
          </span>
        </button>
      ))}
    </div>
  );
}