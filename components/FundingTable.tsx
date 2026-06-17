"use client";

import { useState, useMemo } from "react";
import { fundingRequests, type FundingStatus, type FundingCategory } from "@/lib/mockData";
import StatusBadge from "@/components/StatusBadge";

type SortKey = "id" | "requestedAmount" | "submittedDate";
type SortDir = "asc" | "desc";

const ALL = "ทั้งหมด";

export default function FundingTable() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<FundingStatus | typeof ALL>(ALL);
  const [categoryFilter, setCategoryFilter] = useState<FundingCategory | typeof ALL>(ALL);
  const [sortKey, setSortKey] = useState<SortKey>("submittedDate");
  const [sortDir, setSortDir] = useState<SortDir>("desc");

  const statuses: (FundingStatus | typeof ALL)[] = [ALL, "อนุมัติ", "รอพิจารณา", "ปฏิเสธ"];
  const categories: (FundingCategory | typeof ALL)[] = [ALL, "วิจัย", "พัฒนาบุคลากร", "โครงสร้างพื้นฐาน", "นวัตกรรม", "สาธารณประโยชน์"];

  const filtered = useMemo(() => {
    return fundingRequests
      .filter((r) => {
        const matchSearch = search === "" || r.projectName.includes(search) || r.applicant.includes(search) || r.department.includes(search);
        const matchStatus = statusFilter === ALL || r.status === statusFilter;
        const matchCat = categoryFilter === ALL || r.category === categoryFilter;
        return matchSearch && matchStatus && matchCat;
      })
      .sort((a, b) => {
        let va: number | string, vb: number | string;
        if (sortKey === "requestedAmount") { va = a.requestedAmount; vb = b.requestedAmount; }
        else if (sortKey === "submittedDate") { va = a.submittedDate; vb = b.submittedDate; }
        else { va = a.id; vb = b.id; }
        if (va < vb) return sortDir === "asc" ? -1 : 1;
        if (va > vb) return sortDir === "asc" ? 1 : -1;
        return 0;
      });
  }, [search, statusFilter, categoryFilter, sortKey, sortDir]);

  function toggleSort(key: SortKey) {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else { setSortKey(key); setSortDir("desc"); }
  }

  function SortIcon({ k }: { k: SortKey }) {
    if (sortKey !== k) return <span className="text-gray-300 ml-1">↕</span>;
    return <span className="text-indigo-500 ml-1">{sortDir === "asc" ? "↑" : "↓"}</span>;
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      <h3 className="font-semibold text-gray-700 mb-4">รายการคำขอทุน</h3>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-5">
        <input
          type="text"
          placeholder="ค้นหาชื่อโครงการ / ผู้ขอ..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-indigo-300"
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as FundingStatus | typeof ALL)}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
        >
          {statuses.map((s) => <option key={s}>{s}</option>)}
        </select>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value as FundingCategory | typeof ALL)}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
        >
          {categories.map((c) => <option key={c}>{c}</option>)}
        </select>
        <span className="ml-auto text-sm text-gray-400 self-center">{filtered.length} รายการ</span>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 text-left text-gray-500">
              <th className="pb-3 pr-4 font-medium cursor-pointer whitespace-nowrap" onClick={() => toggleSort("id")}>
                รหัส <SortIcon k="id" />
              </th>
              <th className="pb-3 pr-4 font-medium">ชื่อโครงการ</th>
              <th className="pb-3 pr-4 font-medium hidden md:table-cell">ผู้ขอ</th>
              <th className="pb-3 pr-4 font-medium hidden lg:table-cell">ประเภท</th>
              <th className="pb-3 pr-4 font-medium cursor-pointer whitespace-nowrap" onClick={() => toggleSort("requestedAmount")}>
                วงเงินขอ <SortIcon k="requestedAmount" />
              </th>
              <th className="pb-3 pr-4 font-medium">สถานะ</th>
              <th className="pb-3 font-medium cursor-pointer whitespace-nowrap hidden sm:table-cell" onClick={() => toggleSort("submittedDate")}>
                วันที่ยื่น <SortIcon k="submittedDate" />
              </th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan={7} className="text-center text-gray-400 py-10">ไม่พบรายการที่ตรงกับเงื่อนไข</td></tr>
            ) : (
              filtered.map((r, i) => (
                <tr key={r.id} className={`border-b border-gray-50 hover:bg-gray-50 transition-colors ${i % 2 === 0 ? "" : "bg-gray-50/30"}`}>
                  <td className="py-3 pr-4 text-gray-400 font-mono text-xs">{r.id}</td>
                  <td className="py-3 pr-4 font-medium text-gray-800 max-w-[200px] truncate">{r.projectName}</td>
                  <td className="py-3 pr-4 text-gray-600 hidden md:table-cell whitespace-nowrap">{r.applicant}</td>
                  <td className="py-3 pr-4 text-gray-500 hidden lg:table-cell">
                    <span className="bg-gray-100 px-2 py-0.5 rounded text-xs">{r.category}</span>
                  </td>
                  <td className="py-3 pr-4 text-gray-700 font-medium whitespace-nowrap">
                    ฿{r.requestedAmount.toLocaleString("th-TH")}
                  </td>
                  <td className="py-3 pr-4"><StatusBadge status={r.status} /></td>
                  <td className="py-3 text-gray-400 hidden sm:table-cell whitespace-nowrap">
                    {new Date(r.submittedDate).toLocaleDateString("th-TH", { day: "numeric", month: "short", year: "2-digit" })}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
