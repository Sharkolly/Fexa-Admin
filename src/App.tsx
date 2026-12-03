import { lazy, Suspense } from "react";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";
// const Home = lazy(() => import("./pages/Home"));
// const AddToCart = lazy(() => import("./pages/AddToCart"));
const SignIn = lazy(() => import("./pages/auth/SignIn"));
const SignUp = lazy(() => import("./pages/auth/SignUp"));
const NotFound = lazy(() => import("./pages/404"));
const VendorDashboard = lazy(() => import("./pages/Dashboard"));
const Layout = lazy(() => import("../components/ui/Layout"));
const Order = lazy(() => import("./pages/Order"));
const Settings = lazy(() => import("./pages/Settings"));
const Products = lazy(() => import("./pages/Products"));
const LayoutNoFooter = lazy(() => import("../components/ui/LayoutNoFooter"));
const ForgotPassword = lazy(() => import("./pages/auth/forgot-password"));
// const ProtectedRoute = lazy(() => import("../components/ProtectedRoute"));
const RedirectRoute = lazy(() => import("../components/RedirectRoute"));
// const AdminVendorProfile = lazy(() => import("./pages/Profile"));
import Loader from "../components/Loader";
import SalesReportSalesReport from "./pages/Sales";
import DashboardOverview from "./pages/Overview";
import AllProducts from "./pages/Products";
import AddNewProduct from "./pages/AddProduct";
import CategoriesPage from "./pages/Categories";
import OrdersPage from "./pages/Order";
import ReturnsAndRefunds from "./pages/Refund";
import CustomersPage from "./pages/Customers";
import VendorsPage from "./pages/Vendor";
import VendorPayouts from "./pages/Payouts";
import GeneralStoreSettings from "./pages/GeneralStore";
import StaffAndRolesPage from "./pages/Staff";
import VendorApprovalsPage from "./pages/Approval";
import GeneralOverviewPage from "./pages/SummaryOverview";

function App() {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route>
        <Route
          path="/login"
          element={
            <RedirectRoute>
              <SignIn />
            </RedirectRoute>
          }
        />
        <Route
          path="/signup"
          element={
            <RedirectRoute>
              <SignUp />
            </RedirectRoute>
          }
        />
        <Route
          path="/forgot-password"
          element={
            <RedirectRoute>
              <ForgotPassword />
            </RedirectRoute>
          }
        />
        <Route path="/" element={<Layout />}>
          <Route
            path="admin"
            element={
              // <ProtectedRoute>
              <DashboardOverview   />
              // {/* </ProtectedRoute> */}
            }
          />
          <Route
            path="admin/analytics"
            element={
              // <ProtectedRoute>
              <SalesReportSalesReport   />
              // </ProtectedRoute>
            }
          />
          <Route
            path="admin/summary-overview"
            element={
              // <ProtectedRoute>
              <GeneralOverviewPage  />
              // </ProtectedRoute>
            }
          />
          <Route
            path="admin/products/"
            element={
              // <ProtectedRoute>
              <AllProducts   />
              // </ProtectedRoute>
            }
          />
          <Route
            path="admin/product/new"
            element={
              // <ProtectedRoute>
              <AddNewProduct  />
              // </ProtectedRoute>
            }
          />
          <Route
            path="admin/orders"
            element={
              // <ProtectedRoute>
              <OrdersPage />
              // </ProtectedRoute>
            }
          />
          <Route
            path="admin/order/returns"
            element={
              // <ProtectedRoute>
              <ReturnsAndRefunds />
              // </ProtectedRoute>
            }
          />
          <Route
            path="admin/categories"
            element={
              // <ProtectedRoute>
              <CategoriesPage />
              // </ProtectedRoute>
            }
          />
          <Route
            path="admin/customers"
            element={
              // <ProtectedRoute>
              <CustomersPage />
              // </ProtectedRoute>
            }
          />
          <Route
            path="admin/vendors"
            element={
              // <ProtectedRoute>
              <VendorsPage />
              // </ProtectedRoute>
            }
          />
          <Route
            path="admin/vendor/approvals"
            element={
              // <ProtectedRoute>
              <VendorApprovalsPage />
              // </ProtectedRoute>
            }
          />
          <Route
            path="admin/vendor/payouts"
            element={
              // <ProtectedRoute>
              <VendorPayouts />
              // </ProtectedRoute>
            }
          />
          <Route
            path="admin/settings/general"
            element={
              // <ProtectedRoute>
              <GeneralStoreSettings />
              // </ProtectedRoute>
            }
          />
          <Route
            path="admin/settings/staff"
            element={
              // <ProtectedRoute>
              <StaffAndRolesPage />
              // </ProtectedRoute>
            }
          />

          <Route
            path="/my-product"
            element={
              // <ProtectedRoute>
              <Products />
              // </ProtectedRoute>
            }
          />
          <Route
            path="/settings"
            element={
              // <ProtectedRoute>
              <Settings />
              // </ProtectedRoute>
            }
          />
          <Route
            path="/order"
            element={
              // <ProtectedRoute>
              <Order />
              // </ProtectedRoute>
            }
          />
          {/* <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <AdminVendorProfile />
              </ProtectedRoute>
            } */}
          {/* /> */}
          <Route path="/" element={<VendorDashboard />} />

          <Route path="*" element={<NotFound />} />
        </Route>

        <Route path="/" element={<LayoutNoFooter />}></Route>
      </Route>,
    ),
  );

  return (
    <Suspense fallback={<Loader />}>
      <RouterProvider router={router} />
    </Suspense>
  );
}

export default App;
