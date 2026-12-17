import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import MainPage from './pages/mainPage/MainPage.jsx'
import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom";
import RootLayout from "@pages/RootLayout.jsx";
import AboutPage from "@pages/about/AboutPage.jsx";
import StatsPage from "@pages/stats/StatsPage.jsx";
import ProjectsPage from "@pages/projects/main/ProjectsPage.jsx";
import ProjectPage from "@pages/projects/once/ProjectPage.jsx";
import ErrorPage from "@pages/errorPage/ErrorPage.jsx";

const main_router = createBrowserRouter([
    {
        path: "/",
        element: <RootLayout />,
        errorElement: <ErrorPage />,
        children: [
            {
                index: true,
                element: <MainPage />
            },
            {
                path: "about",
                element: <AboutPage />
            },
            {
                path: "stats",
                element: <StatsPage />
            },
            {
                path: "projects",
                element: <ProjectsPage />
            },
            {
                path: "projects/:projectId",
                element: <ProjectPage />
            },
            {
                path: "main",
                element: <Navigate to="/" replace />
            },
            {
                path: "home",
                element: <Navigate to="/" replace />
            },
            {
                path: "*",
                element: <ErrorPage />
            }
        ]
    }
])

createRoot(document.getElementById('app')).render(
    <StrictMode>
        <RouterProvider router={main_router} />
    </StrictMode>
)
