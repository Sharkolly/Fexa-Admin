import React, { useState, useMemo } from "react";
import {
  ShoppingCart,
  CheckCircle2,
  Clock,
  XCircle,
  Search,
  Eye,
  Table2,
  X,
} from "lucide-react";

type OrderFulfillmentStatus =
  | "Pending"
  | "Processing"
  | "Shipped"
  | "Delivered"
  | "Cancelled";

type OrderPaymentStatus = "Paid" | "Unpaid" | "Refunded";

interface OrderLineItem {
  name: string;
  quantity: number;
  unitPrice: number;
}

interface OrderRecord {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  shippingCity: string;
  date: string;
  items: OrderLineItem[];
  totalAmount: number;
  paymentStatus: OrderPaymentStatus;
  orderStatus: OrderFulfillmentStatus;
}

const INITIAL_ORDERS: OrderRecord[] = [
  {
    id: "ord-1",
    orderNumber: "FX-1048",
    customerName: "Chinedu Okafor",
    customerEmail: "chinedu.okafor@example.com",
    shippingCity: "Lagos",
    date: "Dec 02, 2026",
    items: [
      { name: "Oraimo FreePods Pro 3 Wireless", quantity: 1, unitPrice: 28500 },
      { name: "Fast GaN 65W USB-C Charger", quantity: 1, unitPrice: 20000 },
    ],
    totalAmount: 48500,
    paymentStatus: "Paid",
    orderStatus: "Delivered",
  },
  {
    id: "ord-2",
    orderNumber: "FX-1047",
    customerName: "Amina Yusuf",
    customerEmail: "amina.yusuf@example.com",
    shippingCity: "Abuja",
    date: "Dec 02, 2026",
    items: [
      { name: "Ergonomic Mesh Office Chair", quantity: 1, unitPrice: 125000 },
    ],
    totalAmount: 125000,
    paymentStatus: "Paid",
    orderStatus: "Processing",
  },
  {
    id: "ord-3",
    orderNumber: "FX-1046",
    customerName: "Tunde Bakare",
    customerEmail: "tunde.bakare@example.com",
    shippingCity: "Ibadan",
    date: "Dec 01, 2026",
    items: [
      { name: "Lagos Linen Oversized Shirt", quantity: 2, unitPrice: 16000 },
    ],
    totalAmount: 32000,
    paymentStatus: "Unpaid",
    orderStatus: "Pending",
  },
  {
    id: "ord-4",
    orderNumber: "FX-1045",
    customerName: "Ngozi Eze",
    customerEmail: "ngozi.eze@example.com",
    shippingCity: "Port Harcourt",
    date: "Dec 01, 2026",
    items: [
      { name: "Stainless Electric Kettle 2.0L", quantity: 2, unitPrice: 14500 },
      { name: "Organic Shea & Honey Body Butter", quantity: 8, unitPrice: 7500 },
    ],
    totalAmount: 89000,
    paymentStatus: "Paid",
    orderStatus: "Shipped",
  },
  {
    id: "ord-5",
    orderNumber: "FX-1044",
    customerName: "Ibrahim Musa",
    customerEmail: "ibrahim.musa@example.com",
    shippingCity: "Kano",
    date: "Nov 30, 2026",
    items: [
      { name: "Fast GaN 65W USB-C Charger", quantity: 1, unitPrice: 19500 },
    ],
    totalAmount: 19500,
    paymentStatus: "Refunded",
    orderStatus: "Cancelled",
  },
];

const ORDER_STATUS_FILTERS: ("All" | OrderFulfillmentStatus)[] = [
  "All",
  "Pending",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
];

const PAYMENT_STATUS_FILTERS: ("All" | OrderPaymentStatus)[] = [
  "All",
  "Paid",
  "Unpaid",
  "Refunded",
];

const ORDER_STATUS_OPTIONS: OrderFulfillmentStatus[] = [
  "Pending",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
];

const formatNaira = (amount: number): string =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);

const OrdersPage: React.FC = () => {
  const [orders, setOrders] = useState<OrderRecord[]>(INITIAL_ORDERS);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<
    "All" | OrderFulfillmentStatus
  >("All");
  const [paymentFilter, setPaymentFilter] = useState<
    "All" | OrderPaymentStatus
  >("All");
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

  const selectedOrder = useMemo(
    () => orders.find((o) => o.id === selectedOrderId) ?? null,
    [orders, selectedOrderId]
  );

  const filteredOrders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return orders.filter((ord) => {
      const matchesOrderStatus =
        statusFilter === "All" || ord.orderStatus === statusFilter;
      const matchesPaymentStatus =
        paymentFilter === "All" || ord.paymentStatus === paymentFilter;
      const matchesSearch =
        !q ||
        ord.orderNumber.toLowerCase().includes(q) ||
        ord.customerName.toLowerCase().includes(q) ||
        ord.customerEmail.toLowerCase().includes(q) ||
        ord.shippingCity.toLowerCase().includes(q);

      return matchesOrderStatus && matchesPaymentStatus && matchesSearch;
    });
  }, [orders, searchQuery, statusFilter, paymentFilter]);

  const stats = useMemo(() => {
    const total = orders.length;
    const delivered = orders.filter((o) => o.orderStatus === "Delivered").length;
    const pendingOrProcessing = orders.filter(
      (o) => o.orderStatus === "Pending" || o.orderStatus === "Processing"
    ).length;
    const cancelled = orders.filter((o) => o.orderStatus === "Cancelled").length;

    return { total, delivered, pendingOrProcessing, cancelled };
  }, [orders]);

  const summaryCards = [
    {
      topLabel: "TOTAL ORDERS",
      value: String(stats.total),
      bottomLabel: "All Marketplace Orders",
      icon: ShoppingCart,
      iconClass: "bg-emerald-50 text-emerald-600",
    },
    {
      topLabel: "DELIVERED",
      value: String(stats.delivered),
      bottomLabel: "Completed Fulfillments",
      icon: CheckCircle2,
      iconClass: "bg-emerald-50 text-emerald-700",
    },
    {
      topLabel: "ACTIVE / PENDING",
      value: String(stats.pendingOrProcessing),
      bottomLabel: "Awaiting Dispatch",
      icon: Clock,
      iconClass: "bg-amber-50 text-amber-600",
    },
    {
      topLabel: "CANCELLED",
      value: String(stats.cancelled),
      bottomLabel: "Voided Orders",
      icon: XCircle,
      iconClass: "bg-red-50 text-red-600",
    },
  ];

  const handleUpdateOrderStatus = (
    orderId: string,
    nextStatus: OrderFulfillmentStatus
  ) => {
    setOrders((prev) =>
      prev.map((ord) =>
        ord.id === orderId ? { ...ord, orderStatus: nextStatus } : ord
      )
    );
  };

  const getOrderStatusBadge = (status: OrderFulfillmentStatus) => {
    switch (status) {
      case "Delivered":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
      case "Shipped":
        return "bg-sky-50 text-sky-700 border-sky-200";
      case "Processing":
        return "bg-indigo-50 text-indigo-700 border-indigo-200";
      case "Pending":
        return "bg-amber-50 text-amber-700 border-amber-200";
      case "Cancelled":
      default:
        return "bg-red-50 text-red-700 border-red-200";
    }
  };

  const getPaymentStatusBadge = (status: OrderPaymentStatus) => {
    switch (status) {
      case "Paid":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
      case "Unpaid":
        return "bg-amber-50 text-amber-700 border-amber-200";
      case "Refunded":
      default:
        return "bg-slate-100 text-slate-700 border-slate-200";
    }
  };

  return (
    <div className="min-h-full bg-slate-50 text-slate-900 p-2 sm:p-6 space-y-6">
      {/* Page Title & Breadcrumb */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <h1 className="text-xl font-bold text-slate-900">Orders</h1>

        <nav
          aria-label="Breadcrumb"
          className="text-xs font-medium text-slate-500"
        >
          <ol className="flex items-center gap-1.5">
            <li>
              <span className="text-emerald-600">Home</span>
            </li>
            <li className="text-slate-400">/</li>
            <li className="text-slate-400">Orders</li>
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

      {/* Search & Status Filters Bar */}
      <section className="bg-white border border-slate-200/90 rounded-xl p-4 sm:p-5 shadow-2xs space-y-4">
        <div className="relative w-full md:max-w-sm">
          <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search order ID, customer, or city..."
            className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50/70 pl-9 pr-3.5 text-sm text-slate-800 placeholder-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/15"
          />
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 pt-1">
          {/* Order Status Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            {ORDER_STATUS_FILTERS.map((st) => {
              const active = statusFilter === st;
              return (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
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

          {/* Payment Status Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            {PAYMENT_STATUS_FILTERS.map((pay) => {
              const active = paymentFilter === pay;
              return (
                <button
                  key={pay}
                  type="button"
                  onClick={() => setPaymentFilter(pay)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                    active
                      ? "bg-emerald-50 text-emerald-700 border-emerald-300 font-semibold"
                      : "bg-white text-slate-500 border-slate-200 hover:border-emerald-200 hover:text-emerald-700"
                  }`}
                >
                  {pay === "All" ? "All Payments" : pay}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Orders Table */}
      <section className="bg-white border border-slate-200/90 rounded-xl shadow-2xs overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200/90 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Table2 className="h-4 w-4 text-slate-500" />
            <h2 className="text-sm font-bold text-slate-900">All Orders</h2>
          </div>

          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/80">
            {filteredOrders.length}{" "}
            {filteredOrders.length === 1 ? "order" : "orders"}
          </span>
        </div>

        {filteredOrders.length === 0 ? (
          <div className="p-10 text-center">
            <ShoppingCart className="h-8 w-8 text-slate-400 mx-auto mb-2" />
            <p className="text-sm font-semibold text-slate-800">
              No matching orders found
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Try adjusting your search query or order/payment filters.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200/90 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <th className="py-3.5 px-5">ORDER ID</th>
                  <th className="py-3.5 px-4">CUSTOMER</th>
                  <th className="py-3.5 px-4">DATE</th>
                  <th className="py-3.5 px-4 text-right">AMOUNT</th>
                  <th className="py-3.5 px-4 text-center">PAYMENT</th>
                  <th className="py-3.5 px-4 text-center">STATUS</th>
                  <th className="py-3.5 px-5 text-right">ACTION</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="hover:bg-slate-50/80 transition-colors"
                  >
                    <td className="py-3.5 px-5 font-semibold text-slate-900 whitespace-nowrap">
                      #{order.orderNumber}
                    </td>

                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <p className="font-semibold text-slate-800">
                        {order.customerName}
                      </p>
                      <p className="text-xs text-slate-400">
                        {order.shippingCity}
                      </p>
                    </td>

                    <td className="py-3.5 px-4 text-slate-500 whitespace-nowrap">
                      {order.date}
                    </td>

                    <td className="py-3.5 px-4 text-right font-semibold text-slate-900 whitespace-nowrap">
                      {formatNaira(order.totalAmount)}
                    </td>

                    <td className="py-3.5 px-4 text-center whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getPaymentStatusBadge(
                          order.paymentStatus
                        )}`}
                      >
                        {order.paymentStatus}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-center whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getOrderStatusBadge(
                          order.orderStatus
                        )}`}
                      >
                        {order.orderStatus}
                      </span>
                    </td>

                    <td className="py-3.5 px-5 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => setSelectedOrderId(order.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:border-emerald-600 hover:bg-emerald-50 hover:text-emerald-700 transition-colors cursor-pointer"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>Details</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Order Details & Status Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="bg-white border border-slate-200 rounded-xl max-w-lg w-full p-5 shadow-lg space-y-5">
            <div className="flex items-start justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Order #{selectedOrder.orderNumber}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {selectedOrder.customerName} • {selectedOrder.customerEmail}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedOrderId(null)}
                aria-label="Close order details"
                className="p-1 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Order Items */}
            <div className="space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                ITEMS ORDERED
              </p>
              <div className="border border-slate-200/80 rounded-lg divide-y divide-slate-100">
                {selectedOrder.items.map((item, index) => (
                  <div
                    key={`${item.name}-${index}`}
                    className="px-3.5 py-2.5 flex items-center justify-between text-sm"
                  >
                    <div>
                      <p className="font-medium text-slate-800">{item.name}</p>
                      <p className="text-xs text-slate-400">
                        Qty: {item.quantity} × {formatNaira(item.unitPrice)}
                      </p>
                    </div>
                    <span className="font-semibold text-slate-900">
                      {formatNaira(item.quantity * item.unitPrice)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Total & Status Controls */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-1">
              <div>
                <label
                  htmlFor="order-status-select"
                  className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1"
                >
                  UPDATE ORDER STATUS
                </label>
                <select
                  id="order-status-select"
                  value={selectedOrder.orderStatus}
                  onChange={(e) =>
                    handleUpdateOrderStatus(
                      selectedOrder.id,
                      e.target.value as OrderFulfillmentStatus
                    )
                  }
                  className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-slate-800 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15 cursor-pointer"
                >
                  {ORDER_STATUS_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="text-left sm:text-right">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  TOTAL AMOUNT
                </p>
                <p className="text-lg font-bold text-emerald-700 mt-0.5">
                  {formatNaira(selectedOrder.totalAmount)}
                </p>
              </div>
            </div>

            <div className="flex justify-end pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setSelectedOrderId(null)}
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

export default OrdersPage;