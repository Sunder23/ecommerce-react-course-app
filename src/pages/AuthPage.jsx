import { useContext, useState } from "react"
import { useForm } from "react-hook-form"
import { AuthContext } from "../context/AuthContext"
import { useNavigate } from "react-router-dom"

export const AuthPage = () => {
    const navigate = useNavigate()
    const [mode, setMode] = useState('signin')
    const [error, setError] = useState(null)
    const { register, handleSubmit, formState: { errors } } = useForm()
    const { signup, login, user } = useContext(AuthContext)

    const switchMode = () => {
        setMode(mode === 'signin' ? 'signup' : 'signin')
        setError(null)
    }

    const onSubmit = ({ email, password }) => {
        let result = null
        if (mode === 'signup') {
            result = signup(email, password)
            navigate('/', { replace: true })
        } else {
            result = login(email, password)
            navigate('/', { replace: true })
        }
        if (!result.success) {
            setError(result.error)
        }
    }

    return (
        <div className="page">
            <div className="container">
                <div className="auth-container">
                    <h1 className="page-title">{mode === 'signin' ? 'Sign In' : 'Sign Up'}</h1>
                    {user && <p className="text-success">Welcome, {user.email}</p>}
                    <form onSubmit={handleSubmit(onSubmit)} className="auth-form">
                        {error && <p className="error-message">{error}</p>}
                        <div className="form-group">
                            <label htmlFor="email" className="form-label">Email</label>
                            <input {...register('email', {
                                required: 'Email is required',
                            })} id="email" type="email" name="email" placeholder="Enter your email" className="form-input" />
                            {errors.email && <p className="form-error">{errors.email.message}</p>}
                        </div>
                        <div className="form-group">
                            <label htmlFor="password" className="form-label">Password</label>
                            <input {...register('password', {
                                required: 'Password is required',
                                minLength: {
                                    value: 6,
                                    message: 'Password must be at least 6 characters long',
                                }
                            })} id="password" type="password" name="password" placeholder="Enter your password" className="form-input" />
                            {errors.password && <p className="form-error">{errors.password.message}</p>}
                        </div>
                        <button type="submit" className="btn btn-primary btn-large"> {mode === 'signup' ? 'Sign Up' : 'Sign In'}</button>
                    </form>

                    <div className="auth-switch">
                        <p>
                            {mode === 'signin' ? 'Don\'t have an account?' : 'Already have an account?'} <span className="auth-link" onClick={switchMode}>{mode === 'signin' ? 'Sign Up' : 'Sign In'}</span>
                        </p>
                    </div>

                </div>
            </div>
        </div>
    )
}
