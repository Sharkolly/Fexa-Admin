import React, { useState, useMemo } from "react";
import {
  Users,
  UserCheck,
  UserX,
  Banknote,
  Search,
  Eye,
  Table2,
  X,
} from "lucide-react";

type CustomerAccountStatus = "Active" | "Suspended";

interface CustomerRecord {
  id: string;
  customerCode: string;
  fullName: string;
  email: string;
  phone: string;
  city: string;
  joinedDate: string;
  ordersCount: number;
  totalSpent: number;
  status: CustomerAccountStatus;
}

const INITIAL_CUSTOMERS: CustomerRecord[] = [
  {
    id: "cust-1",
    customerCode: "FX-CUS-201",
    fullName: "Chinedu Okafor",
    email: "chinedu.okafor@example.com",
    phone: "+234 803 412 8890",
    city: "Lagos",
    joinedDate: "Aug 14, 2026",
    ordersCount: 9,
    totalSpent: 418500,
    status: "Active",
  },
  {
    id: "cust-2",
    customerCode: "FX-CUS-202",
    fullName: "Amina Yusuf",
    email: "amina.yusuf@example.com",
    phone: "+234 809 774 3210",
    city: "Abuja",
    joinedDate: "Sep 02, 2026",
    ordersCount: 6,
    totalSpent: 312000,
    status: "Active",
  },
  {
    id: "cust-3",
    customerCode: "FX-CUS-203",
    fullName: "Tunde Bakare",
    email: "tunde.bakare@example.com",
    phone: "+234 812 550 1943",
    city: "Ibadan",
    joinedDate: "Sep 19, 2026",
    ordersCount: 3,
    totalSpent: 94500,
    status: "Active",
  },
  {
    id: "cust-4",
    customerCode: "FX-CUS-204",
    fullName: "Ngozi Eze",
    email: "ngozi.eze@example.com",
    phone: "+234 706 882 6401",
    city: "Port Harcourt",
    joinedDate: "Oct 05, 2026",
    ordersCount: 7,
    totalSpent: 267000,
    status: "Active",
  },
  {
    id: "cust-5",
    customerCode: "FX-CUS-205",
    fullName: "Ibrahim Musa",
    email: "ibrahim.musa@example.com",
    phone: "+234 802 319 7745",
    city: "Kano",
    joinedDate: "Oct 28, 2026",
    ordersCount: 2,
    totalSpent: 39000,
    status: "Suspended",
  },
  {
    id: "cust-6",
    customerCode: "FX-CUS-206",
    fullName: "Kemi Ogunleye",
    email: "kemi.ogunleye@example.com",
    phone: "+234 816 904 1128",
    city: "Lagos",
    joinedDate: "Nov 11, 2026",
    ordersCount: 5,
    totalSpent: 198500,
    status: "Active",
  },
];

const STATUS_FILTERS: ("All" | CustomerAccountStatus)[] = [
  "All",
  "Active",
  "Suspended",
];

const formatNaira = (amount: number): string =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);

const CustomersPage: React.FC = () => {
  const [customers, setCustomers] = useState<CustomerRecord[]>(INITIAL_CUSTOMERS);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<
    "All" | CustomerAccountStatus
  >("All");
  const [selectedCustomerId, setSelectedCustomerId] = useState<string | null>(
    null
  );

  const selectedCustomer = useMemo(
    () => customers.find((c) => c.id === selectedCustomerId) ?? null,
    [customers, selectedCustomerId]
  );

  const filteredCustomers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return customers.filter((customer) => {
      const matchesStatus =
        statusFilter === "All" || customer.status === statusFilter;
      const matchesSearch =
        !q ||
        customer.fullName.toLowerCase().includes(q) ||
        customer.email.toLowerCase().includes(q) ||
        customer.customerCode.toLowerCase().includes(q) ||
        customer.city.toLowerCase().includes(q);

      return matchesStatus && matchesSearch;
    });
  }, [customers, searchQuery, statusFilter]);

  const stats = useMemo(() => {
    const total = customers.length;
    const active = customers.filter((c) => c.status === "Active").length;
    const suspended = customers.filter((c) => c.status === "Suspended").length;
    const totalSpend = customers.reduce((sum, c) => sum + c.totalSpent, 0);

    return { total, active, suspended, totalSpend };
  }, [customers]);

  const summaryCards = [
    {
      topLabel: "TOTAL CUSTOMERS",
      value: String(stats.total),
      bottomLabel: "Registered Buyer Accounts",
      icon: Users,
      iconClass: "bg-emerald-50 text-emerald-600",
    },
    {
      topLabel: "ACTIVE BUYERS",
      value: String(stats.active),
      bottomLabel: "Accounts in Good Standing",
      icon: UserCheck,
      iconClass: "bg-emerald-50 text-emerald-700",
    },
    {
      topLabel: "SUSPENDED",
      value: String(stats.suspended),
      bottomLabel: "Restricted Accounts",
      icon: UserX,
      iconClass: "bg-red-50 text-red-600",
    },
    {
      topLabel: "CUSTOMER SPEND",
      value: formatNaira(stats.totalSpend),
      bottomLabel: "Cumulative Buyer Orders",
      icon: Banknote,
      iconClass: "bg-emerald-50 text-emerald-600",
    },
  ];

  const toggleCustomerStatus = (id: string) => {
    setCustomers((prev) =>
      prev.map((cust) =>
        cust.id === id
          ? {
              ...cust,
              status: cust.status === "Active" ? "Suspended" : "Active",
            }
          : cust
      )
    );
  };

  const getStatusBadgeClass = (status: CustomerAccountStatus) =>
    status === "Active"
      ? "bg-emerald-50 text-emerald-700 border-emerald-200"
      : "bg-red-50 text-red-700 border-red-200";

  return (
    <div className="min-h-full bg-slate-50 text-slate-900 p-4 sm:p-6 space-y-6">
      {/* Page Title & Breadcrumb */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <h1 className="text-xl font-bold text-slate-900">Customers</h1>

        <nav
          aria-label="Breadcrumb"
          className="text-xs font-medium text-slate-500"
        >
          <ol className="flex items-center gap-1.5">
            <li>
              <span className="text-emerald-600">Home</span>
            </li>
            <li className="text-slate-400">/</li>
            <li className="text-slate-400">Customers</li>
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
            placeholder="Search name, email, ID, or city..."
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

      {/* Customers Table */}
      <section className="bg-white border border-slate-200/90 rounded-xl shadow-2xs overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200/90 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Table2 className="h-4 w-4 text-slate-500" />
            <h2 className="text-sm font-bold text-slate-900">
              Customers Directory
            </h2>
          </div>

          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/80">
            {filteredCustomers.length}{" "}
            {filteredCustomers.length === 1 ? "customer" : "customers"}
          </span>
        </div>

        {filteredCustomers.length === 0 ? (
          <div className="p-10 text-center">
            <Users className="h-8 w-8 text-slate-400 mx-auto mb-2" />
            <p className="text-sm font-semibold text-slate-800">
              No customers found
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Try clearing your search or changing the account status filter.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200/90 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <th className="py-3.5 px-5">CUSTOMER</th>
                  <th className="py-3.5 px-4">CITY</th>
                  <th className="py-3.5 px-4 text-center">ORDERS</th>
                  <th className="py-3.5 px-4 text-right">TOTAL SPENT</th>
                  <th className="py-3.5 px-4 text-center">STATUS</th>
                  <th className="py-3.5 px-5 text-right">ACTION</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredCustomers.map((customer) => (
                  <tr
                    key={customer.id}
                    className="hover:bg-slate-50/80 transition-colors"
                  >
                    <td className="py-3.5 px-5 whitespace-nowrap">
                      <p className="font-semibold text-slate-900">
                        {customer.fullName}
                      </p>
                      <p className="text-xs text-slate-400">
                        {customer.email} • {customer.customerCode}
                      </p>
                    </td>

                    <td className="py-3.5 px-4 text-slate-600 whitespace-nowrap">
                      {customer.city}
                    </td>

                    <td className="py-3.5 px-4 text-center font-semibold text-slate-800 whitespace-nowrap">
                      {customer.ordersCount}
                    </td>

                    <td className="py-3.5 px-4 text-right font-semibold text-slate-900 whitespace-nowrap">
                      {formatNaira(customer.totalSpent)}
                    </td>

                    <td className="py-3.5 px-4 text-center whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => toggleCustomerStatus(customer.id)}
                        title="Click to toggle account status"
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${getStatusBadgeClass(
                          customer.status
                        )}`}
                      >
                        {customer.status}
                      </button>
                    </td>

                    <td className="py-3.5 px-5 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => setSelectedCustomerId(customer.id)}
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

      {/* Customer Profile Modal */}
      {selectedCustomer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="bg-white border border-slate-200 rounded-xl max-w-md w-full p-5 shadow-lg space-y-4">
            <div className="flex items-start justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  {selectedCustomer.fullName}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {selectedCustomer.customerCode} • Joined{" "}
                  {selectedCustomer.joinedDate}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCustomerId(null)}
                aria-label="Close customer profile"
                className="p-1 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-3.5 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Email:</span>
                <span className="font-medium text-slate-800">
                  {selectedCustomer.email}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Phone:</span>
                <span className="font-medium text-slate-800">
                  {selectedCustomer.phone}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">City:</span>
                <span className="font-medium text-slate-800">
                  {selectedCustomer.city}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Orders / Spend:</span>
                <span className="font-semibold text-emerald-700">
                  {selectedCustomer.ordersCount} orders •{" "}
                  {formatNaira(selectedCustomer.totalSpent)}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => toggleCustomerStatus(selectedCustomer.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                  selectedCustomer.status === "Active"
                    ? "border-red-200 bg-red-50 text-red-700 hover:bg-red-100"
                    : "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                }`}
              >
                {selectedCustomer.status === "Active"
                  ? "Suspend Account"
                  : "Activate Account"}
              </button>

              <button
                type="button"
                onClick={() => setSelectedCustomerId(null)}
                className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium transition-colors cursor-pointer"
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

export default CustomersPage;