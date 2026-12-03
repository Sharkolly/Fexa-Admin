import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  Package,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Search,
  Plus,
  Pencil,
  Trash2,
  Table2,
} from "lucide-react";

type ProductStatus = "Active" | "Low Stock" | "Out of Stock";

interface ProductItem {
  id: string;
  name: string;
  sku: string;
  category: string;
  vendor: string;
  price: number;
  stock: number;
  status: ProductStatus;
  image?: string;
}

const INITIAL_PRODUCTS: ProductItem[] = [
  {
    id: "prd-1",
    name: "Oraimo FreePods Pro 3 Wireless",
    sku: "FX-PRD-101",
    category: "Electronics",
    vendor: "KanoTech Hub",
    price: 28500,
    stock: 42,
    status: "Active",
  },
  {
    id: "prd-2",
    name: "Lagos Linen Oversized Shirt",
    sku: "FX-PRD-102",
    category: "Fashion",
    vendor: "Zaria Apparel",
    price: 16000,
    stock: 4,
    status: "Low Stock",
  },
  {
    id: "prd-3",
    name: "Stainless Electric Kettle 2.0L",
    sku: "FX-PRD-103",
    category: "Home & Kitchen",
    vendor: "Ikeja Home Goods",
    price: 14500,
    stock: 0,
    status: "Out of Stock",
  },
  {
    id: "prd-4",
    name: "Ergonomic Mesh Office Chair",
    sku: "FX-PRD-104",
    category: "Furniture",
    vendor: "Abuja Workspace",
    price: 115000,
    stock: 19,
    status: "Active",
  },
  {
    id: "prd-5",
    name: "Organic Shea & Honey Body Butter",
    sku: "FX-PRD-105",
    category: "Beauty & Care",
    vendor: "Enugu Naturals",
    price: 7500,
    stock: 3,
    status: "Low Stock",
  },
  {
    id: "prd-6",
    name: "Fast GaN 65W USB-C Charger",
    sku: "FX-PRD-106",
    category: "Electronics",
    vendor: "KanoTech Hub",
    price: 19000,
    stock: 55,
    status: "Active",
  },
];

const CATEGORY_FILTERS = [
  "All",
  "Electronics",
  "Fashion",
  "Home & Kitchen",
  "Furniture",
  "Beauty & Care",
] as const;

const STATUS_FILTERS: ("All" | ProductStatus)[] = [
  "All",
  "Active",
  "Low Stock",
  "Out of Stock",
];

const formatNaira = (amount: number): string =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);

const AllProducts: React.FC = () => {
  const [products, setProducts] = useState<ProductItem[]>(INITIAL_PRODUCTS);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedStatus, setSelectedStatus] = useState<"All" | ProductStatus>(
    "All"
  );
  const [productToDelete, setProductToDelete] = useState<ProductItem | null>(
    null
  );

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return products.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;
      const matchesStatus =
        selectedStatus === "All" || item.status === selectedStatus;
      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.sku.toLowerCase().includes(query) ||
        item.vendor.toLowerCase().includes(query);

      return matchesCategory && matchesStatus && matchesSearch;
    });
  }, [products, searchQuery, selectedCategory, selectedStatus]);

  const stats = useMemo(() => {
    const total = products.length;
    const active = products.filter((p) => p.status === "Active").length;
    const lowStock = products.filter((p) => p.status === "Low Stock").length;
    const outOfStock = products.filter(
      (p) => p.status === "Out of Stock"
    ).length;

    return { total, active, lowStock, outOfStock };
  }, [products]);

  const summaryCards = [
    {
      topLabel: "TOTAL PRODUCTS",
      value: String(stats.total),
      bottomLabel: "All Catalog Listings",
      icon: Package,
      iconClass: "bg-emerald-50 text-emerald-600",
    },
    {
      topLabel: "ACTIVE PRODUCTS",
      value: String(stats.active),
      bottomLabel: "Available in Store",
      icon: CheckCircle2,
      iconClass: "bg-emerald-50 text-emerald-700",
    },
    {
      topLabel: "LOW STOCK",
      value: String(stats.lowStock),
      bottomLabel: "Needs Restock Soon",
      icon: AlertTriangle,
      iconClass: "bg-amber-50 text-amber-600",
    },
    {
      topLabel: "OUT OF STOCK",
      value: String(stats.outOfStock),
      bottomLabel: "Zero Units Remaining",
      icon: XCircle,
      iconClass: "bg-red-50 text-red-600",
    },
  ];

  const getStatusBadgeClass = (status: ProductStatus) => {
    switch (status) {
      case "Active":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
      case "Low Stock":
        return "bg-amber-50 text-amber-700 border-amber-200";
      case "Out of Stock":
      default:
        return "bg-red-50 text-red-700 border-red-200";
    }
  };

  const confirmDeleteProduct = () => {
    if (!productToDelete) return;
    setProducts((prev) => prev.filter((item) => item.id !== productToDelete.id));
    setProductToDelete(null);
  };

  return (
    <div className="min-h-full bg-slate-50 text-slate-900 p-2 sm:p-  space-y-6">
      {/* Page Title & Breadcrumb */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <h1 className="text-xl font-bold text-slate-900">All Products</h1>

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
              <span className="text-emerald-600">Products</span>
            </li>
            <li className="text-slate-400">/</li>
            <li className="text-slate-400">All Products</li>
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

      {/* Search, Category, Status & Add Action Bar */}
      <section className="bg-white border border-slate-200/90 rounded-xl p-4 sm:p-5 shadow-2xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          {/* Search Input */}
          <div className="relative w-full md:max-w-sm">
            <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by product name, SKU, or vendor..."
              className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50/70 pl-9 pr-3.5 text-sm text-slate-800 placeholder-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/15"
            />
          </div>

          {/* Primary Emerald CTA */}
          <Link
            to="/admin/products/new"
            className="h-10 inline-flex items-center justify-center gap-2 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium shadow-2xs transition-colors shrink-0"
          >
            <Plus className="h-4 w-4" />
            <span>Add Product</span>
          </Link>
        </div>

        {/* Category & Status Filter Pills */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-1.5">
            {CATEGORY_FILTERS.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-emerald-600 text-white shadow-2xs"
                      : "bg-slate-100 text-slate-600 hover:bg-emerald-50 hover:text-emerald-700"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {STATUS_FILTERS.map((status) => {
              const active = selectedStatus === status;
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => setSelectedStatus(status)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                    active
                      ? "bg-emerald-50 text-emerald-700 border-emerald-300 font-semibold"
                      : "bg-white text-slate-500 border-slate-200 hover:border-emerald-200 hover:text-emerald-700"
                  }`}
                >
                  {status}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Products Table */}
      <section className="bg-white border border-slate-200/90 rounded-xl shadow-2xs overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200/90 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Table2 className="h-4 w-4 text-slate-500" />
            <h2 className="text-sm font-bold text-slate-900">
              Products Catalog
            </h2>
          </div>

          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/80">
            {filteredProducts.length}{" "}
            {filteredProducts.length === 1 ? "item" : "items"}
          </span>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="p-10 text-center">
            <Package className="h-8 w-8 text-slate-400 mx-auto mb-2" />
            <p className="text-sm font-semibold text-slate-800">
              No matching products found
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Try clearing your search or switching category and status filters.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200/90 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <th className="py-3.5 px-5">PRODUCT</th>
                  <th className="py-3.5 px-4">CATEGORY</th>
                  <th className="py-3.5 px-4">VENDOR</th>
                  <th className="py-3.5 px-4 text-right">PRICE</th>
                  <th className="py-3.5 px-4 text-center">STOCK</th>
                  <th className="py-3.5 px-4 text-center">STATUS</th>
                  <th className="py-3.5 px-5 text-right">ACTIONS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredProducts.map((product) => (
                  <tr
                    key={product.id}
                    className="hover:bg-slate-50/80 transition-colors"
                  >
                    <td className="py-3.5 px-5 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        {product.image ? (
                          <img
                            src={product.image}
                            alt={product.name}
                            className="h-10 w-10 rounded-lg object-cover border border-slate-200 shrink-0"
                          />
                        ) : (
                          <div className="h-10 w-10 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-100 flex items-center justify-center shrink-0">
                            <Package className="h-4 w-4" />
                          </div>
                        )}
                        <div>
                          <p className="font-semibold text-slate-900">
                            {product.name}
                          </p>
                          <p className="text-xs text-slate-400">{product.sku}</p>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-4 text-slate-600 whitespace-nowrap">
                      {product.category}
                    </td>

                    <td className="py-3.5 px-4 text-slate-600 whitespace-nowrap">
                      {product.vendor}
                    </td>

                    <td className="py-3.5 px-4 text-right font-semibold text-slate-900 whitespace-nowrap">
                      {formatNaira(product.price)}
                    </td>

                    <td className="py-3.5 px-4 text-center font-semibold text-slate-800 whitespace-nowrap">
                      {product.stock}
                    </td>

                    <td className="py-3.5 px-4 text-center whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusBadgeClass(
                          product.status
                        )}`}
                      >
                        {product.status}
                      </span>
                    </td>

                    <td className="py-3.5 px-5 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <Link
                          to={`/admin/products/${product.id}/edit`}
                          aria-label={`Edit ${product.name}`}
                          className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:border-emerald-600 hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => setProductToDelete(product)}
                          aria-label={`Delete ${product.name}`}
                          className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:border-red-300 hover:bg-red-50 hover:text-red-600 transition-colors cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Delete Confirmation Modal */}
      {productToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="bg-white border border-slate-200 rounded-xl max-w-sm w-full p-5 shadow-lg space-y-4">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Delete Product
              </h3>
              <p className="text-sm text-slate-500 mt-1">
                Are you sure you want to remove{" "}
                <span className="font-semibold text-slate-800">
                  {productToDelete.name}
                </span>
                ? This action cannot be undone.
              </p>
            </div>

            <div className="flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setProductToDelete(null)}
                className="px-4 py-2 rounded-lg border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDeleteProduct}
                className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-medium transition-colors cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AllProducts;