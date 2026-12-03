import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Save,
  Plus,
  Trash2,
  ImagePlus,
  CheckCircle2,
  Package,
} from "lucide-react";

type ProductPublishStatus = "Active" | "Draft" | "Low Stock" | "Out of Stock";

interface ProductFormState {
  name: string;
  sku: string;
  category: string;
  subCategory: string;
  vendor: string;
  price: string;
  compareAtPrice: string;
  stock: string;
  status: ProductPublishStatus;
  description: string;
  imageUrl: string;
  images: string[];
}

const CATEGORIES: Record<string, string[]> = {
  Electronics: ["Audio & Earbuds", "Chargers & Cables", "Smart Devices"],
  Fashion: ["Shirts & Tops", "Footwear", "Accessories"],
  "Home & Kitchen": ["Appliances", "Cookware", "Storage"],
  Furniture: ["Office Chairs", "Desks", "Shelving"],
  "Beauty & Care": ["Skincare", "Haircare", "Fragrances"],
};

const VENDORS = [
  "KanoTech Hub",
  "Zaria Apparel",
  "Ikeja Home Goods",
  "Abuja Workspace",
  "Enugu Naturals",
];

const AddNewProduct: React.FC = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState<ProductFormState>({
    name: "",
    sku: "",
    category: "Electronics",
    subCategory: "Audio & Earbuds",
    vendor: VENDORS[0],
    price: "",
    compareAtPrice: "",
    stock: "10",
    status: "Active",
    description: "",
    imageUrl: "",
    images: [],
  });

  const [errors, setErrors] = useState<Partial<Record<keyof ProductFormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [savedMessage, setSavedMessage] = useState<string | null>(null);

  const handleCategoryChange = (newCategory: string) => {
    const firstSub = CATEGORIES[newCategory]?.[0] ?? "";
    setForm((prev) => ({
      ...prev,
      category: newCategory,
      subCategory: firstSub,
    }));
  };

  const handleAddImageUrl = () => {
    const trimmed = form.imageUrl.trim();
    if (!trimmed) return;
    if (form.images.includes(trimmed)) {
      setForm((prev) => ({ ...prev, imageUrl: "" }));
      return;
    }
    setForm((prev) => ({
      ...prev,
      images: [...prev.images, trimmed],
      imageUrl: "",
    }));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const previews = Array.from(files).map((file) =>
      URL.createObjectURL(file)
    );
    setForm((prev) => ({
      ...prev,
      images: [...prev.images, ...previews],
    }));
    e.target.value = "";
  };

  const handleRemoveImage = (index: number) => {
    setForm((prev) => ({
      ...prev,
      images: prev.images.filter((_, idx) => idx !== index),
    }));
  };

  const validate = (targetStatus: ProductPublishStatus): boolean => {
    const nextErrors: Partial<Record<keyof ProductFormState, string>> = {};

    if (!form.name.trim()) {
      nextErrors.name = "Product name is required.";
    }
    if (!form.sku.trim()) {
      nextErrors.sku = "SKU code is required.";
    }

    const numericPrice = Number(form.price);
    if (targetStatus !== "Draft" && (!form.price || Number.isNaN(numericPrice) || numericPrice <= 0)) {
      nextErrors.price = "Enter a valid price greater than ₦0.";
    }

    const numericStock = Number(form.stock);
    if (form.stock === "" || Number.isNaN(numericStock) || numericStock < 0) {
      nextErrors.stock = "Stock quantity must be 0 or higher.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (
    e: React.FormEvent,
    overrideStatus?: ProductPublishStatus
  ) => {
    e.preventDefault();
    const finalStatus = overrideStatus ?? form.status;

    if (!validate(finalStatus)) return;

    setSubmitting(true);
    setSavedMessage(null);

    try {
      const payload = {
        name: form.name.trim(),
        sku: form.sku.trim().toUpperCase(),
        category: form.category,
        subCategory: form.subCategory,
        vendor: form.vendor,
        price: Number(form.price) || 0,
        compareAtPrice: form.compareAtPrice ? Number(form.compareAtPrice) : undefined,
        stock: Number(form.stock) || 0,
        status: finalStatus,
        description: form.description.trim(),
        images: form.images,
      };

      // Replace with your backend POST /products call
      await new Promise((resolve) => setTimeout(resolve, 400));
      console.log("Created product payload:", payload);

      setSavedMessage(
        finalStatus === "Draft"
          ? "Product saved as draft."
          : "Product published successfully."
      );

      setTimeout(() => {
        navigate("/admin/products");
      }, 700);
    } finally {
      setSubmitting(false);
    }
  };

  const subCategories = CATEGORIES[form.category] ?? [];

  return (
    <div className="min-h-full bg-slate-50 text-slate-900 p-4 sm:p-6 space-y-6">
      {/* Page Title & Breadcrumb */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div className="flex items-center gap-3">
          <Link
            to="/admin/products"
            aria-label="Back to All Products"
            className="h-9 w-9 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:border-emerald-600 hover:text-emerald-700 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <h1 className="text-xl font-bold text-slate-900">Add New Product</h1>
        </div>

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
              <Link to="/admin/products" className="text-emerald-600 hover:underline">
                Products
              </Link>
            </li>
            <li className="text-slate-400">/</li>
            <li className="text-slate-400">Add New Product</li>
          </ol>
        </nav>
      </div>

      {/* Success Banner */}
      {savedMessage && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl px-4 py-3 text-sm font-medium flex items-center gap-2.5">
          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
          <span>{savedMessage}</span>
        </div>
      )}

      {/* Main Form */}
      <form
        onSubmit={(e) => handleSubmit(e)}
        noValidate
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        {/* Left Column (2 cols on desktop): General Info, Pricing & Media */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Information */}
          <section className="bg-white border border-slate-200/90 rounded-xl p-5 shadow-2xs space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <Package className="h-4 w-4 text-emerald-600" />
              <h2 className="text-sm font-bold text-slate-900">
                Basic Information
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label
                  htmlFor="product-name"
                  className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5"
                >
                  PRODUCT NAME
                </label>
                <input
                  id="product-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g., Oraimo FreePods Pro 3 Wireless"
                  className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-sm text-slate-800 placeholder-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15"
                />
                {errors.name && (
                  <p className="text-xs text-red-600 mt-1">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="product-sku"
                  className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5"
                >
                  SKU CODE
                </label>
                <input
                  id="product-sku"
                  type="text"
                  value={form.sku}
                  onChange={(e) => setForm({ ...form, sku: e.target.value })}
                  placeholder="e.g., FX-PRD-107"
                  className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-sm text-slate-800 placeholder-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15"
                />
                {errors.sku && (
                  <p className="text-xs text-red-600 mt-1">{errors.sku}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="product-vendor"
                  className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5"
                >
                  ASSIGNED VENDOR
                </label>
                <select
                  id="product-vendor"
                  value={form.vendor}
                  onChange={(e) => setForm({ ...form, vendor: e.target.value })}
                  className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-800 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15 cursor-pointer"
                >
                  {VENDORS.map((vendor) => (
                    <option key={vendor} value={vendor}>
                      {vendor}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="product-description"
                className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5"
              >
                DESCRIPTION
              </label>
              <textarea
                id="product-description"
                rows={4}
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                placeholder="Write product specifications, key features, and delivery notes..."
                className="w-full rounded-lg border border-slate-200 bg-white p-3.5 text-sm text-slate-800 placeholder-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15"
              />
            </div>
          </section>

          {/* Pricing & Inventory */}
          <section className="bg-white border border-slate-200/90 rounded-xl p-5 shadow-2xs space-y-4">
            <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">
              Pricing & Inventory
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label
                  htmlFor="product-price"
                  className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5"
                >
                  PRICE (₦)
                </label>
                <input
                  id="product-price"
                  type="number"
                  min="0"
                  step="1"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                  placeholder="28500"
                  className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-sm text-slate-800 placeholder-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15"
                />
                {errors.price && (
                  <p className="text-xs text-red-600 mt-1">{errors.price}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="product-compare-price"
                  className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5"
                >
                  COMPARE PRICE (₦)
                </label>
                <input
                  id="product-compare-price"
                  type="number"
                  min="0"
                  step="1"
                  value={form.compareAtPrice}
                  onChange={(e) =>
                    setForm({ ...form, compareAtPrice: e.target.value })
                  }
                  placeholder="34000"
                  className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-sm text-slate-800 placeholder-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15"
                />
              </div>

              <div>
                <label
                  htmlFor="product-stock"
                  className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5"
                >
                  STOCK QUANTITY
                </label>
                <input
                  id="product-stock"
                  type="number"
                  min="0"
                  step="1"
                  value={form.stock}
                  onChange={(e) => setForm({ ...form, stock: e.target.value })}
                  placeholder="10"
                  className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-sm text-slate-800 placeholder-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15"
                />
                {errors.stock && (
                  <p className="text-xs text-red-600 mt-1">{errors.stock}</p>
                )}
              </div>
            </div>
          </section>

          {/* Product Media */}
          <section className="bg-white border border-slate-200/90 rounded-xl p-5 shadow-2xs space-y-4">
            <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">
              Product Images
            </h2>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <input
                type="url"
                value={form.imageUrl}
                onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                placeholder="Paste image URL (https://...)"
                className="h-10 flex-1 rounded-lg border border-slate-200 bg-white px-3.5 text-sm text-slate-800 placeholder-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15"
              />
              <button
                type="button"
                onClick={handleAddImageUrl}
                className="h-10 inline-flex items-center justify-center gap-1.5 px-4 rounded-lg border border-emerald-600 bg-emerald-50/60 hover:bg-emerald-50 text-emerald-700 text-sm font-medium transition-colors cursor-pointer shrink-0"
              >
                <Plus className="h-4 w-4" />
                <span>Add URL</span>
              </button>
              <label className="h-10 inline-flex items-center justify-center gap-1.5 px-4 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-sm font-medium transition-colors cursor-pointer shrink-0">
                <ImagePlus className="h-4 w-4 text-emerald-600" />
                <span>Upload</span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>

            {form.images.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                {form.images.map((src, idx) => (
                  <div
                    key={`${src}-${idx}`}
                    className="relative group rounded-lg border border-slate-200 overflow-hidden bg-slate-50 aspect-square"
                  >
                    <img
                      src={src}
                      alt={`Product preview ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveImage(idx)}
                      aria-label={`Remove image ${idx + 1}`}
                      className="absolute top-1.5 right-1.5 h-7 w-7 rounded-md bg-white/95 border border-slate-200 text-red-600 hover:bg-red-50 flex items-center justify-center shadow-2xs cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Right Column (1 col on desktop): Status, Taxonomy & Save Actions */}
        <div className="space-y-6">
          <section className="bg-white border border-slate-200/90 rounded-xl p-5 shadow-2xs space-y-4">
            <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">
              Category & Status
            </h2>

            <div>
              <label
                htmlFor="product-status"
                className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5"
              >
                PRODUCT STATUS
              </label>
              <select
                id="product-status"
                value={form.status}
                onChange={(e) =>
                  setForm({
                    ...form,
                    status: e.target.value as ProductPublishStatus,
                  })
                }
                className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-800 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15 cursor-pointer"
              >
                <option value="Active">Active</option>
                <option value="Draft">Draft</option>
                <option value="Low Stock">Low Stock</option>
                <option value="Out of Stock">Out of Stock</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="product-category"
                className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5"
              >
                CATEGORY
              </label>
              <select
                id="product-category"
                value={form.category}
                onChange={(e) => handleCategoryChange(e.target.value)}
                className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-800 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15 cursor-pointer"
              >
                {Object.keys(CATEGORIES).map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="product-subcategory"
                className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5"
              >
                SUBCATEGORY
              </label>
              <select
                id="product-subcategory"
                value={form.subCategory}
                onChange={(e) =>
                  setForm({ ...form, subCategory: e.target.value })
                }
                className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-800 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15 cursor-pointer"
              >
                {subCategories.map((sub) => (
                  <option key={sub} value={sub}>
                    {sub}
                  </option>
                ))}
              </select>
            </div>

            <div className="pt-2 flex flex-col gap-2.5">
              <button
                type="submit"
                disabled={submitting}
                className="h-10 w-full inline-flex items-center justify-center gap-2 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-sm font-medium shadow-2xs transition-colors cursor-pointer"
              >
                <Save className="h-4 w-4" />
                <span>{submitting ? "Saving..." : "Publish Product"}</span>
              </button>

              <button
                type="button"
                disabled={submitting}
                onClick={(e) => handleSubmit(e, "Draft")}
                className="h-10 w-full inline-flex items-center justify-center gap-2 px-4 rounded-lg border border-emerald-600 bg-white hover:bg-emerald-50 text-emerald-700 text-sm font-medium transition-colors cursor-pointer"
              >
                <span>Save as Draft</span>
              </button>

              <Link
                to="/admin/products"
                className="h-10 w-full inline-flex items-center justify-center px-4 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-600 text-sm font-medium transition-colors"
              >
                Cancel
              </Link>
            </div>
          </section>
        </div>
      </form>
    </div>
  );
};

export default AddNewProduct;