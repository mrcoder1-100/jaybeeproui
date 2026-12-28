"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ArrowLeftIcon,
  CpuChipIcon,
  FolderOpenIcon,
  HomeIcon,
  BriefcaseIcon,
  ClockIcon,
  ClipboardDocumentListIcon,
  BuildingLibraryIcon,
  DocumentPlusIcon,
} from "@heroicons/react/24/outline";
import { applyTheme, getSavedIsDark } from "@/lib/theme";
import {
  getSavedWorkspace,
  saveWorkspace,
  StoredWorkspace,
} from "@/lib/workspaceStore";
import { WorkspaceSplit } from "@/components/workspace/WorkspaceSplit";
import { RopeThemeToggle } from "@/components/shared/RopeThemeToggle";
import { LegalArtwork } from "@/components/shared/LegalArtworkSuite";
import { StressBusterFloating } from "@/components/stress-buster/StressBusterFloating";

export default function WorkspacePage() {
  const router = useRouter();
  const [isDark, setIsDark] = useState(false);
  const [workspace, setWorkspace] = useState<StoredWorkspace | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const savedDark = getSavedIsDark();
    setIsDark(savedDark);
    applyTheme(savedDark);
    setWorkspace(getSavedWorkspace());
    setLoaded(true);
  }, []);

  if (!loaded) {
    return (
      <main
        className={`min-h-screen w-full ${
          isDark ? "bg-transparent" : "bg-transparent"
        }`}
      />
    );
  }

  if (workspace) {
    return (
      <WorkspaceSplit
        fileName={workspace.fileName}
        isDark={isDark}
        initialMessages={workspace.messages}
        alreadyCompleted={workspace.completed}
        onBackToHome={() => router.push("/#home-section")}
        onUploadMore={(newFile) => {
          const updated: StoredWorkspace = {
            fileName: newFile.name,
            completed: false,
            messages: [
              ...workspace.messages,
              {
                id: `uf-${Date.now()}`,
                sender: "user",
                text: `Uploaded ${newFile.name}`,
                fileName: newFile.name,
              },
              {
                id: `jf-${Date.now()}`,
                sender: "jaybee",
                text: "Give me some time, I'll handle everything!",
              },
            ],
          };
          saveWorkspace(updated);
          setWorkspace(updated);
        }}
      />
    );
  }

  // Empty Workspace State (before any document is uploaded & processed by JAYBEE)
  return (
    <main
      className={`relative min-h-screen w-full overflow-x-hidden flex transition-colors duration-300 ${
        isDark ? "bg-transparent text-[#edf3f7]" : "bg-transparent text-[#12202b]"
      }`}
    >
      <LegalArtwork
        motif="briefcase"
        side="right"
        isDark={isDark}
        className="hidden xl:block fixed right-6 2xl:right-12 top-1/2 -translate-y-1/2 w-[180px] 2xl:w-[240px] z-0 opacity-80"
      />
      {/* Left Dark Sidebar */}
      <aside className="hidden md:flex w-52 shrink-0 flex-col justify-between bg-[#0d1720] text-[#e8e7e1] border-r border-white/10 p-4">
        <div>
          <div className="px-2 py-2 mb-5">
            <span className="text-sm font-semibold tracking-wide text-white">
              AdvocatePro
            </span>
            <p className="text-[10px] text-white/45 mt-0.5">
              Powered by JAYBEE
            </p>
          </div>

          <nav className="space-y-1 text-xs">
            <Link
              href="/#home-section"
              className="w-full flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-white/70 hover:bg-white/10 hover:text-white transition-colors"
            >
              <HomeIcon className="h-4 w-4" />
              <span>Home</span>
            </Link>
            <div className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 bg-[#12202b]/25 text-[#7fb8db] font-medium">
              <CpuChipIcon className="h-4 w-4" />
              <span>AI Workspace</span>
            </div>
            <div className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-white/40">
              <FolderOpenIcon className="h-4 w-4" />
              <span>My Files</span>
            </div>
            <div className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-white/40">
              <BriefcaseIcon className="h-4 w-4" />
              <span>My Cases</span>
            </div>
            <div className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-white/40">
              <BuildingLibraryIcon className="h-4 w-4" />
              <span>Live Courts</span>
            </div>
            <div className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-white/40">
              <ClockIcon className="h-4 w-4" />
              <span>Activity</span>
            </div>
            <div className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-white/40">
              <ClipboardDocumentListIcon className="h-4 w-4" />
              <span>Tasks</span>
            </div>
          </nav>
        </div>

        <div className="border-t border-white/10 pt-3 px-2 flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#12202b] text-[11px] font-bold text-white">
            A
          </div>
          <div className="min-w-0">
            <p className="text-xs font-medium text-white truncate">Advocate</p>
            <p className="text-[10px] text-white/45 truncate">
              Workspace Empty
            </p>
          </div>
        </div>
      </aside>

      {/* Main Empty Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <header
          className={`border-b px-6 py-3 flex items-center justify-between ${
            isDark
              ? "border-white/15 bg-[#091118]"
              : "border-white/70 bg-transparent"
          }`}
        >
          <Link
            href="/#home-section"
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-white transition-colors ${
              isDark
                ? "bg-[#477894] hover:bg-[#38627a]"
                : "bg-[#12202b] hover:bg-[#38627a]"
            }`}
          >
            <ArrowLeftIcon className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </Link>

          <RopeThemeToggle
            isDark={isDark}
            inline
            onToggle={() => {
              const next = !isDark;
              setIsDark(next);
              applyTheme(next);
            }}
          />
        </header>

        <div className="flex-1 flex items-center justify-center p-6">
          <div
            className={`w-full max-w-md rounded-3xl border p-8 text-center ${
              isDark
                ? "bg-[#13222e]/80 backdrop-blur-xl border-white/15"
                : "bg-white/95 backdrop-blur-xl border-white/70"
            }`}
          >
            <div
              className={`mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border ${
                isDark
                  ? "border-white/15 bg-transparent text-[#7fb8db]"
                  : "border-white/70 bg-transparent text-[#12202b]"
              }`}
            >
              <DocumentPlusIcon className="h-7 w-7" />
            </div>

            <h1 className="font-editorial text-2xl font-normal mb-2">
              Your Workspace is Empty
            </h1>
            <p className="text-xs leading-relaxed opacity-65 mb-6">
              Upload a legal document in chat with JAYBEE first. Once processed,
              your drafted Mail, Summary, Documents, and Tasks will appear here
              automatically.
            </p>

            <Link
              href="/discuss"
              className={`inline-flex items-center gap-2 rounded-xl px-6 py-2.5 text-xs font-semibold text-white transition-colors ${
                isDark
                  ? "bg-[#477894] hover:bg-[#38627a]"
                  : "bg-[#12202b] hover:bg-[#38627a]"
              }`}
            >
              <span>Start with JAYBEE</span>
            </Link>
          </div>
        </div>
      </div>

      <StressBusterFloating isDark={isDark} />
    </main>
  );
}
