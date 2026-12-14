import { Landing } from "@/Screens";

// No series are read from disk yet, so the recent list stays empty.
export default function Home() {
  return <Landing RecentSeries={[]} />;
}
