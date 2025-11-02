import { createBrowserRouter } from "react-router";
import { DefaultLayout } from "./DefaultLayout";
import { HomePage } from "./Product/HomePage";
import LoginPage from "./Auth/LoginPage";
import { AuthGuard, PublicRoute, RoleGuard, RootRedirect } from "@/context/authenticationContext";
import { UserPage } from "./User/UserPage";
import CartPage, {  } from "./Cart/CartPage";
import RegisterPage from "./Auth/RegisterPage";
import { AddProductPage } from "./Admin/AddProductPage";
import ProductDetailPage from "./Product/ProductDetailPage";
import { AdminDashboard } from "./Admin/AdminDashboard";
import { OrderDetailPage } from "./Admin/OrderDetailPage";
import { AllOrdersPage } from "./Admin/AllOrdersPage";
import { AdminProductsPage } from "./Admin/AdminProductsPage";
import { AdminProductDetail } from "./Admin/AdminProductDetail";
import { ProductListPage } from "./Product/ProductListPage";

export const routes = createBrowserRouter([
    {
        path: "/login",
        element: (
            <PublicRoute>
                <LoginPage />
            </PublicRoute>
        )
    },
    {
        path: "/register",
        element: (
            <PublicRoute>
                <RegisterPage />
            </PublicRoute>
        )
    },
    {
        path: "/",
        element: (
            <AuthGuard>
                <DefaultLayout/>
            </AuthGuard>
        ),
        children: [
            {
                index: true,
                element: <RootRedirect />
            },
            {
                path: "home-page",
                element: (
                    <AuthGuard>
                        <HomePage />
                    </AuthGuard>
                )
            },
            {
                path: "products",
                element: (
                    <AuthGuard>
                        <ProductListPage />
                    </AuthGuard>
                )
            },
            {
                path: "user",
                element: (
                    <AuthGuard>
                        <UserPage />
                    </AuthGuard>
                )
            },
            {
                path: "cart",
                element: (
                    <AuthGuard>
                        <CartPage />
                    </AuthGuard>
                )
            },
            {
                path: `product/:id`,
                element: (
                    <AuthGuard>
                        <ProductDetailPage />
                    </AuthGuard>
                )
            },
            {
                path: "admin/add-product",
                element: (
                    <RoleGuard allowedRoles={"admin"}>
                        <AddProductPage/>
                    </RoleGuard>
                )
            },
            {
                path: "admin/dashboard",
                element: (
                    <RoleGuard allowedRoles={"admin"}>
                        <AdminDashboard/>
                    </RoleGuard>
                )
            },
            {
                path: `admin/orders/:orderId`,
                element: (
                    <RoleGuard allowedRoles={"admin"}>
                        <OrderDetailPage/>
                    </RoleGuard>
                )
            },
            {
                path: `admin/orders-list/`,
                element: (
                    <RoleGuard allowedRoles={"admin"}>
                        <AllOrdersPage/>
                    </RoleGuard>
                )
            },
            {
                path: `admin/products/`,
                element: (
                    <RoleGuard allowedRoles={"admin"}>
                        <AdminProductsPage/>
                    </RoleGuard>
                )
            },
            {
                path: `admin/products/:productId`,
                element: (
                    <RoleGuard allowedRoles={"admin"}>
                        <AdminProductDetail/>
                    </RoleGuard>
                )
            }
        ],
    },
]);