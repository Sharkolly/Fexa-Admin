import React, { useState, useMemo } from "react";
import {
  Wallet,
  Clock,
  CheckCircle2,
  AlertCircle,
  Search,
  Eye,
  Table2,
  X,
} from "lucide-react";

type PayoutStatus = "Pending" | "Processing" | "Paid" | "Failed";

interface VendorPayoutRecord {
  id: string;
  payoutCode: string;
  storeName: string;
  ownerName: string;
  bankName: string;
  accountNumber: string;
  periodLabel: string;
  grossSales: number;
  commissionAmount: number;
  netPayout: number;
  status: PayoutStatus;
  referenceNote?: string;
}

const INITIAL_PAYOUTS: VendorPayoutRecord[] = [
  {
    id: "pay-1",
    payoutCode: "FX-PAY-501",
    storeName: "KanoTech Hub",
    ownerName: "Sani Abdullahi",
    bankName: "GTBank",
    accountNumber: "0148291045",
    periodLabel: "Nov 16 – Nov 30, 2026",
    grossSales: 1240000,
    commissionAmount: 124000,
    netPayout: 1116000,
    status: "Pending",
  },
  {
    id: "pay-2",
    payoutCode: "FX-PAY-502",
    storeName: "Zaria Apparel",
    ownerName: "Amina Yusuf",
    bankName: "Access Bank",
    accountNumber: "0782193402",
    periodLabel: "Nov 16 – Nov 30, 2026",
    grossSales: 980000,
    commissionAmount: 117600,
    netPayout: 862400,
    status: "Paid",
    referenceNote: "Settled via NIP transfer",
  },
  {
    id: "pay-3",
    payoutCode: "FX-PAY-503",
    storeName: "Ikeja Home Goods",
    ownerName: "Tunde Bakare",
    bankName: "Zenith Bank",
    accountNumber: "2219048371",
    periodLabel: "Nov 16 – Nov 30, 2026",
    grossSales: 650000,
    commissionAmount: 65000,
    netPayout: 585000,
    status: "Processing",
  },
  {
    id: "pay-4",
    payoutCode: "FX-PAY-504",
    storeName: "Abuja Workspace",
    ownerName: "Chinedu Okafor",
    bankName: "First Bank",
    accountNumber: "3094817265",
    periodLabel: "Nov 16 – Nov 30, 2026",
    grossSales: 540000,
    commissionAmount: 43200,
    netPayout: 496800,
    status: "Pending",
  },
  {
    id: "pay-5",
    payoutCode: "FX-PAY-505",
    storeName: "Metro Gadgets NG",
    ownerName: "Ibrahim Musa",
    bankName: "UBA",
    accountNumber: "2049182736",
    periodLabel: "Nov 01 – Nov 15, 2026",
    grossSales: 120000,
    commissionAmount: 12000,
    netPayout: 108000,
    status: "Failed",
    referenceNote: "Account name mismatch; verify bank details",
  },
];

const STATUS_FILTERS: ("All" | PayoutStatus)[] = [
  "All",
  "Pending",
  "Processing",
  "Paid",
  "Failed",
];

const formatNaira = (amount: number): string =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);

const VendorPayouts: React.FC = () => {
  const [payouts, setPayouts] = useState<VendorPayoutRecord[]>(INITIAL_PAYOUTS);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<"All" | PayoutStatus>("All");
  const [selectedPayoutId, setSelectedPayoutId] = useState<string | null>(null);
  const [noteInput, setNoteInput] = useState<string>("");

  const selectedPayout = useMemo(
    () => payouts.find((p) => p.id === selectedPayoutId) ?? null,
    [payouts, selectedPayoutId]
  );

  const openPayoutModal = (record: VendorPayoutRecord) => {
    setSelectedPayoutId(record.id);
    setNoteInput(record.referenceNote ?? "");
  };

  const closePayoutModal = () => {
    setSelectedPayoutId(null);
    setNoteInput("");
  };

  const handleStatusUpdate = (id: string, nextStatus: PayoutStatus) => {
    setPayouts((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status: nextStatus,
              referenceNote: noteInput.trim() || item.referenceNote,
            }
          : item
      )
    );
    closePayoutModal();
  };

  const filteredPayouts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return payouts.filter((item) => {
      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;
      const matchesSearch =
        !q ||
        item.payoutCode.toLowerCase().includes(q) ||
        item.storeName.toLowerCase().includes(q) ||
        item.ownerName.toLowerCase().includes(q) ||
        item.bankName.toLowerCase().includes(q);

      return matchesStatus && matchesSearch;
    });
  }, [payouts, searchQuery, statusFilter]);

  const stats = useMemo(() => {
    const pendingNet = payouts
      .filter((p) => p.status === "Pending" || p.status === "Processing")
      .reduce((sum, p) => sum + p.netPayout, 0);
    const paidNet = payouts
      .filter((p) => p.status === "Paid")
      .reduce((sum, p) => sum + p.netPayout, 0);
    const totalCommission = payouts.reduce(
      (sum, p) => sum + p.commissionAmount,
      0
    );
    const failedCount = payouts.filter((p) => p.status === "Failed").length;

    return { pendingNet, paidNet, totalCommission, failedCount };
  }, [payouts]);

  const summaryCards = [
    {
      topLabel: "PENDING PAYOUTS",
      value: formatNaira(stats.pendingNet),
      bottomLabel: "Queued for Settlement",
      icon: Clock,
      iconClass: "bg-amber-50 text-amber-600",
    },
    {
      topLabel: "PAID OUT",
      value: formatNaira(stats.paidNet),
      bottomLabel: "Transferred to Vendors",
      icon: CheckCircle2,
      iconClass: "bg-emerald-50 text-emerald-700",
    },
    {
      topLabel: "PLATFORM COMMISSION",
      value: formatNaira(stats.totalCommission),
      bottomLabel: "FEXA Earned Fees",
      icon: Wallet,
      iconClass: "bg-emerald-50 text-emerald-600",
    },
    {
      topLabel: "FAILED TRANSFERS",
      value: String(stats.failedCount),
      bottomLabel: "Needs Bank Verification",
      icon: AlertCircle,
      iconClass: "bg-red-50 text-red-600",
    },
  ];

  const getStatusBadgeClass = (status: PayoutStatus) => {
    switch (status) {
      case "Paid":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
      case "Processing":
        return "bg-sky-50 text-sky-700 border-sky-200";
      case "Pending":
        return "bg-amber-50 text-amber-700 border-amber-200";
      case "Failed":
      default:
        return "bg-red-50 text-red-700 border-red-200";
    }
  };

  return (
    <div className="min-h-full bg-slate-50 text-slate-900 p-2 sm:p-6 space-y-6">
      {/* Page Title & Breadcrumb */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <h1 className="text-xl font-bold text-slate-900">Vendor Payouts</h1>

        <nav
          aria-label="Breadcrumb"
          className="text-xs font-medium text-slate-500"
        >
          <ol className="flex items-center gap-1.5">
            <li>
              <span className="text-emerald-600">Home</span>
            </li>
            <li className="text-slate-400">/</li>
            <li>
              <span className="text-emerald-600">Vendors</span>
            </li>
            <li className="text-slate-400">/</li>
            <li className="text-slate-400">Payouts</li>
          </ol>
        </nav>
      </div>

      {/* 4 Summary Cards */}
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

      {/* Search & Status Filter Bar */}
      <section className="bg-white border border-slate-200/90 rounded-xl p-4 sm:p-5 shadow-2xs flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="relative w-full md:max-w-sm">
          <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search payout ID, store, owner, or bank..."
            className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50/70 pl-9 pr-3.5 text-sm text-slate-800 placeholder-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/15"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {STATUS_FILTERS.map((st) => {
            const active = statusFilter === st;
            return (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-emerald-600 text-white shadow-2xs"
                    : "bg-slate-100 text-slate-600 hover:bg-emerald-50 hover:text-emerald-700"
                }`}
              >
                {st}
              </button>
            );
          })}
        </div>
      </section>

      {/* Payouts Table */}
      <section className="bg-white border border-slate-200/90 rounded-xl shadow-2xs overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200/90 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Table2 className="h-4 w-4 text-slate-500" />
            <h2 className="text-sm font-bold text-slate-900">
              Payout Settlements
            </h2>
          </div>

          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/80">
            {filteredPayouts.length}{" "}
            {filteredPayouts.length === 1 ? "payout" : "payouts"}
          </span>
        </div>

        {filteredPayouts.length === 0 ? (
          <div className="p-10 text-center">
            <Wallet className="h-8 w-8 text-slate-400 mx-auto mb-2" />
            <p className="text-sm font-semibold text-slate-800">
              No payouts found
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Try adjusting your search query or payout status filter.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200/90 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <th className="py-3.5 px-5">PAYOUT & VENDOR</th>
                  <th className="py-3.5 px-4">PERIOD</th>
                  <th className="py-3.5 px-4 text-right">GROSS SALES</th>
                  <th className="py-3.5 px-4 text-right">COMMISSION</th>
                  <th className="py-3.5 px-4 text-right">NET PAYOUT</th>
                  <th className="py-3.5 px-4 text-center">STATUS</th>
                  <th className="py-3.5 px-5 text-right">ACTION</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredPayouts.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-slate-50/80 transition-colors"
                  >
                    <td className="py-3.5 px-5 whitespace-nowrap">
                      <p className="font-semibold text-slate-900">
                        {item.storeName}
                      </p>
                      <p className="text-xs text-slate-400">
                        {item.payoutCode} • {item.ownerName}
                      </p>
                    </td>

                    <td className="py-3.5 px-4 text-slate-500 whitespace-nowrap">
                      {item.periodLabel}
                    </td>

                    <td className="py-3.5 px-4 text-right font-medium text-slate-700 whitespace-nowrap">
                      {formatNaira(item.grossSales)}
                    </td>

                    <td className="py-3.5 px-4 text-right font-medium text-slate-500 whitespace-nowrap">
                      -{formatNaira(item.commissionAmount)}
                    </td>

                    <td className="py-3.5 px-4 text-right font-bold text-slate-900 whitespace-nowrap">
                      {formatNaira(item.netPayout)}
                    </td>

                    <td className="py-3.5 px-4 text-center whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusBadgeClass(
                          item.status
                        )}`}
                      >
                        {item.status}
                      </span>
                    </td>

                    <td className="py-3.5 px-5 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => openPayoutModal(item)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:border-emerald-600 hover:bg-emerald-50 hover:text-emerald-700 transition-colors cursor-pointer"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>Manage</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Payout Settlement Modal */}
      {selectedPayout && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="bg-white border border-slate-200 rounded-xl max-w-md w-full p-5 shadow-lg space-y-4">
            <div className="flex items-start justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  {selectedPayout.storeName} • {selectedPayout.payoutCode}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {selectedPayout.periodLabel}
                </p>
              </div>
              <button
                type="button"
                onClick={closePayoutModal}
                aria-label="Close payout modal"
                className="p-1 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-3.5 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Bank Account:</span>
                <span className="font-medium text-slate-800">
                  {selectedPayout.bankName} • {selectedPayout.accountNumber}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Gross Sales:</span>
                <span className="font-medium text-slate-800">
                  {formatNaira(selectedPayout.grossSales)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Commission Deducted:</span>
                <span className="font-medium text-slate-600">
                  -{formatNaira(selectedPayout.commissionAmount)}
                </span>
              </div>
              <div className="flex justify-between pt-1.5 border-t border-slate-200/70">
                <span className="font-semibold text-slate-700">
                  Net Payout Amount:
                </span>
                <span className="text-sm font-bold text-emerald-700">
                  {formatNaira(selectedPayout.netPayout)}
                </span>
              </div>
            </div>

            <div>
              <label
                htmlFor="payout-reference-note"
                className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5"
              >
                SETTLEMENT / REFERENCE NOTE
              </label>
              <input
                id="payout-reference-note"
                type="text"
                value={noteInput}
                onChange={(e) => setNoteInput(e.target.value)}
                placeholder="e.g., Session ID or transfer note"
                className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-800 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15"
              />
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2 pt-2 border-t border-slate-100">
              {selectedPayout.status !== "Failed" && (
                <button
                  type="button"
                  onClick={() => handleStatusUpdate(selectedPayout.id, "Failed")}
                  className="px-3.5 py-2 rounded-lg border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 text-xs font-semibold transition-colors cursor-pointer"
                >
                  Mark Failed
                </button>
              )}
              {selectedPayout.status !== "Processing" && (
                <button
                  type="button"
                  onClick={() =>
                    handleStatusUpdate(selectedPayout.id, "Processing")
                  }
                  className="px-3.5 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-colors cursor-pointer"
                >
                  Mark Processing
                </button>
              )}
              <button
                type="button"
                onClick={() => handleStatusUpdate(selectedPayout.id, "Paid")}
                className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                Mark as Paid
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VendorPayouts;