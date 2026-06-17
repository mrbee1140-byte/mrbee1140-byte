import KpiCard from "@/components/KpiCard";
import { MonthlyBarChart, CategoryPieChart } from "@/components/Charts";
import FundingTable from "@/components/FundingTable";
import { fundingRequests } from "@/lib/mockData";

function formatMillion(n: number) {
  return `฿${(n / 1000000).toFixed(2)}M`;
}

export default function DashboardPage() {
  const total = fundingRequests.length;
  const approved = fundingRequests.filter((r) => r.status === "อนุมัติ");
  const pending = fundingRequests.filter((r) => r.status === "รอพิจารณา");
  const rejected = fundingRequests.filter((r) => r.status === "ปฏิเสธ");
  const totalRequested = fundingRequests.reduce((s, r) => s + r.requestedAmount, 0);
  const totalApproved = approved.reduce((s, r) => s + (r.approvedAmount ?? 0), 0);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center flex-shrink-0">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-900 leading-tight">Dashboard ยอดรวมการขอทุน</h1>
            <p className="text-xs text-gray-400">ประจำปีงบประมาณ 2569</p>
          </div>
          <div className="ml-auto text-xs text-gray-400">
            อัปเดตล่าสุด: {new Date().toLocaleDateString("th-TH", { day: "numeric", month: "long", year: "numeric" })}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <KpiCard
            title="คำขอทั้งหมด"
            value={`${total} รายการ`}
            subValue={`ยอดรวม ${formatMillion(totalRequested)}`}
            colorClass="text-indigo-600"
            bgClass="bg-indigo-50"
            icon={
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            }
          />
          <KpiCard
            title="อนุมัติแล้ว"
            value={`${approved.length} รายการ`}
            subValue={formatMillion(totalApproved)}
            colorClass="text-emerald-600"
            bgClass="bg-emerald-50"
            icon={
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
          />
          <KpiCard
            title="รอพิจารณา"
            value={`${pending.length} รายการ`}
            subValue={`฿${(pending.reduce((s, r) => s + r.requestedAmount, 0) / 1000000).toFixed(2)}M`}
            colorClass="text-amber-600"
            bgClass="bg-amber-50"
            icon={
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
          />
          <KpiCard
            title="ปฏิเสธ"
            value={`${rejected.length} รายการ`}
            subValue={`${((rejected.length / total) * 100).toFixed(0)}% ของทั้งหมด`}
            colorClass="text-red-500"
            bgClass="bg-red-50"
            icon={
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
          />
        </div>

        {/* Approval Rate Bar */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-gray-600">อัตราการอนุมัติ</span>
            <span className="text-sm font-bold text-indigo-600">{((approved.length / total) * 100).toFixed(1)}%</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-3">
            <div
              className="h-3 rounded-full bg-gradient-to-r from-indigo-500 to-emerald-500 transition-all"
              style={{ width: `${(approved.length / total) * 100}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-gray-400 mt-2">
            <span>อนุมัติ {approved.length} / {total} รายการ</span>
            <span>วงเงินอนุมัติ {formatMillion(totalApproved)} / {formatMillion(totalRequested)}</span>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <MonthlyBarChart />
          <CategoryPieChart />
        </div>

        {/* Table */}
        <FundingTable />
      </main>
    </div>
  );
}
