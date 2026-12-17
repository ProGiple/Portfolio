import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import MainPage from './pages/mainPage/MainPage.jsx'
import {createBrowserRouter, Navigate, RouterProvider} from "react-router-dom";
import Header from "@pages/header/Header.jsx";
import AboutPage from "@pages/about/AboutPage.jsx";
import StatsPage from "@pages/stats/StatsPage.jsx";
import ProjectsPage from "@pages/projects/main/ProjectsPage.jsx";
import ProjectPage from "@pages/projects/once/ProjectPage.jsx";
import ErrorPage from "@pages/errorPage/ErrorPage.jsx";

const main_router = createBrowserRouter([
    {
        path: "/",
        element: <MainPage />,
        errorElement: <ErrorPage />
    },
    {
        path: "/about",
        element: <AboutPage />
    },
    {
        path: "/stats",
        element: <StatsPage />
    },
    {
        path: "/projects",
        element: <ProjectsPage />
    },
    {
        path: "/main",
        element: <Navigate to="/" replace />
    },
    {
        path: "/home",
        element: <Navigate to="/" replace />
    },
    {
        path: "/projects/:projectId",
        element: <ProjectPage />
    }
])

createRoot(document.getElementById('header')).render(
    <>
        <Header />
    </>
)

createRoot(document.getElementById('root')).render(
    <>
        <StrictMode>
            <RouterProvider router={main_router} />
        </StrictMode>
    </>
)
