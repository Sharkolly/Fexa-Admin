import React, { useState, useMemo } from "react";
import {
  FolderTree,
  CheckCircle2,
  EyeOff,
  Layers,
  Search,
  Plus,
  Pencil,
  Trash2,
  Table2,
  X,
} from "lucide-react";

type CategoryStatus = "Active" | "Hidden";

interface CategoryItem {
  id: string;
  name: string;
  slug: string;
  subCategories: string[];
  assignedVendors: string[];
  productCount: number;
  status: CategoryStatus;
}

const INITIAL_CATEGORIES: CategoryItem[] = [
  {
    id: "cat-1",
    name: "Electronics",
    slug: "electronics",
    subCategories: ["Audio & Earbuds", "Chargers & Cables", "Smart Devices"],
    assignedVendors: ["KanoTech Hub"],
    productCount: 84,
    status: "Active",
  },
  {
    id: "cat-2",
    name: "Fashion",
    slug: "fashion",
    subCategories: ["Shirts & Tops", "Footwear", "Accessories"],
    assignedVendors: ["Zaria Apparel"],
    productCount: 96,
    status: "Active",
  },
  {
    id: "cat-3",
    name: "Home & Kitchen",
    slug: "home-kitchen",
    subCategories: ["Appliances", "Cookware", "Storage"],
    assignedVendors: ["Ikeja Home Goods"],
    productCount: 53,
    status: "Active",
  },
  {
    id: "cat-4",
    name: "Furniture",
    slug: "furniture",
    subCategories: ["Office Chairs", "Desks", "Shelving"],
    assignedVendors: ["Abuja Workspace"],
    productCount: 29,
    status: "Active",
  },
  {
    id: "cat-5",
    name: "Beauty & Care",
    slug: "beauty-care",
    subCategories: ["Skincare", "Haircare", "Fragrances"],
    assignedVendors: ["Enugu Naturals"],
    productCount: 50,
    status: "Active",
  },
  {
    id: "cat-6",
    name: "Seasonal Clearance",
    slug: "seasonal-clearance",
    subCategories: ["Flash Deals", "Bundle Packs"],
    assignedVendors: ["KanoTech Hub", "Zaria Apparel"],
    productCount: 12,
    status: "Hidden",
  },
];

const AVAILABLE_VENDORS = [
  "KanoTech Hub",
  "Zaria Apparel",
  "Ikeja Home Goods",
  "Abuja Workspace",
  "Enugu Naturals",
];

const slugify = (text: string): string =>
  text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const CategoriesPage: React.FC = () => {
  const [categories, setCategories] = useState<CategoryItem[]>(INITIAL_CATEGORIES);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<"All" | CategoryStatus>("All");

  // Create / Edit Modal State
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [editingCategory, setEditingCategory] = useState<CategoryItem | null>(null);
  const [nameInput, setNameInput] = useState<string>("");
  const [subCategoriesInput, setSubCategoriesInput] = useState<string>("");
  const [selectedVendors, setSelectedVendors] = useState<string[]>([]);
  const [statusInput, setStatusInput] = useState<CategoryStatus>("Active");
  const [formError, setFormError] = useState<string | null>(null);

  // Delete Modal State
  const [categoryToDelete, setCategoryToDelete] = useState<CategoryItem | null>(
    null
  );

  const filteredCategories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return categories.filter((cat) => {
      const matchesStatus =
        statusFilter === "All" || cat.status === statusFilter;
      const matchesSearch =
        !q ||
        cat.name.toLowerCase().includes(q) ||
        cat.slug.toLowerCase().includes(q) ||
        cat.subCategories.some((sub) => sub.toLowerCase().includes(q)) ||
        cat.assignedVendors.some((v) => v.toLowerCase().includes(q));

      return matchesStatus && matchesSearch;
    });
  }, [categories, searchQuery, statusFilter]);

  const stats = useMemo(() => {
    const total = categories.length;
    const active = categories.filter((c) => c.status === "Active").length;
    const hidden = categories.filter((c) => c.status === "Hidden").length;
    const totalSubCategories = categories.reduce(
      (sum, c) => sum + c.subCategories.length,
      0
    );

    return { total, active, hidden, totalSubCategories };
  }, [categories]);

  const summaryCards = [
    {
      topLabel: "TOTAL CATEGORIES",
      value: String(stats.total),
      bottomLabel: "Main Storefront Groups",
      icon: FolderTree,
      iconClass: "bg-emerald-50 text-emerald-600",
    },
    {
      topLabel: "ACTIVE CATEGORIES",
      value: String(stats.active),
      bottomLabel: "Visible to Buyers",
      icon: CheckCircle2,
      iconClass: "bg-emerald-50 text-emerald-700",
    },
    {
      topLabel: "SUBCATEGORIES",
      value: String(stats.totalSubCategories),
      bottomLabel: "Nested Child Topics",
      icon: Layers,
      iconClass: "bg-emerald-50 text-emerald-600",
    },
    {
      topLabel: "HIDDEN CATEGORIES",
      value: String(stats.hidden),
      bottomLabel: "Unpublished or Paused",
      icon: EyeOff,
      iconClass: "bg-amber-50 text-amber-600",
    },
  ];

  const openAddModal = () => {
    setEditingCategory(null);
    setNameInput("");
    setSubCategoriesInput("");
    setSelectedVendors([]);
    setStatusInput("Active");
    setFormError(null);
    setModalOpen(true);
  };

  const openEditModal = (item: CategoryItem) => {
    setEditingCategory(item);
    setNameInput(item.name);
    setSubCategoriesInput(item.subCategories.join(", "));
    setSelectedVendors(item.assignedVendors);
    setStatusInput(item.status);
    setFormError(null);
    setModalOpen(true);
  };

  const toggleVendorSelection = (vendor: string) => {
    setSelectedVendors((prev) =>
      prev.includes(vendor)
        ? prev.filter((v) => v !== vendor)
        : [...prev, vendor]
    );
  };

  const handleSaveCategory = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = nameInput.trim();
    if (!trimmedName) {
      setFormError("Category name is required.");
      return;
    }

    const parsedSubs = subCategoriesInput
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    if (editingCategory) {
      setCategories((prev) =>
        prev.map((cat) =>
          cat.id === editingCategory.id
            ? {
                ...cat,
                name: trimmedName,
                slug: slugify(trimmedName),
                subCategories: parsedSubs,
                assignedVendors: selectedVendors,
                status: statusInput,
              }
            : cat
        )
      );
    } else {
      const newCat: CategoryItem = {
        id: `cat-${Date.now()}`,
        name: trimmedName,
        slug: slugify(trimmedName),
        subCategories: parsedSubs,
        assignedVendors: selectedVendors,
        productCount: 0,
        status: statusInput,
      };
      setCategories((prev) => [newCat, ...prev]);
    }

    setModalOpen(false);
  };

  const handleToggleStatus = (id: string) => {
    setCategories((prev) =>
      prev.map((cat) =>
        cat.id === id
          ? { ...cat, status: cat.status === "Active" ? "Hidden" : "Active" }
          : cat
      )
    );
  };

  const handleConfirmDelete = () => {
    if (!categoryToDelete) return;
    setCategories((prev) => prev.filter((c) => c.id !== categoryToDelete.id));
    setCategoryToDelete(null);
  };

  return (
    <div className="min-h-full bg-slate-50 text-slate-900 p-2 sm:p-2 space-y-6">
      {/* Page Title & Breadcrumb */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <h1 className="text-xl font-bold text-slate-900">Categories</h1>

        <nav
          aria-label="Breadcrumb"
          className="text-xs font-medium text-slate-500"
        >
          <ol className="flex items-center gap-1.5">
            <li>
              <span className="text-emerald-600">Home</span>
            </li>
            <li className="text-slate-400">/</li>
            <li className="text-slate-400">Categories</li>
          </ol>
        </nav>
      </div>

      {/* 4 Summary Cards */}
      <section className="grid grid-cols-2  sm:grid-cols-2 lg:grid-cols-4 gap-4">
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

      {/* Search, Status Filter & Add Category Bar */}
      <section className="bg-white border border-slate-200/90 rounded-xl p-4 sm:p-5 shadow-2xs flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 flex-1">
          <div className="relative w-full sm:max-w-xs">
            <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search category, subcategory, vendor..."
              className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50/70 pl-9 pr-3.5 text-sm text-slate-800 placeholder-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/15"
            />
          </div>

          <div className="flex items-center gap-1.5">
            {(["All", "Active", "Hidden"] as const).map((st) => {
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
        </div>

        <button
          type="button"
          onClick={openAddModal}
          className="h-10 inline-flex items-center justify-center gap-2 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium shadow-2xs transition-colors cursor-pointer shrink-0"
        >
          <Plus className="h-4 w-4" />
          <span>Add Category</span>
        </button>
      </section>

      {/* Categories Table */}
      <section className="bg-white border border-slate-200/90 rounded-xl shadow-2xs overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200/90 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Table2 className="h-4 w-4 text-slate-500" />
            <h2 className="text-sm font-bold text-slate-900">
              Categories & Subcategories
            </h2>
          </div>

          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/80">
            {filteredCategories.length}{" "}
            {filteredCategories.length === 1 ? "category" : "categories"}
          </span>
        </div>

        {filteredCategories.length === 0 ? (
          <div className="p-10 text-center">
            <FolderTree className="h-8 w-8 text-slate-400 mx-auto mb-2" />
            <p className="text-sm font-semibold text-slate-800">
              No categories found
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Adjust your search or status filter to view categories.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200/90 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <th className="py-3.5 px-5">CATEGORY</th>
                  <th className="py-3.5 px-4">SUBCATEGORIES</th>
                  <th className="py-3.5 px-4">ASSIGNED VENDORS</th>
                  <th className="py-3.5 px-4 text-center">PRODUCTS</th>
                  <th className="py-3.5 px-4 text-center">STATUS</th>
                  <th className="py-3.5 px-5 text-right">ACTIONS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredCategories.map((cat) => (
                  <tr
                    key={cat.id}
                    className="hover:bg-slate-50/80 transition-colors"
                  >
                    <td className="py-3.5 px-5 whitespace-nowrap">
                      <p className="font-semibold text-slate-900">{cat.name}</p>
                      <p className="text-xs text-slate-400">/{cat.slug}</p>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="flex flex-wrap gap-1.5 max-w-xs">
                        {cat.subCategories.length > 0 ? (
                          cat.subCategories.map((sub) => (
                            <span
                              key={sub}
                              className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-slate-100 text-slate-700"
                            >
                              {sub}
                            </span>
                          ))
                        ) : (
                          <span className="text-xs text-slate-400">None</span>
                        )}
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="flex flex-wrap gap-1.5 max-w-xs">
                        {cat.assignedVendors.length > 0 ? (
                          cat.assignedVendors.map((vendor) => (
                            <span
                              key={vendor}
                              className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200/70"
                            >
                              {vendor}
                            </span>
                          ))
                        ) : (
                          <span className="text-xs text-slate-400">
                            Unassigned
                          </span>
                        )}
                      </div>
                    </td>

                    <td className="py-3.5 px-4 text-center font-semibold text-slate-800 whitespace-nowrap">
                      {cat.productCount}
                    </td>

                    <td className="py-3.5 px-4 text-center whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => handleToggleStatus(cat.id)}
                        title="Click to toggle status"
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                          cat.status === "Active"
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100"
                            : "bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100"
                        }`}
                      >
                        {cat.status}
                      </button>
                    </td>

                    <td className="py-3.5 px-5 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => openEditModal(cat)}
                          aria-label={`Edit ${cat.name}`}
                          className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:border-emerald-600 hover:bg-emerald-50 hover:text-emerald-700 transition-colors cursor-pointer"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setCategoryToDelete(cat)}
                          aria-label={`Delete ${cat.name}`}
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

      {/* Add / Edit Category Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="bg-white border border-slate-200 rounded-xl max-w-md w-full p-5 shadow-lg space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">
                {editingCategory ? "Edit Category" : "Add New Category"}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                className="p-1 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSaveCategory} className="space-y-4">
              <div>
                <label
                  htmlFor="category-name"
                  className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5"
                >
                  CATEGORY NAME
                </label>
                <input
                  id="category-name"
                  type="text"
                  value={nameInput}
                  onChange={(e) => {
                    setNameInput(e.target.value);
                    setFormError(null);
                  }}
                  placeholder="e.g., Phones & Tablets"
                  className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-sm text-slate-800 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15"
                />
                {formError && (
                  <p className="text-xs text-red-600 mt-1">{formError}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="subcategories-input"
                  className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5"
                >
                  SUBCATEGORIES (COMMA SEPARATED)
                </label>
                <input
                  id="subcategories-input"
                  type="text"
                  value={subCategoriesInput}
                  onChange={(e) => setSubCategoriesInput(e.target.value)}
                  placeholder="e.g., Smartphones, Tablets, Cases"
                  className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-sm text-slate-800 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15"
                />
              </div>

              <div>
                <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  ASSIGNED VENDORS
                </span>
                <div className="flex flex-wrap gap-2">
                  {AVAILABLE_VENDORS.map((vendor) => {
                    const checked = selectedVendors.includes(vendor);
                    return (
                      <button
                        key={vendor}
                        type="button"
                        onClick={() => toggleVendorSelection(vendor)}
                        className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                          checked
                            ? "bg-emerald-600 text-white border-emerald-600"
                            : "bg-slate-50 text-slate-600 border-slate-200 hover:border-emerald-300"
                        }`}
                      >
                        {vendor}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="category-status"
                  className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5"
                >
                  STATUS
                </label>
                <select
                  id="category-status"
                  value={statusInput}
                  onChange={(e) =>
                    setStatusInput(e.target.value as CategoryStatus)
                  }
                  className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-800 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15 cursor-pointer"
                >
                  <option value="Active">Active</option>
                  <option value="Hidden">Hidden</option>
                </select>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-lg border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium transition-colors cursor-pointer"
                >
                  {editingCategory ? "Save Changes" : "Create Category"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {categoryToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="bg-white border border-slate-200 rounded-xl max-w-sm w-full p-5 shadow-lg space-y-4">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Delete Category
              </h3>
              <p className="text-sm text-slate-500 mt-1">
                Are you sure you want to delete{" "}
                <span className="font-semibold text-slate-800">
                  {categoryToDelete.name}
                </span>
                ? Associated subcategories will also be removed.
              </p>
            </div>

            <div className="flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setCategoryToDelete(null)}
                className="px-4 py-2 rounded-lg border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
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

export default CategoriesPage;