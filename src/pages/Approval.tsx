import React, { useState, useMemo } from "react";
import {
  UserCheck,
  Clock,
  CheckCircle2,
  XCircle,
  Search,
  Eye,
  Table2,
  X,
} from "lucide-react";

type ApprovalStatus = "Pending" | "Approved" | "Rejected";

interface VendorApplicationRecord {
  id: string;
  applicationCode: string;
  storeName: string;
  ownerName: string;
  email: string;
  phone: string;
  city: string;
  category: string;
  registrationNumber: string;
  submittedDate: string;
  status: ApprovalStatus;
  reviewNote?: string;
}

const INITIAL_APPLICATIONS: VendorApplicationRecord[] = [
  {
    id: "app-1",
    applicationCode: "FX-APP-701",
    storeName: "Abuja Workspace",
    ownerName: "Chinedu Okafor",
    email: "sales@abujaworkspace.ng",
    phone: "+234 706 445 8192",
    city: "Abuja",
    category: "Furniture",
    registrationNumber: "BN-3849201",
    submittedDate: "Dec 01, 2026",
    status: "Pending",
  },
  {
    id: "app-2",
    applicationCode: "FX-APP-702",
    storeName: "Enugu Naturals",
    ownerName: "Ngozi Eze",
    email: "care@enugunaturals.ng",
    phone: "+234 816 730 5521",
    city: "Enugu",
    category: "Beauty & Care",
    registrationNumber: "RC-1948271",
    submittedDate: "Nov 30, 2026",
    status: "Pending",
  },
  {
    id: "app-3",
    applicationCode: "FX-APP-703",
    storeName: "Peak Electronics NG",
    ownerName: "Sani Abdullahi",
    email: "support@peakelectronics.ng",
    phone: "+234 803 512 9044",
    city: "Kano",
    category: "Electronics",
    registrationNumber: "RC-2049118",
    submittedDate: "Nov 28, 2026",
    status: "Approved",
    reviewNote: "Business registration and contact details verified.",
  },
  {
    id: "app-4",
    applicationCode: "FX-APP-704",
    storeName: "Savannah Threads",
    ownerName: "Amina Yusuf",
    email: "hello@savannahthreads.ng",
    phone: "+234 809 221 6678",
    city: "Lagos",
    category: "Fashion",
    registrationNumber: "BN-4410293",
    submittedDate: "Nov 26, 2026",
    status: "Approved",
    reviewNote: "Storefront and catalog samples approved.",
  },
  {
    id: "app-5",
    applicationCode: "FX-APP-705",
    storeName: "QuickDeal Hub",
    ownerName: "Ibrahim Musa",
    email: "quickdeal@example.com",
    phone: "+234 802 918 4410",
    city: "Port Harcourt",
    category: "Electronics",
    registrationNumber: "Pending CAC",
    submittedDate: "Nov 24, 2026",
    status: "Rejected",
    reviewNote: "Incomplete business registration details provided.",
  },
];

const STATUS_FILTERS: ("All" | ApprovalStatus)[] = [
  "All",
  "Pending",
  "Approved",
  "Rejected",
];

const VendorApprovalsPage: React.FC = () => {
  const [applications, setApplications] =
    useState<VendorApplicationRecord[]>(INITIAL_APPLICATIONS);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<"All" | ApprovalStatus>(
    "All"
  );
  const [selectedAppId, setSelectedAppId] = useState<string | null>(null);
  const [noteInput, setNoteInput] = useState<string>("");

  const selectedApplication = useMemo(
    () => applications.find((a) => a.id === selectedAppId) ?? null,
    [applications, selectedAppId]
  );

  const openReviewModal = (record: VendorApplicationRecord) => {
    setSelectedAppId(record.id);
    setNoteInput(record.reviewNote ?? "");
  };

  const closeReviewModal = () => {
    setSelectedAppId(null);
    setNoteInput("");
  };

  const handleDecision = (id: string, nextStatus: ApprovalStatus) => {
    setApplications((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status: nextStatus,
              reviewNote: noteInput.trim() || item.reviewNote,
            }
          : item
      )
    );
    closeReviewModal();
  };

  const filteredApplications = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return applications.filter((item) => {
      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;
      const matchesSearch =
        !q ||
        item.storeName.toLowerCase().includes(q) ||
        item.ownerName.toLowerCase().includes(q) ||
        item.applicationCode.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.city.toLowerCase().includes(q);

      return matchesStatus && matchesSearch;
    });
  }, [applications, searchQuery, statusFilter]);

  const stats = useMemo(() => {
    const total = applications.length;
    const pending = applications.filter((a) => a.status === "Pending").length;
    const approved = applications.filter(
      (a) => a.status === "Approved"
    ).length;
    const rejected = applications.filter(
      (a) => a.status === "Rejected"
    ).length;

    return { total, pending, approved, rejected };
  }, [applications]);

  const summaryCards = [
    {
      topLabel: "TOTAL APPLICATIONS",
      value: String(stats.total),
      bottomLabel: "Submitted Seller Requests",
      icon: UserCheck,
      iconClass: "bg-emerald-50 text-emerald-600",
    },
    {
      topLabel: "PENDING REVIEW",
      value: String(stats.pending),
      bottomLabel: "Awaiting Verification",
      icon: Clock,
      iconClass: "bg-amber-50 text-amber-600",
    },
    {
      topLabel: "APPROVED",
      value: String(stats.approved),
      bottomLabel: "Onboarded Vendors",
      icon: CheckCircle2,
      iconClass: "bg-emerald-50 text-emerald-700",
    },
    {
      topLabel: "REJECTED",
      value: String(stats.rejected),
      bottomLabel: "Declined Applications",
      icon: XCircle,
      iconClass: "bg-red-50 text-red-600",
    },
  ];

  const getStatusBadgeClass = (status: ApprovalStatus) => {
    switch (status) {
      case "Approved":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
      case "Pending":
        return "bg-amber-50 text-amber-700 border-amber-200";
      case "Rejected":
      default:
        return "bg-red-50 text-red-700 border-red-200";
    }
  };

  return (
    <div className="min-h-full bg-slate-50 text-slate-900 p-4 sm:p-6 space-y-6">
      {/* Page Title & Breadcrumb */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <h1 className="text-xl font-bold text-slate-900">Vendor Approvals</h1>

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
            <li className="text-slate-400">Approvals</li>
          </ol>
        </nav>
      </div>

      {/* 4 Summary Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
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
            placeholder="Search store, owner, ID, category, or city..."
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

      {/* Applications Table */}
      <section className="bg-white border border-slate-200/90 rounded-xl shadow-2xs overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200/90 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Table2 className="h-4 w-4 text-slate-500" />
            <h2 className="text-sm font-bold text-slate-900">
              Vendor Onboarding Queue
            </h2>
          </div>

          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/80">
            {filteredApplications.length}{" "}
            {filteredApplications.length === 1 ? "application" : "applications"}
          </span>
        </div>

        {filteredApplications.length === 0 ? (
          <div className="p-10 text-center">
            <UserCheck className="h-8 w-8 text-slate-400 mx-auto mb-2" />
            <p className="text-sm font-semibold text-slate-800">
              No vendor applications found
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Try clearing your search or changing the approval status filter.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200/90 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <th className="py-3.5 px-5">STORE & OWNER</th>
                  <th className="py-3.5 px-4">CATEGORY</th>
                  <th className="py-3.5 px-4">CITY</th>
                  <th className="py-3.5 px-4">SUBMITTED</th>
                  <th className="py-3.5 px-4 text-center">STATUS</th>
                  <th className="py-3.5 px-5 text-right">ACTION</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredApplications.map((app) => (
                  <tr
                    key={app.id}
                    className="hover:bg-slate-50/80 transition-colors"
                  >
                    <td className="py-3.5 px-5 whitespace-nowrap">
                      <p className="font-semibold text-slate-900">
                        {app.storeName}
                      </p>
                      <p className="text-xs text-slate-400">
                        {app.ownerName} • {app.applicationCode}
                      </p>
                    </td>

                    <td className="py-3.5 px-4 text-slate-600 whitespace-nowrap">
                      {app.category}
                    </td>

                    <td className="py-3.5 px-4 text-slate-600 whitespace-nowrap">
                      {app.city}
                    </td>

                    <td className="py-3.5 px-4 text-slate-500 whitespace-nowrap">
                      {app.submittedDate}
                    </td>

                    <td className="py-3.5 px-4 text-center whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusBadgeClass(
                          app.status
                        )}`}
                      >
                        {app.status}
                      </span>
                    </td>

                    <td className="py-3.5 px-5 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => openReviewModal(app)}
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

      {/* Vendor Approval Review Modal */}
      {selectedApplication && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="bg-white border border-slate-200 rounded-xl max-w-md w-full p-5 shadow-lg space-y-4">
            <div className="flex items-start justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  {selectedApplication.storeName}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {selectedApplication.applicationCode} • Submitted{" "}
                  {selectedApplication.submittedDate}
                </p>
              </div>
              <button
                type="button"
                onClick={closeReviewModal}
                aria-label="Close application modal"
                className="p-1 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-3.5 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Owner:</span>
                <span className="font-medium text-slate-800">
                  {selectedApplication.ownerName}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Email:</span>
                <span className="font-medium text-slate-800">
                  {selectedApplication.email}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Phone / City:</span>
                <span className="font-medium text-slate-800">
                  {selectedApplication.phone} • {selectedApplication.city}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Category / Reg No:</span>
                <span className="font-semibold text-emerald-700">
                  {selectedApplication.category} •{" "}
                  {selectedApplication.registrationNumber}
                </span>
              </div>
            </div>

            <div>
              <label
                htmlFor="approval-review-note"
                className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5"
              >
                REVIEW NOTE
              </label>
              <textarea
                id="approval-review-note"
                rows={2}
                value={noteInput}
                onChange={(e) => setNoteInput(e.target.value)}
                placeholder="Add verification note or reason for decision..."
                className="w-full rounded-lg border border-slate-200 bg-white p-3 text-sm text-slate-800 placeholder-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15"
              />
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() =>
                  handleDecision(selectedApplication.id, "Rejected")
                }
                className="px-3.5 py-2 rounded-lg border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 text-xs font-semibold transition-colors cursor-pointer"
              >
                Reject
              </button>
              <button
                type="button"
                onClick={() =>
                  handleDecision(selectedApplication.id, "Approved")
                }
                className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                Approve Vendor
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VendorApprovalsPage;