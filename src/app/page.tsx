"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { GetSeries, ListRecentSeries, SeriesHref } from "@/Core";
import { IsDesktopApp, PickFolder } from "@/Platform";
import { Landing, type RecentSeriesEntry } from "@/Screens";

// The recent list is every series the core finds in the writer's Documents
// folder. A picked folder opens only when it holds a series.yaml; otherwise its
// path stays in the footer so the writer can see what was chosen.
export default function Home() {
  const Router = useRouter();
  const [RecentSeries, SetRecentSeries] = useState<RecentSeriesEntry[]>([]);
  const [SeriesFolder, SetSeriesFolder] = useState<string>();

  useEffect(() => {
    if (!IsDesktopApp()) return;
    ListRecentSeries()
      .then(SetRecentSeries)
      .catch((Failure: unknown) => console.error("Listing the series failed:", Failure));
  }, []);

  const OpenSeriesFolder = () => {
    PickFolder("Open series folder")
      .then(async (Folder) => {
        if (!Folder) return;
        SetSeriesFolder(Folder);
        await GetSeries(Folder);
        Router.push(SeriesHref(Folder));
      })
      .catch((Failure: unknown) => console.error("Opening the series folder failed:", Failure));
  };

  return (
    <Landing
      RecentSeries={RecentSeries}
      LibraryPath={SeriesFolder}
      OnOpenSeriesFolder={OpenSeriesFolder}
      OnOpenRecentSeries={(ProjectDir) => Router.push(SeriesHref(ProjectDir))}
    />
  );
}
