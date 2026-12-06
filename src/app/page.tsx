import { TopoBackground } from "@/components/TopoBackground";
import { PortfolioShell } from "@/components/PortfolioShell";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <TopoBackground />
      <PortfolioShell />
    </div>
  );
}
