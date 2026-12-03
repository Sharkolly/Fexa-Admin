import React, { useState, useMemo } from "react";
import {
  UserCog,
  UserCheck,
  Shield,
  UserX,
  Search,
  Plus,
  Pencil,
  Trash2,
  Table2,
  X,
} from "lucide-react";

type StaffRole =
  | "Super Admin"
  | "Operations Manager"
  | "Catalog Moderator"
  | "Finance & Payouts";

type StaffStatus = "Active" | "Suspended";

interface StaffMemberRecord {
  id: string;
  staffCode: string;
  fullName: string;
  email: string;
  role: StaffRole;
  lastActive: string;
  status: StaffStatus;
}

const INITIAL_STAFF: StaffMemberRecord[] = [
  {
    id: "stf-1",
    staffCode: "FX-STF-001",
    fullName: "Chinedu Okafor",
    email: "chinedu.admin@fexa.ng",
    role: "Super Admin",
    lastActive: "2 mins ago",
    status: "Active",
  },
  {
    id: "stf-2",
    staffCode: "FX-STF-002",
    fullName: "Amina Yusuf",
    email: "amina.ops@fexa.ng",
    role: "Operations Manager",
    lastActive: "28 mins ago",
    status: "Active",
  },
  {
    id: "stf-3",
    staffCode: "FX-STF-003",
    fullName: "Tunde Bakare",
    email: "tunde.catalog@fexa.ng",
    role: "Catalog Moderator",
    lastActive: "2 hours ago",
    status: "Active",
  },
  {
    id: "stf-4",
    staffCode: "FX-STF-004",
    fullName: "Ngozi Eze",
    email: "ngozi.finance@fexa.ng",
    role: "Finance & Payouts",
    lastActive: "Yesterday",
    status: "Active",
  },
  {
    id: "stf-5",
    staffCode: "FX-STF-005",
    fullName: "Ibrahim Musa",
    email: "ibrahim.mod@fexa.ng",
    role: "Catalog Moderator",
    lastActive: "Nov 18, 2026",
    status: "Suspended",
  },
];

const ROLE_OPTIONS: StaffRole[] = [
  "Super Admin",
  "Operations Manager",
  "Catalog Moderator",
  "Finance & Payouts",
];

const STATUS_FILTERS: ("All" | StaffStatus)[] = ["All", "Active", "Suspended"];

const StaffAndRolesPage: React.FC = () => {
  const [staffList, setStaffList] =
    useState<StaffMemberRecord[]>(INITIAL_STAFF);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [roleFilter, setRoleFilter] = useState<"All" | StaffRole>("All");
  const [statusFilter, setStatusFilter] = useState<"All" | StaffStatus>("All");

  // Add / Edit Modal State
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [editingStaff, setEditingStaff] = useState<StaffMemberRecord | null>(
    null
  );
  const [fullNameInput, setFullNameInput] = useState<string>("");
  const [emailInput, setEmailInput] = useState<string>("");
  const [roleInput, setRoleInput] = useState<StaffRole>("Catalog Moderator");
  const [statusInput, setStatusInput] = useState<StaffStatus>("Active");
  const [formError, setFormError] = useState<string | null>(null);

  // Delete Modal State
  const [staffToRemove, setStaffToRemove] = useState<StaffMemberRecord | null>(
    null
  );

  const filteredStaff = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return staffList.filter((member) => {
      const matchesRole = roleFilter === "All" || member.role === roleFilter;
      const matchesStatus =
        statusFilter === "All" || member.status === statusFilter;
      const matchesSearch =
        !q ||
        member.fullName.toLowerCase().includes(q) ||
        member.email.toLowerCase().includes(q) ||
        member.staffCode.toLowerCase().includes(q) ||
        member.role.toLowerCase().includes(q);

      return matchesRole && matchesStatus && matchesSearch;
    });
  }, [staffList, searchQuery, roleFilter, statusFilter]);

  const stats = useMemo(() => {
    const total = staffList.length;
    const active = staffList.filter((s) => s.status === "Active").length;
    const admins = staffList.filter((s) => s.role === "Super Admin").length;
    const suspended = staffList.filter((s) => s.status === "Suspended").length;

    return { total, active, admins, suspended };
  }, [staffList]);

  const summaryCards = [
    {
      topLabel: "TOTAL STAFF",
      value: String(stats.total),
      bottomLabel: "Admin & Team Accounts",
      icon: UserCog,
      iconClass: "bg-emerald-50 text-emerald-600",
    },
    {
      topLabel: "ACTIVE MEMBERS",
      value: String(stats.active),
      bottomLabel: "Currently Enabled Access",
      icon: UserCheck,
      iconClass: "bg-emerald-50 text-emerald-700",
    },
    {
      topLabel: "SUPER ADMINS",
      value: String(stats.admins),
      bottomLabel: "Full System Privileges",
      icon: Shield,
      iconClass: "bg-emerald-50 text-emerald-600",
    },
    {
      topLabel: "SUSPENDED",
      value: String(stats.suspended),
      bottomLabel: "Revoked or Paused Access",
      icon: UserX,
      iconClass: "bg-red-50 text-red-600",
    },
  ];

  const openInviteModal = () => {
    setEditingStaff(null);
    setFullNameInput("");
    setEmailInput("");
    setRoleInput("Catalog Moderator");
    setStatusInput("Active");
    setFormError(null);
    setModalOpen(true);
  };

  const openEditModal = (member: StaffMemberRecord) => {
    setEditingStaff(member);
    setFullNameInput(member.fullName);
    setEmailInput(member.email);
    setRoleInput(member.role);
    setStatusInput(member.status);
    setFormError(null);
    setModalOpen(true);
  };

  const handleSaveStaff = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = fullNameInput.trim();
    const trimmedEmail = emailInput.trim();

    if (!trimmedName) {
      setFormError("Full name is required.");
      return;
    }
    if (!trimmedEmail || !trimmedEmail.includes("@")) {
      setFormError("Enter a valid email address.");
      return;
    }

    if (editingStaff) {
      setStaffList((prev) =>
        prev.map((item) =>
          item.id === editingStaff.id
            ? {
                ...item,
                fullName: trimmedName,
                email: trimmedEmail,
                role: roleInput,
                status: statusInput,
              }
            : item
        )
      );
    } else {
      const nextCodeNum = String(staffList.length + 1).padStart(3, "0");
      const newMember: StaffMemberRecord = {
        id: `stf-${Date.now()}`,
        staffCode: `FX-STF-${nextCodeNum}`,
        fullName: trimmedName,
        email: trimmedEmail,
        role: roleInput,
        lastActive: "Invited just now",
        status: statusInput,
      };
      setStaffList((prev) => [newMember, ...prev]);
    }

    setModalOpen(false);
  };

  const handleToggleStatus = (id: string) => {
    setStaffList((prev) =>
      prev.map((member) =>
        member.id === id
          ? {
              ...member,
              status: member.status === "Active" ? "Suspended" : "Active",
            }
          : member
      )
    );
  };

  const handleConfirmRemove = () => {
    if (!staffToRemove) return;
    setStaffList((prev) => prev.filter((item) => item.id !== staffToRemove.id));
    setStaffToRemove(null);
  };

  const getRoleBadgeClass = (role: StaffRole) => {
    switch (role) {
      case "Super Admin":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
      case "Operations Manager":
        return "bg-sky-50 text-sky-700 border-sky-200";
      case "Finance & Payouts":
        return "bg-indigo-50 text-indigo-700 border-indigo-200";
      case "Catalog Moderator":
      default:
        return "bg-slate-100 text-slate-700 border-slate-200";
    }
  };

  const getStatusBadgeClass = (status: StaffStatus) =>
    status === "Active"
      ? "bg-emerald-50 text-emerald-700 border-emerald-200"
      : "bg-red-50 text-red-700 border-red-200";

  return (
    <div className="min-h-full bg-slate-50 text-slate-900 p-2 sm:p-2 space-y-6">
      {/* Page Title & Breadcrumb */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <h1 className="text-xl font-bold text-slate-900">Staff & Roles</h1>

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
            <li className="text-slate-400">Staff & Roles</li>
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

      {/* Search, Role/Status Filters & Invite Action Bar */}
      <section className="bg-white border border-slate-200/90 rounded-xl p-4 sm:p-5 shadow-2xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div className="relative w-full md:max-w-sm">
            <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search staff name, email, ID, or role..."
              className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50/70 pl-9 pr-3.5 text-sm text-slate-800 placeholder-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/15"
            />
          </div>

          <button
            type="button"
            onClick={openInviteModal}
            className="h-10 inline-flex items-center justify-center gap-2 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium shadow-2xs transition-colors cursor-pointer shrink-0"
          >
            <Plus className="h-4 w-4" />
            <span>Add Staff</span>
          </button>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 pt-1">
          {/* Role Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            {(["All", ...ROLE_OPTIONS] as const).map((r) => {
              const active = roleFilter === r;
              return (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRoleFilter(r)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-emerald-600 text-white shadow-2xs"
                      : "bg-slate-100 text-slate-600 hover:bg-emerald-50 hover:text-emerald-700"
                  }`}
                >
                  {r}
                </button>
              );
            })}
          </div>

          {/* Status Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            {STATUS_FILTERS.map((st) => {
              const active = statusFilter === st;
              return (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                    active
                      ? "bg-emerald-50 text-emerald-700 border-emerald-300 font-semibold"
                      : "bg-white text-slate-500 border-slate-200 hover:border-emerald-200 hover:text-emerald-700"
                  }`}
                >
                  {st}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Staff Table */}
      <section className="bg-white border border-slate-200/90 rounded-xl shadow-2xs overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200/90 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Table2 className="h-4 w-4 text-slate-500" />
            <h2 className="text-sm font-bold text-slate-900">
              Team Members & Permissions
            </h2>
          </div>

          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/80">
            {filteredStaff.length}{" "}
            {filteredStaff.length === 1 ? "member" : "members"}
          </span>
        </div>

        {filteredStaff.length === 0 ? (
          <div className="p-10 text-center">
            <UserCog className="h-8 w-8 text-slate-400 mx-auto mb-2" />
            <p className="text-sm font-semibold text-slate-800">
              No staff members found
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Try adjusting your search or role/status filters.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200/90 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <th className="py-3.5 px-5">STAFF MEMBER</th>
                  <th className="py-3.5 px-4">ROLE</th>
                  <th className="py-3.5 px-4">LAST ACTIVE</th>
                  <th className="py-3.5 px-4 text-center">STATUS</th>
                  <th className="py-3.5 px-5 text-right">ACTIONS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredStaff.map((member) => (
                  <tr
                    key={member.id}
                    className="hover:bg-slate-50/80 transition-colors"
                  >
                    <td className="py-3.5 px-5 whitespace-nowrap">
                      <p className="font-semibold text-slate-900">
                        {member.fullName}
                      </p>
                      <p className="text-xs text-slate-400">
                        {member.email} • {member.staffCode}
                      </p>
                    </td>

                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getRoleBadgeClass(
                          member.role
                        )}`}
                      >
                        {member.role}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-slate-500 whitespace-nowrap">
                      {member.lastActive}
                    </td>

                    <td className="py-3.5 px-4 text-center whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => handleToggleStatus(member.id)}
                        title="Click to toggle status"
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${getStatusBadgeClass(
                          member.status
                        )}`}
                      >
                        {member.status}
                      </button>
                    </td>

                    <td className="py-3.5 px-5 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => openEditModal(member)}
                          aria-label={`Edit ${member.fullName}`}
                          className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:border-emerald-600 hover:bg-emerald-50 hover:text-emerald-700 transition-colors cursor-pointer"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setStaffToRemove(member)}
                          aria-label={`Remove ${member.fullName}`}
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

      {/* Add / Edit Staff Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="bg-white border border-slate-200 rounded-xl max-w-md w-full p-5 shadow-lg space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">
                {editingStaff ? "Edit Staff Member" : "Add Staff Member"}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close staff modal"
                className="p-1 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSaveStaff} className="space-y-4">
              <div>
                <label
                  htmlFor="staff-fullname"
                  className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5"
                >
                  FULL NAME
                </label>
                <input
                  id="staff-fullname"
                  type="text"
                  value={fullNameInput}
                  onChange={(e) => {
                    setFullNameInput(e.target.value);
                    setFormError(null);
                  }}
                  placeholder="e.g., Zainab Bello"
                  className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-sm text-slate-800 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15"
                />
              </div>

              <div>
                <label
                  htmlFor="staff-email"
                  className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5"
                >
                  EMAIL ADDRESS
                </label>
                <input
                  id="staff-email"
                  type="email"
                  value={emailInput}
                  onChange={(e) => {
                    setEmailInput(e.target.value);
                    setFormError(null);
                  }}
                  placeholder="zainab@fexa.ng"
                  className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-sm text-slate-800 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15"
                />
              </div>

              {formError && (
                <p className="text-xs text-red-600">{formError}</p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="staff-role"
                    className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5"
                  >
                    ROLE
                  </label>
                  <select
                    id="staff-role"
                    value={roleInput}
                    onChange={(e) => setRoleInput(e.target.value as StaffRole)}
                    className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-800 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15 cursor-pointer"
                  >
                    {ROLE_OPTIONS.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="staff-status"
                    className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5"
                  >
                    STATUS
                  </label>
                  <select
                    id="staff-status"
                    value={statusInput}
                    onChange={(e) =>
                      setStatusInput(e.target.value as StaffStatus)
                    }
                    className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-800 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15 cursor-pointer"
                  >
                    <option value="Active">Active</option>
                    <option value="Suspended">Suspended</option>
                  </select>
                </div>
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
                  {editingStaff ? "Save Changes" : "Add Staff"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Remove Confirmation Modal */}
      {staffToRemove && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="bg-white border border-slate-200 rounded-xl max-w-sm w-full p-5 shadow-lg space-y-4">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Remove Staff Member
              </h3>
              <p className="text-sm text-slate-500 mt-1">
                Are you sure you want to remove{" "}
                <span className="font-semibold text-slate-800">
                  {staffToRemove.fullName}
                </span>
                ? Their admin access will be revoked immediately.
              </p>
            </div>

            <div className="flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setStaffToRemove(null)}
                className="px-4 py-2 rounded-lg border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmRemove}
                className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-medium transition-colors cursor-pointer"
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StaffAndRolesPage;