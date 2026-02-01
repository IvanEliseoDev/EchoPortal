import { createBrowserRouter, Navigate } from "react-router";
import { EchoLayout } from "./modules/layout/EchoLayout";
import { LandingPage } from "./modules/pages/LandingPage";
import { InstructionPage } from "./modules/pages/InstructionPage";
import { RegisterPage } from "./modules/pages/RegisterPage";

export const appRouter = createBrowserRouter([
    {
        path: '/',
        element: <EchoLayout />,
        children: [
            {
                index: true,
                element: <LandingPage />
            },
            {
                path: '/Instructions',
                element: <InstructionPage />
            },
            {
                path: '/Register',
                element: <RegisterPage />
            }
        ]
    },
    {
        path: '*',
        element: <Navigate to= '/' />
    }
])