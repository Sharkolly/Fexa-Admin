import React, { useState, useEffect } from 'react';
import { NavLink, useLocation, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  FolderTree,
  ShoppingCart,
  Users,
  Store,
  // Tag,
  // Star,
  Settings,
  ChevronDown,
  X,
  PanelLeftClose,
  PanelLeftOpen,
  LogOut,
  ShieldCheck,
} from 'lucide-react';

interface SubMenuItem {
  label: string;
  path: string;
  badge?: string | number;
}

interface MenuItem {
  id: string;
  label: string;
  icon: React.ElementType;
  path?: string;
  badge?: string | number;
  subItems?: SubMenuItem[];
}

const ADMIN_NAV_ITEMS: MenuItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: LayoutDashboard,
    subItems: [
      { label: 'Overview', path: '/admin' },
      { label: 'Summary Overview', path: '/admin/summary-overview' },
      { label: 'Sales & Analytics', path: '/admin/analytics' },
    ],
  },
  {
    id: 'products',
    label: 'Products',
    icon: Package,
    subItems: [
      { label: 'All Products', path: '/admin/products' },
      { label: 'Add New Product', path: '/admin/product/new' },
      { label: 'Inventory & Stock', path: '/admin/products/inventory', badge: 'Low' },
    ],
  },
  {
    id: 'categories',
    label: 'Categories',
    icon: FolderTree,
    path: '/admin/categories',
  },
  {
    id: 'orders',
    label: 'Orders',
    icon: ShoppingCart,
    badge: 12,
    subItems: [
      { label: 'All Orders', path: '/admin/orders', badge: 12 },
      { label: 'Returns & Refunds', path: '/admin/order/returns' },
    ],
  },
  {
    id: 'customers',
    label: 'Customers',
    icon: Users,
    path: '/admin/customers',
  },
  {
    id: 'vendors',
    label: 'Vendors',
    icon: Store,
    subItems: [
      { label: 'All Vendors', path: '/admin/vendors' },
      { label: 'Pending Approvals', path: '/admin/vendor/approvals', badge: 3 },
      { label: 'Payouts', path: '/admin/vendor/payouts' },
    ],
  },
  // {
  //   id: 'promotions',
  //   label: 'Marketing',
  //   icon: Tag,
  //   subItems: [
  //     { label: 'Coupons & Discounts', path: '/admin/promotions' },
  //     { label: 'Create Coupon', path: '/admin/promotions/new' },
  //     { label: 'Storefront Banners', path: '/admin/promotions/banners' },
  //   ],
  // },
  // {
  //   id: 'reviews',
  //   label: 'Reviews',
  //   icon: Star,
  //   path: '/admin/reviews',
  // },
  {
    id: 'settings',
    label: 'Settings',
    icon: Settings,
    subItems: [
      { label: 'General Store', path: '/admin/settings/general' },
      // { label: 'Payment Gateways', path: '/admin/settings/payments' },
      // { label: 'Shipping Zones', path: '/admin/settings/shipping' },
      { label: 'Staff & Roles', path: '/admin/settings/staff' },
    ],
  },
];

interface AdminSidebarProps {
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({
  mobileOpen,
  setMobileOpen,
  collapsed,
  setCollapsed,
}) => {
  const location = useLocation();
  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({});

  const activeParent = ADMIN_NAV_ITEMS.find((item) =>
      item.subItems?.some(
        (sub) =>
          location.pathname === sub.path ||
          (sub.path !== '/admin' && location.pathname.startsWith(sub.path))
      )
    );

  // Close mobile sidebar automatically on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, setMobileOpen]);

  const toggleMenu = (id: string) => {
    if (collapsed) {
      setCollapsed(false);
      setOpenMenus((prev) => ({ ...prev, [id]: true }));
      return;
    }
    setOpenMenus((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const isParentActive = (item: MenuItem) => {
    if (item.path) {
      return location.pathname === item.path;
    }
    return item.subItems?.some((sub) =>
      sub.path === '/admin'
        ? location.pathname === '/admin'
        : location.pathname.startsWith(sub.path)
    );
  };

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-xs transition-opacity lg:hidden"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex flex-col border-r border-slate-200 bg-white transition-all duration-300 ease-in-out lg:static lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        } ${collapsed ? 'lg:w-20' : 'w-72'}`}
      >
        {/* Brand Header */}
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-slate-200 px-4">
          <Link
            to="/admin"
            className="flex items-center gap-3 overflow-hidden"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-600 text-white shadow-xs">
              <ShieldCheck className="h-5 w-5" />
            </div>
            {!collapsed && (
              <div className="flex flex-col">
                <span className="text-base font-bold tracking-tight text-slate-900">
                  FEXA <span className="text-emerald-600">ADMIN</span>
                </span>
                <span className="text-[11px] font-medium text-slate-400">
                  Store Control Panel
                </span>
              </div>
            )}
          </Link>

          {/* Mobile Close Button */}
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-700 lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Desktop Collapse Button */}
          <button
            type="button"
            onClick={() => setCollapsed(!collapsed)}
            className="hidden rounded-lg p-1.5 text-slate-400 hover:bg-emerald-50 hover:text-emerald-700 lg:flex"
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? (
              <PanelLeftOpen className="h-5 w-5" />
            ) : (
              <PanelLeftClose className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Scrollable Navigation Links */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4 scrollbar-thin">
          {ADMIN_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const hasSubItems = Boolean(item.subItems?.length);
            const isOpen = openMenus[item.id] ?? activeParent?.id === item.id;
            const active = isParentActive(item);

            if (!hasSubItems && item.path) {
              return (
                <NavLink
                  key={item.id}
                  to={item.path}
                  end={item.path === '/admin'}
                  title={collapsed ? item.label : undefined}
                  className={({ isActive }) =>
                    `group flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-emerald-600 text-white shadow-xs'
                        : 'text-slate-600 hover:bg-emerald-50/80 hover:text-emerald-700'
                    }`
                  }
                >
                  <div className="flex items-center gap-3 truncate">
                    <Icon className="h-5 w-5 shrink-0" />
                    {!collapsed && <span className="truncate">{item.label}</span>}
                  </div>
                  {!collapsed && item.badge && (
                    <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-700">
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              );
            }

            return (
              <div key={item.id} className="space-y-1">
                <button
                  type="button"
                  onClick={() => toggleMenu(item.id)}
                  title={collapsed ? item.label : undefined}
                  className={`group flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900'
                  }`}
                >
                  <div className="flex items-center gap-3 truncate">
                    <Icon
                      className={`h-5 w-5 shrink-0 ${
                        active
                          ? 'text-emerald-600'
                          : 'text-slate-500 group-hover:text-emerald-600'
                      }`}
                    />
                    {!collapsed && <span className="truncate">{item.label}</span>}
                  </div>

                  {!collapsed && (
                    <div className="flex items-center gap-2">
                      {item.badge && (
                        <span className="rounded-full bg-emerald-600 px-2 py-0.5 text-[11px] font-semibold text-white">
                          {item.badge}
                        </span>
                      )}
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-emerald-600' : ''
                        }`}
                      />
                    </div>
                  )}
                </button>

                {/* Sub-links Accordion */}
                {!collapsed && isOpen && item.subItems && (
                  <div className="ml-4 space-y-1 border-l-2 border-emerald-100 pl-3 pt-0.5">
                    {item.subItems.map((sub) => (
                      <NavLink
                        key={sub.path}
                        to={sub.path}
                        end={sub.path === '/admin'}
                        className={({ isActive }) =>
                          `flex items-center justify-between rounded-md px-3 py-2 text-sm transition-colors ${
                            isActive
                              ? 'bg-emerald-600 font-medium text-white shadow-2xs'
                              : 'text-slate-600 hover:bg-emerald-50 hover:text-emerald-700'
                          }`
                        }
                      >
                        <span className="truncate">{sub.label}</span>
                        {sub.badge && (
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                              sub.badge === 'Low'
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-emerald-100 text-emerald-700'
                            }`}
                          >
                            {sub.badge}
                          </span>
                        )}
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Bottom Admin Profile & Logout */}
        <div className="shrink-0 border-t border-slate-200 p-3">
          <div
            className={`flex items-center ${
              collapsed ? 'justify-center' : 'justify-between'
            } rounded-lg bg-slate-50 p-2.5`}
          >
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-700 text-sm font-bold text-white">
                FA
              </div>
              {!collapsed && (
                <div className="truncate">
                  <p className="truncate text-sm font-semibold text-slate-800">
                    Fexa Admin
                  </p>
                  <p className="truncate text-xs text-slate-500">
                    admin@fexa.shop
                  </p>
                </div>
              )}
            </div>

            {!collapsed && (
              <button
                type="button"
                onClick={() => console.log('Logout clicked')}
                title="Sign out"
                className="rounded-md p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
              >
                <LogOut className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </aside>
    </>
  );
};