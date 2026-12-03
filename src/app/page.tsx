import { loadDashboardData } from "@/lib/data";
import Header from "@/components/Header";
import StatBar from "@/components/StatBar";
import DashboardGrid from "@/components/DashboardGrid";
import RetirementBanner from "@/components/RetirementBanner";
import HistoricalChart from "@/components/HistoricalChart";
import DailyEnRouteChart from "@/components/DailyEnRouteChart";
import Footer from "@/components/Footer";

// Keep the chart windows fixed at the Sydney day the monitor was retired.
const ARCHIVE_DATE = "2026-12-04";

export default function Home() {
  const data = loadDashboardData();
  const laden = data.snapshot.vessels.filter((v) => !v.is_ballast);
  const totalLitres = laden.reduce((sum, v) => sum + v.cargo_litres, 0);

  // First month with full AIS pipeline coverage = the month AFTER the
  // earliest detected arrival. (The pipeline started part-way through that
  // earliest month, so it doesn't have full coverage of it.)
  const earliestArrivalTs = data.arrivals
    .map((a) => a.timestamp)
    .filter(Boolean)
    .sort()[0];
  let aisCompleteFromMonth: string | undefined;
  if (earliestArrivalTs) {
    const d = new Date(earliestArrivalTs);
    const next = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 1));
    aisCompleteFromMonth = `${next.getUTCFullYear()}-${String(next.getUTCMonth() + 1).padStart(2, "0")}`;
  }

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <RetirementBanner />
      <Header
        snapshot={data.snapshot}
        totalLitres={totalLitres}
        vesselCount={laden.length}
      />
      <StatBar
        vessels={data.snapshot.vessels}
        msoReserve={data.msoReserve}
      />
      <div className="mb-6">
        <p className="text-[10px] uppercase tracking-label text-label mb-2">Daily volume en route (last 30 days)</p>
        <DailyEnRouteChart dailyEstimates={data.dailyEstimates} throughDate={ARCHIVE_DATE} />
        <p className="text-[9px] text-label-light mt-2">Each day&apos;s value is the total cargo on tankers en route at the time. A vessel is counted while AIS-active within the last 14 days; it drops out of the daily total once arrived or silent past that window.</p>
      </div>
      <DashboardGrid vessels={data.snapshot.vessels} snapshotTimestamp={data.snapshot.timestamp} />
      <div className="mb-6">
        <p className="text-[10px] uppercase tracking-label text-label mb-2">Monthly fuel imports by type</p>
        <HistoricalChart imports={data.imports.imports_by_month} monthlyEstimates={data.monthlyEstimates} aisCompleteFromMonth={aisCompleteFromMonth} throughMonth={ARCHIVE_DATE.slice(0, 7)} />
        <p className="text-[9px] text-label-light mt-2">Source: Australian Petroleum Statistics, Dept of Climate Change, Energy, the Environment and Water</p>
      </div>
      <Footer />
    </main>
  );
}
