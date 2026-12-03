import React, { useState } from "react";
import {
  DollarSign,
  ShoppingCart,
  TrendingUp,
  CheckCircle2,
  FileText,
  Truck,
  Tag,
  RotateCcw,
  Calendar,
  Search,
  FileSpreadsheet,
  Table2,
} from "lucide-react";

type QuickRange =
  | "Today"
  | "Last 7 Days"
  | "Last 30 Days"
  | "This Month"
  | "This Year";

interface DailyBreakdownRow {
  date: string;
  orders: number;
  revenue: string;
  avgOrder: string;
}

const DAILY_ROWS: DailyBreakdownRow[] = [
  { date: "May 19, 2026", orders: 9, revenue: "$7,384.86", avgOrder: "$820.54" },
  { date: "Apr 15, 2026", orders: 1, revenue: "$269.99", avgOrder: "$269.99" },
  { date: "Apr 08, 2026", orders: 5, revenue: "$3,069.84", avgOrder: "$613.97" },
  { date: "Apr 07, 2026", orders: 2, revenue: "$909.95", avgOrder: "$454.98" },
  { date: "Mar 14, 2026", orders: 1, revenue: "$189.99", avgOrder: "$189.99" },
  { date: "Mar 13, 2026", orders: 1, revenue: "$649.99", avgOrder: "$649.99" },
];

const QUICK_RANGES: QuickRange[] = [
  "Today",
  "Last 7 Days",
  "Last 30 Days",
  "This Month",
  "This Year",
];

const SalesReport: React.FC = () => {
  const [startDate, setStartDate] = useState<string>("2026-01-01");
  const [endDate, setEndDate] = useState<string>("2026-05-20");
  const [activeRange, setActiveRange] = useState<QuickRange>("This Year");

  const handleGenerateReport = (e: React.FormEvent) => {
    e.preventDefault();
    // Connect to your report filter/fetch logic using startDate & endDate
  };

  const handleExportCSV = () => {
    const headers = ["DATE", "ORDERS", "REVENUE", "AVG ORDER"];
    const csvRows = [
      headers.join(","),
      ...DAILY_ROWS.map((r) =>
        [`"${r.date}"`, r.orders, `"${r.revenue}"`, `"${r.avgOrder}"`].join(",")
      ),
      ['"Total"', 19, '"$12,474.62"', '"$499.91"'].join(","),
    ];
    const blob = new Blob([csvRows.join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `sales-report-${startDate}-to-${endDate}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const summaryCards = [
    {
      topLabel: "TOTAL SALES",
      value: "$12,474.62",
      bottomLabel: "Revenue",
      icon: DollarSign,
      iconWrapperClass: "bg-indigo-50 text-indigo-600",
    },
    {
      topLabel: "TOTAL ORDERS",
      value: "19",
      bottomLabel: "Total Orders",
      icon: ShoppingCart,
      iconWrapperClass: "bg-emerald-50 text-emerald-600",
    },
    {
      topLabel: "AVG ORDER",
      value: "$656.56",
      bottomLabel: "Avg Order",
      icon: TrendingUp,
      iconWrapperClass: "bg-sky-50 text-sky-600",
    },
    {
      topLabel: "PAID ORDERS",
      value: "4",
      bottomLabel: "Paid Orders",
      icon: CheckCircle2,
      iconWrapperClass: "bg-amber-50 text-amber-500",
    },
    {
      topLabel: "TAX COLLECTED",
      value: "$0.00",
      bottomLabel: "Tax Collected",
      icon: FileText,
      iconWrapperClass: "bg-slate-100 text-slate-600",
    },
    {
      topLabel: "SHIPPING COLLECTED",
      value: "$2,700.00",
      bottomLabel: "Shipping Collected",
      icon: Truck,
      iconWrapperClass: "bg-slate-100 text-slate-600",
    },
    {
      topLabel: "DISCOUNTS GIVEN",
      value: "$0.00",
      bottomLabel: "Discounts Given",
      icon: Tag,
      iconWrapperClass: "bg-rose-50 text-rose-500",
    },
    {
      topLabel: "REFUNDED ORDERS",
      value: "0",
      bottomLabel: "Refunded Orders",
      icon: RotateCcw,
      iconWrapperClass: "bg-rose-50 text-rose-500",
    },
  ];

  return (
    <div className="min-h-full bg-slate-50 text-slate-900 p-4 sm:p-6 space-y-6">
      {/* ================================================================== */}
      {/* 1. PAGE TITLE & BREADCRUMB                                         */}
      {/* ================================================================== */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <h1 className="text-xl font-bold text-slate-900">Sales Report</h1>

        <nav aria-label="Breadcrumb" className="text-xs font-medium text-slate-500">
          <ol className="flex items-center gap-1.5">
            <li>
              <span className="text-emerald-600">Home</span>
            </li>
            <li className="text-slate-400">/</li>
            <li>
              <span className="text-emerald-600">Reports</span>
            </li>
            <li className="text-slate-400">/</li>
            <li className="text-slate-400">Sales Report</li>
          </ol>
        </nav>
      </div>

      {/* ================================================================== */}
      {/* 2. 8 METRIC SUMMARY CARDS (2 ROWS OF 4 ON DESKTOP)                 */}
      {/* ================================================================== */}
      <section className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {summaryCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.topLabel}
              className="bg-white border border-slate-200/90 rounded-xl p-5 shadow-2xs flex flex-col justify-between"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  {card.topLabel}
                </span>
                <div
                  className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 ${card.iconWrapperClass}`}
                >
                  <Icon className="h-4 w-4" />
                </div>
              </div>

              <div className="mt-2">
                <p className="text-2xl font-bold tracking-tight text-slate-900">
                  {card.value}
                </p>
                <p className="text-xs text-slate-400 mt-1">{card.bottomLabel}</p>
              </div>
            </div>
          );
        })}
      </section>

      {/* ================================================================== */}
      {/* 3. DATE FILTER & QUICK RANGE BAR                                   */}
      {/* ================================================================== */}
      <section className="bg-white border border-slate-200/90 rounded-xl p-5 shadow-2xs space-y-4">
        <form
          onSubmit={handleGenerateReport}
          className="flex flex-col lg:flex-row lg:items-end gap-4"
        >
          {/* Start Date */}
          <div className="w-full sm:w-52">
            <label
              htmlFor="sales-start-date"
              className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5"
            >
              START DATE
            </label>
            <div className="relative flex items-center">
              <span className="inline-flex items-center justify-center h-10 w-10 rounded-l-lg border border-r-0 border-slate-200 bg-slate-50 text-slate-500 shrink-0">
                <Calendar className="h-4 w-4" />
              </span>
              <input
                id="sales-start-date"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="h-10 w-full rounded-r-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15"
              />
            </div>
          </div>

          {/* End Date */}
          <div className="w-full sm:w-52">
            <label
              htmlFor="sales-end-date"
              className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5"
            >
              END DATE
            </label>
            <div className="relative flex items-center">
              <span className="inline-flex items-center justify-center h-10 w-10 rounded-l-lg border border-r-0 border-slate-200 bg-slate-50 text-slate-500 shrink-0">
                <Calendar className="h-4 w-4" />
              </span>
              <input
                id="sales-end-date"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="h-10 w-full rounded-r-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              className="h-10 inline-flex items-center justify-center gap-2 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium shadow-2xs transition-colors cursor-pointer"
            >
              <Search className="h-4 w-4" />
              <span>Generate Report</span>
            </button>

            <button
              type="button"
              onClick={handleExportCSV}
              className="h-10 inline-flex items-center justify-center gap-2 px-4 rounded-lg border border-emerald-600 bg-white hover:bg-emerald-50 text-emerald-700 text-sm font-medium transition-colors cursor-pointer"
            >
              <FileSpreadsheet className="h-4 w-4" />
              <span>Export CSV</span>
            </button>
          </div>
        </form>

        {/* Quick Range Pills (Right-aligned on desktop) */}
        <div className="flex flex-wrap items-center justify-start lg:justify-end gap-2 pt-1">
          {QUICK_RANGES.map((range) => {
            const isSelected = activeRange === range;
            return (
              <button
                key={range}
                type="button"
                onClick={() => setActiveRange(range)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  isSelected
                    ? "bg-emerald-600 text-white shadow-2xs"
                    : "bg-slate-100 text-slate-600 hover:bg-emerald-50 hover:text-emerald-700"
                }`}
              >
                {range}
              </button>
            );
          })}
        </div>
      </section>

      {/* ================================================================== */}
      {/* 4. DAILY BREAKDOWN TABLE                                           */}
      {/* ================================================================== */}
      <section className="bg-white border border-slate-200/90 rounded-xl shadow-2xs overflow-hidden">
        {/* Card Header */}
        <div className="px-5 py-4 border-b border-slate-200/90 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Table2 className="h-4 w-4 text-slate-500" />
            <h2 className="text-sm font-bold text-slate-900">
              Daily Breakdown
            </h2>
          </div>

          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/80">
            6 days
          </span>
        </div>

        {/* Responsive Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200/90 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <th className="py-3.5 px-5">DATE</th>
                <th className="py-3.5 px-4 text-center">ORDERS</th>
                <th className="py-3.5 px-4 text-right">REVENUE</th>
                <th className="py-3.5 px-5 text-right">AVG ORDER</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {DAILY_ROWS.map((row) => (
                <tr
                  key={row.date}
                  className="hover:bg-slate-50/80 transition-colors"
                >
                  <td className="py-3.5 px-5 font-semibold text-slate-800 whitespace-nowrap">
                    {row.date}
                  </td>
                  <td className="py-3.5 px-4 text-center font-semibold text-slate-800 whitespace-nowrap">
                    {row.orders}
                  </td>
                  <td className="py-3.5 px-4 text-right font-semibold text-slate-800 whitespace-nowrap">
                    {row.revenue}
                  </td>
                  <td className="py-3.5 px-5 text-right font-medium text-slate-700 whitespace-nowrap">
                    {row.avgOrder}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="bg-slate-50 border-t border-slate-200 text-sm font-bold text-slate-900">
                <td className="py-3.5 px-5 whitespace-nowrap">Total</td>
                <td className="py-3.5 px-4 text-center whitespace-nowrap">19</td>
                <td className="py-3.5 px-4 text-right whitespace-nowrap">
                  $12,474.62
                </td>
                <td className="py-3.5 px-5 text-right whitespace-nowrap">
                  $499.91
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </section>
    </div>
  );
};

export default SalesReport;