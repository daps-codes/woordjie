import { Navigate } from 'react-router-dom'
import { useAuth } from './auth.js'

// Pages that need an account
export function RequireAuth({ children }){
    return useAuth().token ? children : <Navigate to="/login" replace />
}

// Pages that only make sense when logged out
export function GuestOnly({ children }){
    return useAuth().token ? <Navigate to="/profile" replace /> : children
}
