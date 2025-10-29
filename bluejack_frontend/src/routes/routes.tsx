import { createBrowserRouter } from "react-router";
import { DefaultLayout } from "./DefaultLayout";
import { HomePage } from "./Shop/HomePage";
import LoginPage from "./Auth/LoginPage";
import { AuthGuard, PublicRoute, RootRedirect } from "@/context/authenticationContext";
import { UserPage } from "./User/UserPage";
import CartPage, {  } from "./Cart/CartPage";
import RegisterPage from "./Auth/RegisterPage";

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
            }
        ],
    },
]);