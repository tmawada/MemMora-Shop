import { createBrowserRouter } from "react-router";
import { DefaultLayout } from "./DefaultLayout";
import { HomePage } from "./Product/HomePage";
import LoginPage from "./Auth/LoginPage";
import { AuthGuard, PublicRoute, RoleGuard, RootRedirect } from "@/context/authenticationContext";
import { UserPage } from "./User/UserPage";
import CartPage, {  } from "./Cart/CartPage";
import RegisterPage from "./Auth/RegisterPage";
import { AdminCartPage } from "./Cart/AdminCartPage";
import {AdminPage } from "./Admin/AdminPage";
import ProductDetailPage from "./Product/ProductDetailPage";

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
                path: "admin-cart",
                element: (
                    <RoleGuard allowedRoles={"admin"}>
                        <AdminCartPage />
                    </RoleGuard>
                )
            },
            {
                path: "admin-dashboard",
                element: (
                    <RoleGuard allowedRoles={"admin"}>
                        <AdminPage></AdminPage>
                    </RoleGuard>
                )
            },
            {
                path: `product/:id`,
                element: (
                    <AuthGuard>
                        <ProductDetailPage />
                    </AuthGuard>
                )
            }
        ],
    },
]);