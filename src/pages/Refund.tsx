import React, { useState, useMemo } from "react";
import {
  RotateCcw,
  Clock,
  CheckCircle2,
  XCircle,
  Search,
  Eye,
  Table2,
  X,
} from "lucide-react";

type ReturnStatus = "Pending" | "Approved" | "Refunded" | "Rejected";

interface ReturnRequestRecord {
  id: string;
  returnNumber: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  productName: string;
  reason: string;
  requestedDate: string;
  orderAmount: number;
  refundAmount: number;
  status: ReturnStatus;
  adminNote?: string;
}

const INITIAL_RETURNS: ReturnRequestRecord[] = [
  {
    id: "ret-1",
    returnNumber: "RT-2041",
    orderNumber: "FX-1044",
    customerName: "Ibrahim Musa",
    customerEmail: "ibrahim.musa@example.com",
    productName: "Fast GaN 65W USB-C Charger",
    reason: "Item stopped charging after two days of use.",
    requestedDate: "Dec 01, 2026",
    orderAmount: 19500,
    refundAmount: 19500,
    status: "Refunded",
    adminNote: "Verified defective unit; full Naira refund issued.",
  },
  {
    id: "ret-2",
    returnNumber: "RT-2042",
    orderNumber: "FX-1042",
    customerName: "Chioma Nwosu",
    customerEmail: "chioma.nwosu@example.com",
    productName: "Lagos Linen Oversized Shirt",
    reason: "Received size Large instead of Medium.",
    requestedDate: "Dec 01, 2026",
    orderAmount: 16000,
    refundAmount: 16000,
    status: "Pending",
  },
  {
    id: "ret-3",
    returnNumber: "RT-2043",
    orderNumber: "FX-1039",
    customerName: "Damilola Adeyemi",
    customerEmail: "damilola.adeyemi@example.com",
    productName: "Stainless Electric Kettle 2.0L",
    reason: "Lid latch arrived loose.",
    requestedDate: "Nov 30, 2026",
    orderAmount: 14500,
    refundAmount: 14500,
    status: "Approved",
    adminNote: "Return pickup scheduled with dispatch rider.",
  },
  {
    id: "ret-4",
    returnNumber: "RT-2044",
    orderNumber: "FX-1035",
    customerName: "Sani Abdullahi",
    customerEmail: "sani.abdullahi@example.com",
    productName: "Organic Shea & Honey Body Butter",
    reason: "Changed mind after opening seal.",
    requestedDate: "Nov 29, 2026",
    orderAmount: 7500,
    refundAmount: 0,
    status: "Rejected",
    adminNote: "Opened hygiene/personal care item ineligible for return.",
  },
  {
    id: "ret-5",
    returnNumber: "RT-2045",
    orderNumber: "FX-1031",
    customerName: "Kemi Ogunleye",
    customerEmail: "kemi.ogunleye@example.com",
    productName: "Ergonomic Mesh Office Chair",
    reason: "Armrest bracket missing in box.",
    requestedDate: "Nov 28, 2026",
    orderAmount: 115000,
    refundAmount: 25000,
    status: "Pending",
  },
];

const STATUS_FILTERS: ("All" | ReturnStatus)[] = [
  "All",
  "Pending",
  "Approved",
  "Refunded",
  "Rejected",
];

const formatNaira = (amount: number): string =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);

const ReturnsAndRefunds: React.FC = () => {
  const [returnsList, setReturnsList] =
    useState<ReturnRequestRecord[]>(INITIAL_RETURNS);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<"All" | ReturnStatus>("All");

  // Review Modal State
  const [activeReturnId, setActiveReturnId] = useState<string | null>(null);
  const [refundInput, setRefundInput] = useState<string>("");
  const [noteInput, setNoteInput] = useState<string>("");

  const activeReturn = useMemo(
    () => returnsList.find((r) => r.id === activeReturnId) ?? null,
    [returnsList, activeReturnId]
  );

  const openReviewModal = (item: ReturnRequestRecord) => {
    setActiveReturnId(item.id);
    setRefundInput(String(item.refundAmount));
    setNoteInput(item.adminNote ?? "");
  };

  const closeReviewModal = () => {
    setActiveReturnId(null);
    setRefundInput("");
    setNoteInput("");
  };

  const handleDecision = (nextStatus: ReturnStatus) => {
    if (!activeReturn) return;
    const parsedRefund = Math.max(0, Number(refundInput) || 0);

    setReturnsList((prev) =>
      prev.map((item) =>
        item.id === activeReturn.id
          ? {
              ...item,
              status: nextStatus,
              refundAmount: nextStatus === "Rejected" ? 0 : parsedRefund,
              adminNote: noteInput.trim(),
            }
          : item
      )
    );

    closeReviewModal();
  };

  const filteredReturns = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return returnsList.filter((item) => {
      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;
      const matchesSearch =
        !q ||
        item.returnNumber.toLowerCase().includes(q) ||
        item.orderNumber.toLowerCase().includes(q) ||
        item.customerName.toLowerCase().includes(q) ||
        item.productName.toLowerCase().includes(q);

      return matchesStatus && matchesSearch;
    });
  }, [returnsList, searchQuery, statusFilter]);

  const stats = useMemo(() => {
    const totalRequests = returnsList.length;
    const pendingCount = returnsList.filter(
      (r) => r.status === "Pending"
    ).length;
    const totalRefundedAmount = returnsList
      .filter((r) => r.status === "Refunded")
      .reduce((sum, r) => sum + r.refundAmount, 0);
    const rejectedCount = returnsList.filter(
      (r) => r.status === "Rejected"
    ).length;

    return { totalRequests, pendingCount, totalRefundedAmount, rejectedCount };
  }, [returnsList]);

  const summaryCards = [
    {
      topLabel: "RETURN REQUESTS",
      value: String(stats.totalRequests),
      bottomLabel: "All Submitted Claims",
      icon: RotateCcw,
      iconClass: "bg-emerald-50 text-emerald-600",
    },
    {
      topLabel: "PENDING REVIEW",
      value: String(stats.pendingCount),
      bottomLabel: "Awaiting Admin Decision",
      icon: Clock,
      iconClass: "bg-amber-50 text-amber-600",
    },
    {
      topLabel: "TOTAL REFUNDED",
      value: formatNaira(stats.totalRefundedAmount),
      bottomLabel: "Disbursed to Customers",
      icon: CheckCircle2,
      iconClass: "bg-emerald-50 text-emerald-700",
    },
    {
      topLabel: "REJECTED CLAIMS",
      value: String(stats.rejectedCount),
      bottomLabel: "Declined Return Requests",
      icon: XCircle,
      iconClass: "bg-red-50 text-red-600",
    },
  ];

  const getStatusBadge = (status: ReturnStatus) => {
    switch (status) {
      case "Refunded":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
      case "Approved":
        return "bg-sky-50 text-sky-700 border-sky-200";
      case "Pending":
        return "bg-amber-50 text-amber-700 border-amber-200";
      case "Rejected":
      default:
        return "bg-red-50 text-red-700 border-red-200";
    }
  };

  return (
    <div className="min-h-full bg-slate-50 text-slate-900 p-2 sm:p-6 space-y-6">
      {/* Page Title & Breadcrumb */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <h1 className="text-xl font-bold text-slate-900">Returns & Refunds</h1>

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
              <span className="text-emerald-600">Orders</span>
            </li>
            <li className="text-slate-400">/</li>
            <li className="text-slate-400">Returns & Refunds</li>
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
            placeholder="Search return ID, order ID, customer, product..."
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

      {/* Returns & Refunds Table */}
      <section className="bg-white border border-slate-200/90 rounded-xl shadow-2xs overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200/90 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Table2 className="h-4 w-4 text-slate-500" />
            <h2 className="text-sm font-bold text-slate-900">
              Return & Refund Requests
            </h2>
          </div>

          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/80">
            {filteredReturns.length}{" "}
            {filteredReturns.length === 1 ? "request" : "requests"}
          </span>
        </div>

        {filteredReturns.length === 0 ? (
          <div className="p-10 text-center">
            <RotateCcw className="h-8 w-8 text-slate-400 mx-auto mb-2" />
            <p className="text-sm font-semibold text-slate-800">
              No return requests found
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Try adjusting your search query or status filter.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200/90 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <th className="py-3.5 px-5">RETURN ID</th>
                  <th className="py-3.5 px-4">CUSTOMER & ORDER</th>
                  <th className="py-3.5 px-4">PRODUCT</th>
                  <th className="py-3.5 px-4">DATE</th>
                  <th className="py-3.5 px-4 text-right">REFUND AMOUNT</th>
                  <th className="py-3.5 px-4 text-center">STATUS</th>
                  <th className="py-3.5 px-5 text-right">ACTION</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredReturns.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-slate-50/80 transition-colors"
                  >
                    <td className="py-3.5 px-5 font-semibold text-slate-900 whitespace-nowrap">
                      #{item.returnNumber}
                    </td>

                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <p className="font-semibold text-slate-800">
                        {item.customerName}
                      </p>
                      <p className="text-xs text-slate-400">
                        Order #{item.orderNumber}
                      </p>
                    </td>

                    <td className="py-3.5 px-4">
                      <p className="font-medium text-slate-800">
                        {item.productName}
                      </p>
                      <p className="text-xs text-slate-500 line-clamp-1 max-w-xs">
                        {item.reason}
                      </p>
                    </td>

                    <td className="py-3.5 px-4 text-slate-500 whitespace-nowrap">
                      {item.requestedDate}
                    </td>

                    <td className="py-3.5 px-4 text-right font-semibold text-slate-900 whitespace-nowrap">
                      {formatNaira(item.refundAmount)}
                    </td>

                    <td className="py-3.5 px-4 text-center whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusBadge(
                          item.status
                        )}`}
                      >
                        {item.status}
                      </span>
                    </td>

                    <td className="py-3.5 px-5 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => openReviewModal(item)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:border-emerald-600 hover:bg-emerald-50 hover:text-emerald-700 transition-colors cursor-pointer"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>Review</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Review & Refund Decision Modal */}
      {activeReturn && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="bg-white border border-slate-200 rounded-xl max-w-lg w-full p-5 shadow-lg space-y-4">
            <div className="flex items-start justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Return #{activeReturn.returnNumber} • Order #
                  {activeReturn.orderNumber}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {activeReturn.customerName} ({activeReturn.customerEmail})
                </p>
              </div>
              <button
                type="button"
                onClick={closeReviewModal}
                aria-label="Close return modal"
                className="p-1 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-3.5 space-y-1.5 text-sm">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-slate-800">
                  {activeReturn.productName}
                </span>
                <span className="text-xs font-medium text-slate-500">
                  Order Total: {formatNaira(activeReturn.orderAmount)}
                </span>
              </div>
              <p className="text-xs text-slate-600">
                <span className="font-semibold text-slate-700">Reason: </span>
                {activeReturn.reason}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="refund-amount-input"
                  className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5"
                >
                  REFUND AMOUNT (₦)
                </label>
                <input
                  id="refund-amount-input"
                  type="number"
                  min="0"
                  max={activeReturn.orderAmount}
                  value={refundInput}
                  onChange={(e) => setRefundInput(e.target.value)}
                  className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-800 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15"
                />
              </div>

              <div>
                <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  CURRENT STATUS
                </span>
                <div className="h-10 flex items-center">
                  <span
                    className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${getStatusBadge(
                      activeReturn.status
                    )}`}
                  >
                    {activeReturn.status}
                  </span>
                </div>
              </div>
            </div>

            <div>
              <label
                htmlFor="admin-return-note"
                className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5"
              >
                ADMIN NOTE
              </label>
              <textarea
                id="admin-return-note"
                rows={2}
                value={noteInput}
                onChange={(e) => setNoteInput(e.target.value)}
                placeholder="Add notes on inspection, pickup, or refund reference..."
                className="w-full rounded-lg border border-slate-200 bg-white p-3 text-sm text-slate-800 placeholder-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15"
              />
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => handleDecision("Rejected")}
                className="px-3.5 py-2 rounded-lg border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 text-xs font-semibold transition-colors cursor-pointer"
              >
                Reject
              </button>
              <button
                type="button"
                onClick={() => handleDecision("Approved")}
                className="px-3.5 py-2 rounded-lg border border-emerald-600 bg-white hover:bg-emerald-50 text-emerald-700 text-xs font-semibold transition-colors cursor-pointer"
              >
                Approve Return
              </button>
              <button
                type="button"
                onClick={() => handleDecision("Refunded")}
                className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                Issue Refund
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReturnsAndRefunds;