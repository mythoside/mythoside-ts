"use client";

import { useState } from "react";
import { PickFolder } from "@/Platform";
import { Landing } from "@/Screens";

// No series are read from disk yet, so the recent list stays empty. Until they
// are, the folder picked with "Open series folder" is shown in the footer.
export default function Home() {
  const [SeriesFolder, SetSeriesFolder] = useState<string>();

  const OpenSeriesFolder = () => {
    PickFolder("Open series folder")
      .then((Folder) => {
        if (Folder) SetSeriesFolder(Folder);
      })
      .catch((Failure: unknown) => console.error("The folder picker failed:", Failure));
  };

  return <Landing RecentSeries={[]} LibraryPath={SeriesFolder} OnOpenSeriesFolder={OpenSeriesFolder} />;
}
