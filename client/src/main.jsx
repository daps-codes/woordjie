import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import Begin from './pages/Begin.jsx'
import Game from './pages/Game.jsx'
import Result from './pages/Result.jsx'
import Bye from './pages/Bye.jsx'
import Register from './pages/register.jsx'
import Login from './pages/login.jsx'
import Profile from './pages/profile.jsx'
import EditProfile from './pages/EditProfile.jsx'
import Admin from './pages/Admin.jsx'
import Privacy from './pages/Privacy.jsx'
import History from './pages/History.jsx'
import NotFound from './pages/NotFound.jsx'

import AuthProvider from './auth/AuthProvider.jsx'
import { RequireAuth, GuestOnly } from './auth/Guards.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

const router = createBrowserRouter([
    { path: "/", element: <App /> },
    { path: "/begin", element: <Begin /> },
    { path: "/game", element: <Game /> },
    { path: "/result", element: <Result /> },
    { path: "/bye", element: <Bye /> },
    { path: "/register", element: <GuestOnly><Register /></GuestOnly> },
    { path: "/login", element: <GuestOnly><Login /></GuestOnly> },
    { path: "/profile", element: <RequireAuth><Profile /></RequireAuth> },
    { path: "/edit-profile", element: <RequireAuth><EditProfile /></RequireAuth> },
    { path: "/dashboard", element: <RequireAuth><Admin /></RequireAuth> },
    { path: "/privacy", element: <Privacy /> },
    { path: "/history", element: <RequireAuth><History /></RequireAuth> },
    { path: "*", element: <NotFound /> }
])

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <AuthProvider>
            <RouterProvider router={router} />
        </AuthProvider>
    </StrictMode>
)
