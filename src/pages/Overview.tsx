import React, { useState } from "react";
import {
  Banknote,
  ShoppingCart,
  Package,
  Users,
  RefreshCw,
  ArrowUpRight,
  Table2,
} from "lucide-react";

type PeriodFilter = "Today" | "Last 7 Days" | "Last 30 Days" | "This Month";

interface RecentOrderRow {
  id: string;
  customer: string;
  date: string;
  amount: string;
  status: "Delivered" | "Pending" | "Processing" | "Cancelled";
}

const PERIOD_FILTERS: PeriodFilter[] = [
  "Today",
  "Last 7 Days",
  "Last 30 Days",
  "This Month",
];

const RECENT_ORDERS: RecentOrderRow[] = [
  {
    id: "#FX-1048",
    customer: "Chinedu Okafor",
    date: "Dec 02, 2026",
    amount: "₦48,500",
    status: "Delivered",
  },
  {
    id: "#FX-1047",
    customer: "Amina Yusuf",
    date: "Dec 02, 2026",
    amount: "₦125,000",
    status: "Processing",
  },
  {
    id: "#FX-1046",
    customer: "Tunde Bakare",
    date: "Dec 01, 2026",
    amount: "₦32,000",
    status: "Pending",
  },
  {
    id: "#FX-1045",
    customer: "Ngozi Eze",
    date: "Dec 01, 2026",
    amount: "₦89,000",
    status: "Delivered",
  },
  {
    id: "#FX-1044",
    customer: "Ibrahim Musa",
    date: "Nov 30, 2026",
    amount: "₦19,500",
    status: "Cancelled",
  },
];

const DashboardOverview: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] =
    useState<PeriodFilter>("This Month");
  const [refreshing, setRefreshing] = useState<boolean>(false);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 500);
  };

  const kpiCards = [
    {
      topLabel: "TOTAL REVENUE",
      value: "₦6,420,000",
      bottomLabel: "Gross Sales",
      icon: Banknote,
      iconClass: "bg-emerald-50 text-emerald-600",
    },
    {
      topLabel: "TOTAL ORDERS",
      value: "278",
      bottomLabel: "All Marketplace Orders",
      icon: ShoppingCart,
      iconClass: "bg-emerald-50 text-emerald-700",
    },
    {
      topLabel: "TOTAL PRODUCTS",
      value: "312",
      bottomLabel: "Active Catalog Items",
      icon: Package,
      iconClass: "bg-emerald-50 text-emerald-600",
    },
    {
      topLabel: "TOTAL CUSTOMERS",
      value: "890",
      bottomLabel: "Registered Buyers",
      icon: Users,
      iconClass: "bg-emerald-50 text-emerald-700",
    },
  ];

  const getStatusBadgeClass = (status: RecentOrderRow["status"]) => {
    switch (status) {
      case "Delivered":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
      case "Processing":
        return "bg-sky-50 text-sky-700 border-sky-200";
      case "Pending":
        return "bg-amber-50 text-amber-700 border-amber-200";
      case "Cancelled":
      default:
        return "bg-red-50 text-red-700 border-red-200";
    }
  };

  return (
    <div className="min-h-full bg-slate-50 text-slate-900 p-4 sm:p-6 space-y-6">
      {/* Page Title & Breadcrumb */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <h1 className="text-xl font-bold text-slate-900">Dashboard Overview</h1>

        <nav
          aria-label="Breadcrumb"
          className="text-xs font-medium text-slate-500"
        >
          <ol className="flex items-center gap-1.5">
            <li>
              <span className="text-emerald-600">Home</span>
            </li>
            <li className="text-slate-400">/</li>
            <li className="text-slate-400">Overview</li>
          </ol>
        </nav>
      </div>

      {/* Period Filter & Refresh Bar */}
      <section className="bg-white border border-slate-200/90 rounded-xl p-4 sm:p-5 shadow-2xs flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {PERIOD_FILTERS.map((period) => {
            const active = selectedPeriod === period;
            return (
              <button
                key={period}
                type="button"
                onClick={() => setSelectedPeriod(period)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-emerald-600 text-white shadow-2xs"
                    : "bg-slate-100 text-slate-600 hover:bg-emerald-50 hover:text-emerald-700"
                }`}
              >
                {period}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleRefresh}
          disabled={refreshing}
          className="h-9 self-start md:self-auto inline-flex items-center justify-center gap-2 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-sm font-medium shadow-2xs transition-colors cursor-pointer"
        >
          <RefreshCw
            className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`}
          />
          <span>{refreshing ? "Refreshing..." : "Refresh"}</span>
        </button>
      </section>

      {/* 4 KPI Summary Cards */}
      <section className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiCards.map((card) => {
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
                  className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 ${card.iconClass}`}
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

      {/* Recent Orders Table */}
      <section className="bg-white border border-slate-200/90 rounded-xl shadow-2xs overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200/90 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Table2 className="h-4 w-4 text-slate-500" />
            <h2 className="text-sm font-bold text-slate-900">Recent Orders</h2>
          </div>

          <a
            href="/admin/orders"
            className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 hover:text-emerald-700 transition-colors"
          >
            <span>View All</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200/90 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <th className="py-3.5 px-5">ORDER ID</th>
                <th className="py-3.5 px-4">CUSTOMER</th>
                <th className="py-3.5 px-4">DATE</th>
                <th className="py-3.5 px-4 text-right">AMOUNT</th>
                <th className="py-3.5 px-5 text-right">STATUS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {RECENT_ORDERS.map((order) => (
                <tr
                  key={order.id}
                  className="hover:bg-slate-50/80 transition-colors"
                >
                  <td className="py-3.5 px-5 font-semibold text-slate-900 whitespace-nowrap">
                    {order.id}
                  </td>
                  <td className="py-3.5 px-4 font-medium text-slate-700 whitespace-nowrap">
                    {order.customer}
                  </td>
                  <td className="py-3.5 px-4 text-slate-500 whitespace-nowrap">
                    {order.date}
                  </td>
                  <td className="py-3.5 px-4 text-right font-semibold text-slate-900 whitespace-nowrap">
                    {order.amount}
                  </td>
                  <td className="py-3.5 px-5 text-right whitespace-nowrap">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusBadgeClass(
                        order.status
                      )}`}
                    >
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default DashboardOverview;