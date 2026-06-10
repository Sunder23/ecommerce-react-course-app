import { createContext, useState, useContext } from "react"

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(localStorage.getItem('current_user_email')
        ? { email: localStorage.getItem('current_user_email') }
        : null)

    const signup = (email, password) => {
        const users = JSON.parse(localStorage.getItem('users') || "[]")

        if (users.find(u => u.email === email)) {
            return { success: false, error: 'User already exists' }
        }
        const newUser = { email, password }
        users.push(newUser)
        localStorage.setItem('users', JSON.stringify(users))
        localStorage.setItem('current_user_email', email)
        setUser({ email })
        return { success: true }
    }

    const login = (email, password) => {
        const users = JSON.parse(localStorage.getItem('users') || "[]")
        if (!users.length) {
            return { success: false, error: 'Invalid credentials' }
        }
        const user = users.find(u => u.email === email && u.password === password)
        if (!user) {
            return { success: false, error: 'Invalid credentials' }
        }
        localStorage.setItem('current_user_email', user.email)
        setUser({ email })
        return { success: true }
    }

    const logout = () => {
        localStorage.removeItem('current_user_email')
        setUser(null)
    }
    return (
        <AuthContext.Provider value={{ user, signup, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
}


export const useAuth = () => {
    const { user, signup, login, logout } = useContext(AuthContext)
    return { user, signup, login, logout }
} 