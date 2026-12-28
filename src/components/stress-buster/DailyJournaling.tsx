"use client";

import { useEffect, useState } from "react";
import {
  ArrowLeftIcon,
  ArrowPathIcon,
  PencilSquareIcon,
  TrashIcon,
  LockClosedIcon,
} from "@heroicons/react/24/outline";

interface JournalEntry {
  id: string;
  dateKey: string; // YYYY-MM-DD
  timestamp: string;
  prompt: string;
  content: string;
}

const PROMPTS = [
  "What made you happy today?",
  "What is troubling you?",
  "What are you grateful for today?",
  "What can you let go of before tomorrow?",
  "One small win from today's work?",
];

const STORAGE_KEY = "jaybee-private-journal-entries";

interface DailyJournalingProps {
  isDark: boolean;
  onExit: () => void;
}

export function DailyJournaling({ isDark, onExit }: DailyJournalingProps) {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [promptIdx, setPromptIdx] = useState(0);
  const [text, setText] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [filterDate, setFilterDate] = useState<string>("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setEntries(JSON.parse(raw));
    } catch {
      // ignore
    }
  }, []);

  const persist = (next: JournalEntry[]) => {
    setEntries(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const handleSave = () => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const now = new Date();
    const dateKey = now.toISOString().slice(0, 10);
    const timestamp = now.toLocaleString([], {
      dateStyle: "medium",
      timeStyle: "short",
    });

    if (editingId) {
      const next = entries.map((e) =>
        e.id === editingId
          ? { ...e, content: trimmed, prompt: PROMPTS[promptIdx] }
          : e
      );
      persist(next);
      setEditingId(null);
    } else {
      const entry: JournalEntry = {
        id: `j-${Date.now()}`,
        dateKey,
        timestamp,
        prompt: PROMPTS[promptIdx],
        content: trimmed,
      };
      persist([entry, ...entries]);
    }
    setText("");
  };

  const handleEdit = (entry: JournalEntry) => {
    setEditingId(entry.id);
    setText(entry.content);
    const idx = PROMPTS.indexOf(entry.prompt);
    if (idx >= 0) setPromptIdx(idx);
  };

  const handleDelete = (id: string) => {
    persist(entries.filter((e) => e.id !== id));
    if (editingId === id) {
      setEditingId(null);
      setText("");
    }
  };

  const filtered = filterDate
    ? entries.filter((e) => e.dateKey === filterDate)
    : entries;

  const surface = isDark
    ? "bg-[#13222e]/80 backdrop-blur-xl border-white/15 text-[#edf3f7]"
    : "bg-white/95 backdrop-blur-xl border-white/70 text-[#12202b]";

  const inputCls = isDark
    ? "border-white/15 bg-transparent text-[#edf3f7] placeholder:text-white/40 focus:border-[#477894]"
    : "border-[#dcd9cd] bg-white text-[#12202b] placeholder:text-black/40 focus:border-[#12202b]";

  const accentBtn = isDark
    ? "bg-[#477894] hover:bg-[#38627a] text-white"
    : "bg-[#12202b] hover:bg-[#38627a] text-white";

  return (
    <div className={`rounded-3xl border p-6 sm:p-8 ${surface}`}>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <button
          type="button"
          onClick={onExit}
          className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
            isDark
              ? "border-white/15 hover:bg-white/10"
              : "border-white/70 hover:bg-black/5"
          }`}
        >
          <ArrowLeftIcon className="h-3.5 w-3.5" />
          <span>Back to Space</span>
        </button>

        <span className="inline-flex items-center gap-1.5 text-[11px] opacity-65">
          <LockClosedIcon className="h-3.5 w-3.5" />
          Private — stored locally on your device
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Writing Area */}
        <div className="lg:col-span-7 space-y-4">
          <h2 className="font-editorial text-2xl sm:text-3xl font-normal">
            Daily Journaling
          </h2>

          <div
            className={`rounded-2xl border p-4 flex items-center justify-between gap-3 ${
              isDark
                ? "border-white/15 bg-transparent"
                : "border-white/70 bg-transparent"
            }`}
          >
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] opacity-55">
                Today&apos;s Prompt
              </p>
              <p className="mt-1 text-sm font-medium">{PROMPTS[promptIdx]}</p>
            </div>
            <button
              type="button"
              onClick={() => setPromptIdx((i) => (i + 1) % PROMPTS.length)}
              title="Next prompt"
              className={`shrink-0 rounded-xl border p-2 cursor-pointer transition-colors ${
                isDark
                  ? "border-white/15 hover:bg-white/10"
                  : "border-[#dcd9cd] bg-white hover:bg-black/5"
              }`}
            >
              <ArrowPathIcon className="h-4 w-4" />
            </button>
          </div>

          <textarea
            rows={8}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Write freely. Your thoughts stay completely private..."
            className={`w-full rounded-2xl border p-4 text-sm leading-relaxed outline-none transition-colors ${inputCls}`}
          />

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleSave}
              disabled={!text.trim()}
              className={`rounded-xl px-6 py-2.5 text-xs font-semibold cursor-pointer disabled:opacity-40 transition-colors ${accentBtn}`}
            >
              {editingId ? "Update Entry" : "Save Entry"}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setText("");
                }}
                className="text-xs opacity-70 hover:opacity-100 cursor-pointer"
              >
                Cancel Edit
              </button>
            )}
          </div>
        </div>

        {/* Previous Entries by Date */}
        <div className="lg:col-span-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] opacity-65">
              Previous Entries ({filtered.length})
            </h3>
            <input
              type="date"
              value={filterDate}
              onChange={(e) => setFilterDate(e.target.value)}
              aria-label="Filter entries by date"
              className={`rounded-lg border px-2.5 py-1 text-xs outline-none ${inputCls}`}
            />
          </div>

          <div className="space-y-2.5 max-h-[340px] overflow-y-auto pr-1">
            {filtered.length === 0 ? (
              <div
                className={`rounded-2xl border p-6 text-center text-xs opacity-60 ${
                  isDark ? "border-white/15" : "border-white/70"
                }`}
              >
                {filterDate
                  ? "No journal entries for this date."
                  : "No entries yet. Your saved reflections will appear here."}
              </div>
            ) : (
              filtered.map((entry) => (
                <div
                  key={entry.id}
                  className={`rounded-2xl border p-4 space-y-2 ${
                    isDark
                      ? "border-white/15 bg-transparent"
                      : "border-white/70 bg-white"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-medium opacity-55">
                        {entry.timestamp}
                      </p>
                      <p className="text-xs font-semibold mt-0.5">
                        {entry.prompt}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleEdit(entry)}
                        aria-label="Edit entry"
                        className="p-1.5 rounded-lg opacity-65 hover:opacity-100 cursor-pointer"
                      >
                        <PencilSquareIcon className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(entry.id)}
                        aria-label="Delete entry"
                        className="p-1.5 rounded-lg opacity-65 hover:text-red-500 hover:opacity-100 cursor-pointer"
                      >
                        <TrashIcon className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                  <p className="text-xs leading-relaxed opacity-85 whitespace-pre-wrap">
                    {entry.content}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
