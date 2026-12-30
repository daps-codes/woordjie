import { server_url } from '../js/config.js'
import { useState, useCallback, useEffect } from 'react'
import { AuthContext } from './auth.js'
import { saveResult } from '../js/streak.js'


// The single source of truth for who is logged in
export default function AuthProvider({ children }){
    const [token, setToken] = useState(() => localStorage.getItem('token'))
    const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user')))

    const logout = useCallback(() => {
        localStorage.clear()
        setToken(null)
        setUser(null)
    }, [])

    const refreshUser = useCallback(async () => {
        const current = localStorage.getItem('token')
        if(!current) return

        try{
            const response = await fetch(`${server_url}/profile`, { headers: { 'Authorization': current } })
            if(response.status === 401) return logout()
            if(!response.ok) throw new Error(`Response Status: ${response.status}`)

            const result = await response.json()
            localStorage.setItem('user', JSON.stringify(result))
            setUser(result)
        }catch(error){
            console.error(error)
        }
    }, [logout])

    const login = async (newToken) => {
        localStorage.removeItem('user')
        localStorage.setItem('token', newToken)
        await saveResult() // covers a game played before logging in
        await refreshUser()
        setToken(localStorage.getItem('token'))
    }

    useEffect(() => { refreshUser() }, [refreshUser])

    return (
        <AuthContext.Provider value={{ token, user, login, logout, refreshUser }}>
            {children}
        </AuthContext.Provider>
    )
}
