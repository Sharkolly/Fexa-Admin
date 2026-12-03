import React, { useState } from "react";
import {
  Store,
  Globe,
  Percent,
  ShieldCheck,
  Save,
  RotateCcw,
  CheckCircle2,
} from "lucide-react";

interface GeneralStoreSettingsState {
  storeName: string;
  tagline: string;
  supportEmail: string;
  supportPhone: string;
  hqAddress: string;
  currencyCode: "NGN" | "USD";
  currencySymbol: "₦" | "$";
  timezone: string;
  defaultCommissionRate: string;
  minPayoutThreshold: string;
  allowVendorRegistration: boolean;
  requireProductApproval: boolean;
  maintenanceMode: boolean;
  guestCheckoutEnabled: boolean;
}

const DEFAULT_SETTINGS: GeneralStoreSettingsState = {
  storeName: "FEXA Marketplace",
  tagline: "Multi-vendor commerce built for speed and trust.",
  supportEmail: "support@fexa.ng",
  supportPhone: "+234 800 339 2026",
  hqAddress: "Plot 14, Admiralty Way, Lekki Phase 1, Lagos",
  currencyCode: "NGN",
  currencySymbol: "₦",
  timezone: "Africa/Lagos (WAT)",
  defaultCommissionRate: "10",
  minPayoutThreshold: "25000",
  allowVendorRegistration: true,
  requireProductApproval: true,
  maintenanceMode: false,
  guestCheckoutEnabled: false,
};

const formatNaira = (amount: number): string =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(Number.isNaN(amount) ? 0 : amount);

const GeneralStoreSettings: React.FC = () => {
  const [settings, setSettings] =
    useState<GeneralStoreSettingsState>(DEFAULT_SETTINGS);
  const [savedSnapshot, setSavedSnapshot] =
    useState<GeneralStoreSettingsState>(DEFAULT_SETTINGS);
  const [errors, setErrors] = useState<
    Partial<Record<keyof GeneralStoreSettingsState, string>>
  >({});
  const [saving, setSaving] = useState<boolean>(false);
  const [statusBanner, setStatusBanner] = useState<string | null>(null);

  const handleCurrencyChange = (code: "NGN" | "USD") => {
    setSettings((prev) => ({
      ...prev,
      currencyCode: code,
      currencySymbol: code === "NGN" ? "₦" : "$",
    }));
  };

  const validateForm = (): boolean => {
    const nextErrors: Partial<
      Record<keyof GeneralStoreSettingsState, string>
    > = {};

    if (!settings.storeName.trim()) {
      nextErrors.storeName = "Store name is required.";
    }
    if (!settings.supportEmail.trim() || !settings.supportEmail.includes("@")) {
      nextErrors.supportEmail = "Enter a valid support email address.";
    }

    const commission = Number(settings.defaultCommissionRate);
    if (
      settings.defaultCommissionRate === "" ||
      Number.isNaN(commission) ||
      commission < 0 ||
      commission > 100
    ) {
      nextErrors.defaultCommissionRate =
        "Commission must be between 0% and 100%.";
    }

    const threshold = Number(settings.minPayoutThreshold);
    if (
      settings.minPayoutThreshold === "" ||
      Number.isNaN(threshold) ||
      threshold < 0
    ) {
      nextErrors.minPayoutThreshold =
        "Enter a valid payout threshold amount.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setSaving(true);
    setStatusBanner(null);

    try {
      await new Promise((resolve) => setTimeout(resolve, 350));
      const normalized: GeneralStoreSettingsState = {
        ...settings,
        storeName: settings.storeName.trim(),
        tagline: settings.tagline.trim(),
        supportEmail: settings.supportEmail.trim(),
        supportPhone: settings.supportPhone.trim(),
        hqAddress: settings.hqAddress.trim(),
      };
      setSettings(normalized);
      setSavedSnapshot(normalized);
      setStatusBanner("General store settings saved.");
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    setSettings(savedSnapshot);
    setErrors({});
    setStatusBanner("Changes reverted to last saved settings.");
  };

  const summaryCards = [
    {
      topLabel: "STORE STATUS",
      value: settings.maintenanceMode ? "Maintenance" : "Live",
      bottomLabel: settings.maintenanceMode
        ? "Hidden from Public Buyers"
        : "Open for Marketplace Traffic",
      icon: Store,
      iconClass: settings.maintenanceMode
        ? "bg-amber-50 text-amber-600"
        : "bg-emerald-50 text-emerald-600",
    },
    {
      topLabel: "DEFAULT CURRENCY",
      value: `${settings.currencySymbol} ${settings.currencyCode}`,
      bottomLabel: settings.timezone,
      icon: Globe,
      iconClass: "bg-emerald-50 text-emerald-700",
    },
    {
      topLabel: "DEFAULT COMMISSION",
      value: `${settings.defaultCommissionRate || "0"}%`,
      bottomLabel: "Platform Fee per Sale",
      icon: Percent,
      iconClass: "bg-emerald-50 text-emerald-600",
    },
    {
      topLabel: "MIN PAYOUT",
      value: formatNaira(Number(settings.minPayoutThreshold)),
      bottomLabel: "Vendor Settlement Floor",
      icon: ShieldCheck,
      iconClass: "bg-emerald-50 text-emerald-700",
    },
  ];

  const toggleItems: {
    key:
      | "allowVendorRegistration"
      | "requireProductApproval"
      | "guestCheckoutEnabled"
      | "maintenanceMode";
    title: string;
    description: string;
  }[] = [
    {
      key: "allowVendorRegistration",
      title: "Allow Vendor Signups",
      description: "Let new merchants apply for a seller storefront on FEXA.",
    },
    {
      key: "requireProductApproval",
      title: "Require Product Moderation",
      description:
        "Review and approve new vendor listings before they go live.",
    },
    {
      key: "guestCheckoutEnabled",
      title: "Guest Checkout",
      description:
        "Allow customers to place orders without creating an account first.",
    },
    {
      key: "maintenanceMode",
      title: "Storefront Maintenance Mode",
      description:
        "Temporarily display a maintenance notice to public shoppers.",
    },
  ];

  return (
    <div className="min-h-full bg-slate-50 text-slate-900 p-2 sm:p-6 space-y-6">
      {/* Page Title & Breadcrumb */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <h1 className="text-xl font-bold text-slate-900">General Settings</h1>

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
              <span className="text-emerald-600">Settings</span>
            </li>
            <li className="text-slate-400">/</li>
            <li className="text-slate-400">General</li>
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

      {/* Status Banner */}
      {statusBanner && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl px-4 py-3 text-sm font-medium flex items-center gap-2.5">
          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
          <span>{statusBanner}</span>
        </div>
      )}

      {/* Main Settings Form */}
      <form
        onSubmit={handleSave}
        noValidate
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        {/* Left Column (2 cols): Store Identity & Regional/Commission Config */}
        <div className="lg:col-span-2 space-y-6">
          {/* Store Identity */}
          <section className="bg-white border border-slate-200/90 rounded-xl p-5 shadow-2xs space-y-4">
            <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">
              Store Identity & Contact
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="store-name"
                  className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5"
                >
                  STORE NAME
                </label>
                <input
                  id="store-name"
                  type="text"
                  value={settings.storeName}
                  onChange={(e) =>
                    setSettings({ ...settings, storeName: e.target.value })
                  }
                  className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-sm text-slate-800 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15"
                />
                {errors.storeName && (
                  <p className="text-xs text-red-600 mt-1">
                    {errors.storeName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="support-email"
                  className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5"
                >
                  SUPPORT EMAIL
                </label>
                <input
                  id="support-email"
                  type="email"
                  value={settings.supportEmail}
                  onChange={(e) =>
                    setSettings({ ...settings, supportEmail: e.target.value })
                  }
                  className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-sm text-slate-800 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15"
                />
                {errors.supportEmail && (
                  <p className="text-xs text-red-600 mt-1">
                    {errors.supportEmail}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="support-phone"
                  className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5"
                >
                  SUPPORT PHONE
                </label>
                <input
                  id="support-phone"
                  type="text"
                  value={settings.supportPhone}
                  onChange={(e) =>
                    setSettings({ ...settings, supportPhone: e.target.value })
                  }
                  className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-sm text-slate-800 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15"
                />
              </div>

              <div>
                <label
                  htmlFor="hq-address"
                  className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5"
                >
                  BUSINESS ADDRESS
                </label>
                <input
                  id="hq-address"
                  type="text"
                  value={settings.hqAddress}
                  onChange={(e) =>
                    setSettings({ ...settings, hqAddress: e.target.value })
                  }
                  className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-sm text-slate-800 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="store-tagline"
                className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5"
              >
                STORE TAGLINE
              </label>
              <input
                id="store-tagline"
                type="text"
                value={settings.tagline}
                onChange={(e) =>
                  setSettings({ ...settings, tagline: e.target.value })
                }
                className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-sm text-slate-800 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15"
              />
            </div>
          </section>

          {/* Localization & Marketplace Rules */}
          <section className="bg-white border border-slate-200/90 rounded-xl p-5 shadow-2xs space-y-4">
            <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">
              Currency, Timezone & Commission
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="store-currency"
                  className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5"
                >
                  PRIMARY CURRENCY
                </label>
                <select
                  id="store-currency"
                  value={settings.currencyCode}
                  onChange={(e) =>
                    handleCurrencyChange(e.target.value as "NGN" | "USD")
                  }
                  className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-800 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15 cursor-pointer"
                >
                  <option value="NGN">Nigerian Naira (₦ NGN)</option>
                  <option value="USD">US Dollar ($ USD)</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="store-timezone"
                  className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5"
                >
                  TIMEZONE
                </label>
                <select
                  id="store-timezone"
                  value={settings.timezone}
                  onChange={(e) =>
                    setSettings({ ...settings, timezone: e.target.value })
                  }
                  className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-800 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15 cursor-pointer"
                >
                  <option value="Africa/Lagos (WAT)">Africa/Lagos (WAT)</option>
                  <option value="UTC">UTC</option>
                  <option value="Europe/London (GMT)">
                    Europe/London (GMT)
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="default-commission"
                  className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5"
                >
                  DEFAULT COMMISSION (%)
                </label>
                <input
                  id="default-commission"
                  type="number"
                  min="0"
                  max="100"
                  step="0.5"
                  value={settings.defaultCommissionRate}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      defaultCommissionRate: e.target.value,
                    })
                  }
                  className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-sm text-slate-800 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15"
                />
                {errors.defaultCommissionRate && (
                  <p className="text-xs text-red-600 mt-1">
                    {errors.defaultCommissionRate}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="min-payout-threshold"
                  className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5"
                >
                  MINIMUM PAYOUT THRESHOLD (₦)
                </label>
                <input
                  id="min-payout-threshold"
                  type="number"
                  min="0"
                  step="500"
                  value={settings.minPayoutThreshold}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      minPayoutThreshold: e.target.value,
                    })
                  }
                  className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-sm text-slate-800 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15"
                />
                {errors.minPayoutThreshold && (
                  <p className="text-xs text-red-600 mt-1">
                    {errors.minPayoutThreshold}
                  </p>
                )}
              </div>
            </div>
          </section>
        </div>

        {/* Right Column (1 col): Storefront & Vendor Toggles + Save Actions */}
        <div className="space-y-6">
          <section className="bg-white border border-slate-200/90 rounded-xl p-5 shadow-2xs space-y-4">
            <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">
              Storefront Controls
            </h2>

            <div className="divide-y divide-slate-100">
              {toggleItems.map((toggle) => {
                const checked = settings[toggle.key];
                return (
                  <div
                    key={toggle.key}
                    className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-800">
                        {toggle.title}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {toggle.description}
                      </p>
                    </div>

                    <button
                      type="button"
                      role="switch"
                      aria-checked={checked}
                      aria-label={toggle.title}
                      onClick={() =>
                        setSettings((prev) => ({
                          ...prev,
                          [toggle.key]: !prev[toggle.key],
                        }))
                      }
                      className={`h-6 w-11 rounded-full p-0.5 transition-colors shrink-0 cursor-pointer ${
                        checked ? "bg-emerald-600" : "bg-slate-200"
                      }`}
                    >
                      <span
                        className={`block h-5 w-5 rounded-full bg-white shadow-2xs transition-transform ${
                          checked ? "translate-x-5" : "translate-x-0"
                        }`}
                      />
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="pt-3 border-t border-slate-100 flex flex-col gap-2.5">
              <button
                type="submit"
                disabled={saving}
                className="h-10 w-full inline-flex items-center justify-center gap-2 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-sm font-medium shadow-2xs transition-colors cursor-pointer"
              >
                <Save className="h-4 w-4" />
                <span>{saving ? "Saving..." : "Save Settings"}</span>
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="h-10 w-full inline-flex items-center justify-center gap-2 px-4 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-sm font-medium transition-colors cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Reset Changes</span>
              </button>
            </div>
          </section>
        </div>
      </form>
    </div>
  );
};

export default GeneralStoreSettings;