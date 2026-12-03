import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  Store,
  Users,
  ShoppingCart,
  Wallet,
  Package,
  Search,
  ArrowUpRight,
  RefreshCw,
  Table2,
} from "lucide-react";

type OverviewRange = "Today" | "Last 7 Days" | "Last 30 Days" | "This Month";

interface SummaryOrderItem {
  id: string;
  orderNumber: string;
  customer: string;
  vendor: string;
  amount: number;
  status: "Delivered" | "Processing" | "Pending" | "Cancelled";
}

interface SummaryVendorItem {
  id: string;
  storeName: string;
  products: number;
  revenue: number;
  status: "Active" | "Pending" | "Suspended";
}

interface SummaryCustomerItem {
  id: string;
  name: string;
  city: string;
  orders: number;
  spent: number;
  status: "Active" | "Suspended";
}

interface SummaryPayoutItem {
  id: string;
  payoutCode: string;
  vendor: string;
  netPayout: number;
  status: "Paid" | "Pending" | "Processing";
}

interface SummaryProductItem {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  status: "Active" | "Low Stock" | "Out of Stock";
}

const OVERVIEW_RANGES: OverviewRange[] = [
  "Today",
  "Last 7 Days",
  "Last 30 Days",
  "This Month",
];

const RANGE_MULTIPLIER: Record<OverviewRange, number> = {
  Today: 0.14,
  "Last 7 Days": 0.42,
  "Last 30 Days": 1,
  "This Month": 1.12,
};

const ORDERS_DATA: SummaryOrderItem[] = [
  {
    id: "o1",
    orderNumber: "FX-1048",
    customer: "Chinedu Okafor",
    vendor: "KanoTech Hub",
    amount: 48500,
    status: "Delivered",
  },
  {
    id: "o2",
    orderNumber: "FX-1047",
    customer: "Amina Yusuf",
    vendor: "Abuja Workspace",
    amount: 125000,
    status: "Processing",
  },
  {
    id: "o3",
    orderNumber: "FX-1046",
    customer: "Tunde Bakare",
    vendor: "Zaria Apparel",
    amount: 32000,
    status: "Pending",
  },
  {
    id: "o4",
    orderNumber: "FX-1045",
    customer: "Ngozi Eze",
    vendor: "Ikeja Home Goods",
    amount: 89000,
    status: "Delivered",
  },
];

const VENDORS_DATA: SummaryVendorItem[] = [
  {
    id: "v1",
    storeName: "KanoTech Hub",
    products: 84,
    revenue: 2480000,
    status: "Active",
  },
  {
    id: "v2",
    storeName: "Zaria Apparel",
    products: 96,
    revenue: 1945000,
    status: "Active",
  },
  {
    id: "v3",
    storeName: "Abuja Workspace",
    products: 29,
    revenue: 540000,
    status: "Pending",
  },
  {
    id: "v4",
    storeName: "Enugu Naturals",
    products: 18,
    revenue: 215000,
    status: "Pending",
  },
];

const CUSTOMERS_DATA: SummaryCustomerItem[] = [
  {
    id: "c1",
    name: "Chinedu Okafor",
    city: "Lagos",
    orders: 9,
    spent: 418500,
    status: "Active",
  },
  {
    id: "c2",
    name: "Amina Yusuf",
    city: "Abuja",
    orders: 6,
    spent: 312000,
    status: "Active",
  },
  {
    id: "c3",
    name: "Ngozi Eze",
    city: "Port Harcourt",
    orders: 7,
    spent: 267000,
    status: "Active",
  },
  {
    id: "c4",
    name: "Ibrahim Musa",
    city: "Kano",
    orders: 2,
    spent: 39000,
    status: "Suspended",
  },
];

const PAYOUTS_DATA: SummaryPayoutItem[] = [
  {
    id: "py1",
    payoutCode: "FX-PAY-501",
    vendor: "KanoTech Hub",
    netPayout: 1116000,
    status: "Pending",
  },
  {
    id: "py2",
    payoutCode: "FX-PAY-502",
    vendor: "Zaria Apparel",
    netPayout: 862400,
    status: "Paid",
  },
  {
    id: "py3",
    payoutCode: "FX-PAY-503",
    vendor: "Ikeja Home Goods",
    netPayout: 585000,
    status: "Processing",
  },
  {
    id: "py4",
    payoutCode: "FX-PAY-504",
    vendor: "Abuja Workspace",
    netPayout: 496800,
    status: "Pending",
  },
];

const PRODUCTS_DATA: SummaryProductItem[] = [
  {
    id: "pr1",
    name: "Oraimo FreePods Pro 3 Wireless",
    category: "Electronics",
    price: 28500,
    stock: 42,
    status: "Active",
  },
  {
    id: "pr2",
    name: "Lagos Linen Oversized Shirt",
    category: "Fashion",
    price: 16000,
    stock: 4,
    status: "Low Stock",
  },
  {
    id: "pr3",
    name: "Stainless Electric Kettle 2.0L",
    category: "Home & Kitchen",
    price: 14500,
    stock: 0,
    status: "Out of Stock",
  },
  {
    id: "pr4",
    name: "Ergonomic Mesh Office Chair",
    category: "Furniture",
    price: 115000,
    stock: 19,
    status: "Active",
  },
];

const formatNaira = (amount: number): string =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);

const formatCount = (num: number): string =>
  new Intl.NumberFormat("en-NG").format(Math.round(num));

const GeneralOverviewPage: React.FC = () => {
  const [selectedRange, setSelectedRange] =
    useState<OverviewRange>("This Month");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [refreshing, setRefreshing] = useState<boolean>(false);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 450);
  };

  const multiplier = RANGE_MULTIPLIER[selectedRange];

  const kpiCards = useMemo(
    () => [
      {
        topLabel: "VENDORS",
        value: formatCount(48 * multiplier < 6 ? 6 : 48 * multiplier),
        bottomLabel: "Total Registered Sellers",
        icon: Store,
        iconClass: "bg-emerald-50 text-emerald-600",
        to: "/admin/vendors",
      },
      {
        topLabel: "CUSTOMERS",
        value: formatCount(890 * multiplier < 85 ? 85 : 890 * multiplier),
        bottomLabel: "Active Buyer Accounts",
        icon: Users,
        iconClass: "bg-emerald-50 text-emerald-700",
        to: "/admin/customers",
      },
      {
        topLabel: "ORDERS",
        value: formatCount(278 * multiplier < 24 ? 24 : 278 * multiplier),
        bottomLabel: "Marketplace Order Volume",
        icon: ShoppingCart,
        iconClass: "bg-emerald-50 text-emerald-600",
        to: "/admin/orders",
      },
      {
        topLabel: "PAYOUTS",
        value: formatNaira(3060200 * multiplier),
        bottomLabel: "Net Vendor Settlements",
        icon: Wallet,
        iconClass: "bg-emerald-50 text-emerald-700",
        to: "/admin/vendors/payouts",
      },
      {
        topLabel: "PRODUCTS",
        value: "312",
        bottomLabel: "Catalog Listings Across Stores",
        icon: Package,
        iconClass: "bg-emerald-50 text-emerald-600",
        to: "/admin/products",
      },
    ],
    [multiplier]
  );

  const query = searchQuery.trim().toLowerCase();

  const filteredOrders = useMemo(
    () =>
      ORDERS_DATA.filter(
        (o) =>
          !query ||
          o.orderNumber.toLowerCase().includes(query) ||
          o.customer.toLowerCase().includes(query) ||
          o.vendor.toLowerCase().includes(query)
      ),
    [query]
  );

  const filteredVendors = useMemo(
    () =>
      VENDORS_DATA.filter(
        (v) => !query || v.storeName.toLowerCase().includes(query)
      ),
    [query]
  );

  const filteredCustomers = useMemo(
    () =>
      CUSTOMERS_DATA.filter(
        (c) =>
          !query ||
          c.name.toLowerCase().includes(query) ||
          c.city.toLowerCase().includes(query)
      ),
    [query]
  );

  const filteredPayouts = useMemo(
    () =>
      PAYOUTS_DATA.filter(
        (p) =>
          !query ||
          p.payoutCode.toLowerCase().includes(query) ||
          p.vendor.toLowerCase().includes(query)
      ),
    [query]
  );

  const filteredProducts = useMemo(
    () =>
      PRODUCTS_DATA.filter(
        (pr) =>
          !query ||
          pr.name.toLowerCase().includes(query) ||
          pr.category.toLowerCase().includes(query)
      ),
    [query]
  );

  const getBadgeStyle = (status: string) => {
    switch (status) {
      case "Active":
      case "Delivered":
      case "Paid":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
      case "Pending":
      case "Processing":
      case "Low Stock":
        return "bg-amber-50 text-amber-700 border-amber-200";
      case "Cancelled":
      case "Suspended":
      case "Out of Stock":
      default:
        return "bg-red-50 text-red-700 border-red-200";
    }
  };

  return (
    <div className="min-h-full bg-slate-50 text-slate-900 p-4 sm:p-6 space-y-6">
      {/* Page Title & Breadcrumb */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <h1 className="text-xl font-bold text-slate-900">General Overview</h1>

        <nav
          aria-label="Breadcrumb"
          className="text-xs font-medium text-slate-500"
        >
          <ol className="flex items-center gap-1.5">
            <li>
              <span className="text-emerald-600">Home</span>
            </li>
            <li className="text-slate-400">/</li>
            <li className="text-slate-400">General Overview</li>
          </ol>
        </nav>
      </div>

      {/* Period Filter, Search & Refresh Bar */}
      <section className="bg-white border border-slate-200/90 rounded-xl p-4 sm:p-5 shadow-2xs flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {OVERVIEW_RANGES.map((range) => {
            const active = selectedRange === range;
            return (
              <button
                key={range}
                type="button"
                onClick={() => setSelectedRange(range)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-emerald-600 text-white shadow-2xs"
                    : "bg-slate-100 text-slate-600 hover:bg-emerald-50 hover:text-emerald-700"
                }`}
              >
                {range}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative w-full sm:w-64">
            <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter orders, vendors, buyers..."
              className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50/70 pl-9 pr-3 text-sm text-slate-800 placeholder-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/15"
            />
          </div>

          <button
            type="button"
            onClick={handleRefresh}
            disabled={refreshing}
            className="h-9 inline-flex items-center justify-center gap-2 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-sm font-medium shadow-2xs transition-colors cursor-pointer shrink-0"
          >
            <RefreshCw
              className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`}
            />
            <span>{refreshing ? "Refreshing..." : "Refresh"}</span>
          </button>
        </div>
      </section>

      {/* Summary Metric Cards (Vendors, Customers, Orders, Payouts, Products) */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {kpiCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.topLabel}
              to={card.to}
              className="bg-white border border-slate-200/90 hover:border-emerald-300 rounded-xl p-5 shadow-2xs flex flex-col justify-between transition-colors group"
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
                <p className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 group-hover:text-emerald-700 transition-colors truncate">
                  {card.value}
                </p>
                <p className="text-xs text-slate-400 mt-1">{card.bottomLabel}</p>
              </div>
            </Link>
          );
        })}
      </section>

      {/* 1. Orders Summary */}
      <section className="bg-white border border-slate-200/90 rounded-xl shadow-2xs overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200/90 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Table2 className="h-4 w-4 text-slate-500" />
            <h2 className="text-sm font-bold text-slate-900">Orders</h2>
          </div>
          <Link
            to="/admin/orders"
            className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 hover:text-emerald-700"
          >
            <span>View All</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200/90 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <th className="py-3 px-5">ORDER ID</th>
                <th className="py-3 px-4">CUSTOMER</th>
                <th className="py-3 px-4">VENDOR</th>
                <th className="py-3 px-4 text-right">AMOUNT</th>
                <th className="py-3 px-5 text-center">STATUS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-slate-50/80">
                  <td className="py-3 px-5 font-semibold text-slate-900 whitespace-nowrap">
                    #{order.orderNumber}
                  </td>
                  <td className="py-3 px-4 text-slate-700 whitespace-nowrap">
                    {order.customer}
                  </td>
                  <td className="py-3 px-4 text-slate-600 whitespace-nowrap">
                    {order.vendor}
                  </td>
                  <td className="py-3 px-4 text-right font-semibold text-slate-900 whitespace-nowrap">
                    {formatNaira(order.amount)}
                  </td>
                  <td className="py-3 px-5 text-center whitespace-nowrap">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getBadgeStyle(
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

      {/* 2. Vendors & Customers Summary Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Vendors */}
        <section className="bg-white border border-slate-200/90 rounded-xl shadow-2xs overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200/90 flex items-center justify-between gap-3">
            <h2 className="text-sm font-bold text-slate-900">Vendors</h2>
            <Link
              to="/admin/vendors"
              className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 hover:text-emerald-700"
            >
              <span>View All</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200/90 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <th className="py-3 px-5">STORE</th>
                  <th className="py-3 px-4 text-center">PRODUCTS</th>
                  <th className="py-3 px-4 text-right">REVENUE</th>
                  <th className="py-3 px-5 text-center">STATUS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredVendors.map((vendor) => (
                  <tr key={vendor.id} className="hover:bg-slate-50/80">
                    <td className="py-3 px-5 font-semibold text-slate-900 whitespace-nowrap">
                      {vendor.storeName}
                    </td>
                    <td className="py-3 px-4 text-center text-slate-700 whitespace-nowrap">
                      {vendor.products}
                    </td>
                    <td className="py-3 px-4 text-right font-semibold text-slate-900 whitespace-nowrap">
                      {formatNaira(vendor.revenue)}
                    </td>
                    <td className="py-3 px-5 text-center whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getBadgeStyle(
                          vendor.status
                        )}`}
                      >
                        {vendor.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Customers */}
        <section className="bg-white border border-slate-200/90 rounded-xl shadow-2xs overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200/90 flex items-center justify-between gap-3">
            <h2 className="text-sm font-bold text-slate-900">Customers</h2>
            <Link
              to="/admin/customers"
              className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 hover:text-emerald-700"
            >
              <span>View All</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200/90 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <th className="py-3 px-5">CUSTOMER</th>
                  <th className="py-3 px-4 text-center">ORDERS</th>
                  <th className="py-3 px-4 text-right">SPENT</th>
                  <th className="py-3 px-5 text-center">STATUS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredCustomers.map((customer) => (
                  <tr key={customer.id} className="hover:bg-slate-50/80">
                    <td className="py-3 px-5 whitespace-nowrap">
                      <p className="font-semibold text-slate-900">
                        {customer.name}
                      </p>
                      <p className="text-xs text-slate-400">{customer.city}</p>
                    </td>
                    <td className="py-3 px-4 text-center text-slate-700 whitespace-nowrap">
                      {customer.orders}
                    </td>
                    <td className="py-3 px-4 text-right font-semibold text-slate-900 whitespace-nowrap">
                      {formatNaira(customer.spent)}
                    </td>
                    <td className="py-3 px-5 text-center whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getBadgeStyle(
                          customer.status
                        )}`}
                      >
                        {customer.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {/* 3. Payouts & Products Summary Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Payouts */}
        <section className="bg-white border border-slate-200/90 rounded-xl shadow-2xs overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200/90 flex items-center justify-between gap-3">
            <h2 className="text-sm font-bold text-slate-900">Vendor Payouts</h2>
            <Link
              to="/admin/vendors/payouts"
              className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 hover:text-emerald-700"
            >
              <span>View All</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200/90 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <th className="py-3 px-5">PAYOUT</th>
                  <th className="py-3 px-4">VENDOR</th>
                  <th className="py-3 px-4 text-right">NET PAYOUT</th>
                  <th className="py-3 px-5 text-center">STATUS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredPayouts.map((payout) => (
                  <tr key={payout.id} className="hover:bg-slate-50/80">
                    <td className="py-3 px-5 font-semibold text-slate-900 whitespace-nowrap">
                      {payout.payoutCode}
                    </td>
                    <td className="py-3 px-4 text-slate-700 whitespace-nowrap">
                      {payout.vendor}
                    </td>
                    <td className="py-3 px-4 text-right font-semibold text-slate-900 whitespace-nowrap">
                      {formatNaira(payout.netPayout)}
                    </td>
                    <td className="py-3 px-5 text-center whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getBadgeStyle(
                          payout.status
                        )}`}
                      >
                        {payout.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Products */}
        <section className="bg-white border border-slate-200/90 rounded-xl shadow-2xs overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200/90 flex items-center justify-between gap-3">
            <h2 className="text-sm font-bold text-slate-900">Products</h2>
            <Link
              to="/admin/products"
              className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 hover:text-emerald-700"
            >
              <span>View All</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200/90 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <th className="py-3 px-5">PRODUCT</th>
                  <th className="py-3 px-4 text-right">PRICE</th>
                  <th className="py-3 px-4 text-center">STOCK</th>
                  <th className="py-3 px-5 text-center">STATUS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredProducts.map((product) => (
                  <tr key={product.id} className="hover:bg-slate-50/80">
                    <td className="py-3 px-5 whitespace-nowrap">
                      <p className="font-semibold text-slate-900">
                        {product.name}
                      </p>
                      <p className="text-xs text-slate-400">
                        {product.category}
                      </p>
                    </td>
                    <td className="py-3 px-4 text-right font-semibold text-slate-900 whitespace-nowrap">
                      {formatNaira(product.price)}
                    </td>
                    <td className="py-3 px-4 text-center text-slate-700 whitespace-nowrap">
                      {product.stock}
                    </td>
                    <td className="py-3 px-5 text-center whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getBadgeStyle(
                          product.status
                        )}`}
                      >
                        {product.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
};

export default GeneralOverviewPage;