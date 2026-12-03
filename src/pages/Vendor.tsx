import React, { useState, useMemo } from "react";
import {
  Store,
  UserCheck,
  Clock,
  Banknote,
  Search,
  Eye,
  Table2,
  X,
} from "lucide-react";

type VendorStatus = "Active" | "Pending" | "Suspended";

interface VendorRecord {
  id: string;
  vendorCode: string;
  storeName: string;
  ownerName: string;
  email: string;
  phone: string;
  city: string;
  joinedDate: string;
  productsCount: number;
  commissionRate: number;
  totalRevenue: number;
  status: VendorStatus;
}

const INITIAL_VENDORS: VendorRecord[] = [
  {
    id: "vnd-1",
    vendorCode: "FX-VND-301",
    storeName: "KanoTech Hub",
    ownerName: "Sani Abdullahi",
    email: "hello@kanotechhub.ng",
    phone: "+234 803 512 9044",
    city: "Kano",
    joinedDate: "Jul 18, 2026",
    productsCount: 84,
    commissionRate: 10,
    totalRevenue: 2480000,
    status: "Active",
  },
  {
    id: "vnd-2",
    vendorCode: "FX-VND-302",
    storeName: "Zaria Apparel",
    ownerName: "Amina Yusuf",
    email: "orders@zariaapparel.ng",
    phone: "+234 809 221 6678",
    city: "Lagos",
    joinedDate: "Aug 04, 2026",
    productsCount: 96,
    commissionRate: 12,
    totalRevenue: 1945000,
    status: "Active",
  },
  {
    id: "vnd-3",
    vendorCode: "FX-VND-303",
    storeName: "Ikeja Home Goods",
    ownerName: "Tunde Bakare",
    email: "support@ikejahome.ng",
    phone: "+234 812 884 3019",
    city: "Lagos",
    joinedDate: "Sep 12, 2026",
    productsCount: 53,
    commissionRate: 10,
    totalRevenue: 1120000,
    status: "Active",
  },
  {
    id: "vnd-4",
    vendorCode: "FX-VND-304",
    storeName: "Abuja Workspace",
    ownerName: "Chinedu Okafor",
    email: "sales@abujaworkspace.ng",
    phone: "+234 706 445 8192",
    city: "Abuja",
    joinedDate: "Nov 22, 2026",
    productsCount: 29,
    commissionRate: 8,
    totalRevenue: 540000,
    status: "Pending",
  },
  {
    id: "vnd-5",
    vendorCode: "FX-VND-305",
    storeName: "Enugu Naturals",
    ownerName: "Ngozi Eze",
    email: "care@enugunaturals.ng",
    phone: "+234 816 730 5521",
    city: "Enugu",
    joinedDate: "Nov 29, 2026",
    productsCount: 18,
    commissionRate: 12,
    totalRevenue: 215000,
    status: "Pending",
  },
  {
    id: "vnd-6",
    vendorCode: "FX-VND-306",
    storeName: "Metro Gadgets NG",
    ownerName: "Ibrahim Musa",
    email: "info@metrogadgets.ng",
    phone: "+234 802 918 4410",
    city: "Port Harcourt",
    joinedDate: "Aug 27, 2026",
    productsCount: 14,
    commissionRate: 10,
    totalRevenue: 120000,
    status: "Suspended",
  },
];

const STATUS_FILTERS: ("All" | VendorStatus)[] = [
  "All",
  "Active",
  "Pending",
  "Suspended",
];

const formatNaira = (amount: number): string =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);

const VendorsPage: React.FC = () => {
  const [vendors, setVendors] = useState<VendorRecord[]>(INITIAL_VENDORS);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<"All" | VendorStatus>("All");
  const [selectedVendorId, setSelectedVendorId] = useState<string | null>(null);

  const selectedVendor = useMemo(
    () => vendors.find((v) => v.id === selectedVendorId) ?? null,
    [vendors, selectedVendorId]
  );

  const filteredVendors = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return vendors.filter((vendor) => {
      const matchesStatus =
        statusFilter === "All" || vendor.status === statusFilter;
      const matchesSearch =
        !q ||
        vendor.storeName.toLowerCase().includes(q) ||
        vendor.ownerName.toLowerCase().includes(q) ||
        vendor.vendorCode.toLowerCase().includes(q) ||
        vendor.city.toLowerCase().includes(q);

      return matchesStatus && matchesSearch;
    });
  }, [vendors, searchQuery, statusFilter]);

  const stats = useMemo(() => {
    const total = vendors.length;
    const active = vendors.filter((v) => v.status === "Active").length;
    const pending = vendors.filter((v) => v.status === "Pending").length;
    const totalRevenue = vendors.reduce((sum, v) => sum + v.totalRevenue, 0);

    return { total, active, pending, totalRevenue };
  }, [vendors]);

  const summaryCards = [
    {
      topLabel: "TOTAL VENDORS",
      value: String(stats.total),
      bottomLabel: "Registered Marketplace Sellers",
      icon: Store,
      iconClass: "bg-emerald-50 text-emerald-600",
    },
    {
      topLabel: "ACTIVE VENDORS",
      value: String(stats.active),
      bottomLabel: "Approved & Selling",
      icon: UserCheck,
      iconClass: "bg-emerald-50 text-emerald-700",
    },
    {
      topLabel: "PENDING APPROVAL",
      value: String(stats.pending),
      bottomLabel: "Awaiting Verification",
      icon: Clock,
      iconClass: "bg-amber-50 text-amber-600",
    },
    {
      topLabel: "VENDOR SALES",
      value: formatNaira(stats.totalRevenue),
      bottomLabel: "Gross Seller Revenue",
      icon: Banknote,
      iconClass: "bg-emerald-50 text-emerald-600",
    },
  ];

  const updateVendorStatus = (id: string, nextStatus: VendorStatus) => {
    setVendors((prev) =>
      prev.map((vnd) => (vnd.id === id ? { ...vnd, status: nextStatus } : vnd))
    );
  };

  const getStatusBadgeClass = (status: VendorStatus) => {
    switch (status) {
      case "Active":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
      case "Pending":
        return "bg-amber-50 text-amber-700 border-amber-200";
      case "Suspended":
      default:
        return "bg-red-50 text-red-700 border-red-200";
    }
  };

  return (
    <div className="min-h-full bg-slate-50 text-slate-900 p-4 sm:p-6 space-y-6">
      {/* Page Title & Breadcrumb */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <h1 className="text-xl font-bold text-slate-900">Vendors</h1>

        <nav
          aria-label="Breadcrumb"
          className="text-xs font-medium text-slate-500"
        >
          <ol className="flex items-center gap-1.5">
            <li>
              <span className="text-emerald-600">Home</span>
            </li>
            <li className="text-slate-400">/</li>
            <li className="text-slate-400">Vendors</li>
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
            placeholder="Search store, owner, ID, or city..."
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

      {/* Vendors Table */}
      <section className="bg-white border border-slate-200/90 rounded-xl shadow-2xs overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200/90 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Table2 className="h-4 w-4 text-slate-500" />
            <h2 className="text-sm font-bold text-slate-900">
              Vendors Directory
            </h2>
          </div>

          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/80">
            {filteredVendors.length}{" "}
            {filteredVendors.length === 1 ? "vendor" : "vendors"}
          </span>
        </div>

        {filteredVendors.length === 0 ? (
          <div className="p-10 text-center">
            <Store className="h-8 w-8 text-slate-400 mx-auto mb-2" />
            <p className="text-sm font-semibold text-slate-800">
              No vendors found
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
                  <th className="py-3.5 px-5">VENDOR STORE</th>
                  <th className="py-3.5 px-4">CITY</th>
                  <th className="py-3.5 px-4 text-center">PRODUCTS</th>
                  <th className="py-3.5 px-4 text-center">COMMISSION</th>
                  <th className="py-3.5 px-4 text-right">REVENUE</th>
                  <th className="py-3.5 px-4 text-center">STATUS</th>
                  <th className="py-3.5 px-5 text-right">ACTION</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredVendors.map((vendor) => (
                  <tr
                    key={vendor.id}
                    className="hover:bg-slate-50/80 transition-colors"
                  >
                    <td className="py-3.5 px-5 whitespace-nowrap">
                      <p className="font-semibold text-slate-900">
                        {vendor.storeName}
                      </p>
                      <p className="text-xs text-slate-400">
                        {vendor.ownerName} • {vendor.vendorCode}
                      </p>
                    </td>

                    <td className="py-3.5 px-4 text-slate-600 whitespace-nowrap">
                      {vendor.city}
                    </td>

                    <td className="py-3.5 px-4 text-center font-semibold text-slate-800 whitespace-nowrap">
                      {vendor.productsCount}
                    </td>

                    <td className="py-3.5 px-4 text-center font-medium text-slate-700 whitespace-nowrap">
                      {vendor.commissionRate}%
                    </td>

                    <td className="py-3.5 px-4 text-right font-semibold text-slate-900 whitespace-nowrap">
                      {formatNaira(vendor.totalRevenue)}
                    </td>

                    <td className="py-3.5 px-4 text-center whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusBadgeClass(
                          vendor.status
                        )}`}
                      >
                        {vendor.status}
                      </span>
                    </td>

                    <td className="py-3.5 px-5 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => setSelectedVendorId(vendor.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:border-emerald-600 hover:bg-emerald-50 hover:text-emerald-700 transition-colors cursor-pointer"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>View</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Vendor Details & Approval Modal */}
      {selectedVendor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="bg-white border border-slate-200 rounded-xl max-w-md w-full p-5 shadow-lg space-y-4">
            <div className="flex items-start justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  {selectedVendor.storeName}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {selectedVendor.vendorCode} • Joined{" "}
                  {selectedVendor.joinedDate}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedVendorId(null)}
                aria-label="Close vendor details"
                className="p-1 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-3.5 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Owner:</span>
                <span className="font-medium text-slate-800">
                  {selectedVendor.ownerName}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Email:</span>
                <span className="font-medium text-slate-800">
                  {selectedVendor.email}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Phone:</span>
                <span className="font-medium text-slate-800">
                  {selectedVendor.phone}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Commission / Revenue:</span>
                <span className="font-semibold text-emerald-700">
                  {selectedVendor.commissionRate}% •{" "}
                  {formatNaira(selectedVendor.totalRevenue)}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
              <div className="flex items-center gap-2">
                {selectedVendor.status !== "Active" && (
                  <button
                    type="button"
                    onClick={() =>
                      updateVendorStatus(selectedVendor.id, "Active")
                    }
                    className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Approve Vendor
                  </button>
                )}
                {selectedVendor.status !== "Suspended" && (
                  <button
                    type="button"
                    onClick={() =>
                      updateVendorStatus(selectedVendor.id, "Suspended")
                    }
                    className="px-3.5 py-2 rounded-lg border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Suspend
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => setSelectedVendorId(null)}
                className="px-4 py-2 rounded-lg border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VendorsPage;