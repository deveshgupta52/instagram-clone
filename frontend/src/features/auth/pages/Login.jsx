import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router'
import { useAuth } from '../hooks/useAuth'
import { useSelector, useDispatch } from 'react-redux'
import { setError } from '../auth.slice'
import logo from '../../../assets/logo.png'
import { Loader2, AlertCircle } from 'lucide-react'

const PeopleIllustration = () => (
  <div className="relative w-full h-80 mb-8 flex items-center justify-center">
    <svg viewBox="0 0 400 320" className="w-full h-full">
      {/* Background circles for depth */}
      <circle cx="50" cy="40" r="35" fill="#7DA0CA" opacity="0.3" />
      <circle cx="350" cy="60" r="30" fill="#5483B3" opacity="0.2" />
      <circle cx="200" cy="30" r="25" fill="#C1E8FF" opacity="0.4" />

      {/* Group of people - stylized community theme */}
      {/* Person 1 - left front */}
      <g>
        <circle cx="60" cy="140" r="12" fill="#7DA0CA" /> {/* head */}
        <rect x="52" y="155" width="16" height="25" fill="#5483B3" /> {/* body */}
        <rect x="45" y="182" width="8" height="20" fill="#021024" /> {/* left leg */}
        <rect x="67" y="182" width="8" height="20" fill="#021024" /> {/* right leg */}
      </g>

      {/* Person 2 - center back (taller) */}
      <g>
        <circle cx="130" cy="110" r="14" fill="#C1E8FF" /> {/* head */}
        <rect x="120" y="128" width="20" height="32" fill="#7DA0CA" /> {/* body */}
        <rect x="110" y="162" width="10" height="25" fill="#052659" /> {/* left leg */}
        <rect x="140" y="162" width="10" height="25" fill="#052659" /> {/* right leg */}
      </g>

      {/* Person 3 - center */}
      <g>
        <circle cx="200" cy="135" r="13" fill="#5483B3" /> {/* head */}
        <rect x="191" y="152" width="18" height="28" fill="#7DA0CA" /> {/* body */}
        <rect x="182" y="182" width="9" height="22" fill="#021024" /> {/* left leg */}
        <rect x="209" y="182" width="9" height="22" fill="#021024" /> {/* right leg */}
      </g>

      {/* Person 4 - right */}
      <g>
        <circle cx="280" cy="140" r="12" fill="#7DA0CA" /> {/* head */}
        <rect x="272" y="156" width="16" height="26" fill="#5483B3" /> {/* body */}
        <rect x="265" y="184" width="8" height="21" fill="#021024" /> {/* left leg */}
        <rect x="287" y="184" width="8" height="21" fill="#021024" /> {/* right leg */}
      </g>

      {/* Person 5 - far right back */}
      <g>
        <circle cx="340" cy="120" r="11" fill="#C1E8FF" /> {/* head */}
        <rect x="333" y="135" width="14" height="30" fill="#7DA0CA" /> {/* body */}
        <rect x="326" y="167" width="8" height="23" fill="#052659" /> {/* left leg */}
        <rect x="347" y="167" width="8" height="23" fill="#052659" /> {/* right leg */}
      </g>

      {/* Bottom conversation circles */}
      <circle cx="100" cy="260" r="8" fill="#C1E8FF" opacity="0.6" />
      <circle cx="140" cy="270" r="7" fill="#7DA0CA" opacity="0.6" />
      <circle cx="180" cy="265" r="6" fill="#5483B3" opacity="0.6" />
      <circle cx="220" cy="272" r="7" fill="#7DA0CA" opacity="0.6" />
      <circle cx="260" cy="268" r="8" fill="#C1E8FF" opacity="0.6" />
      <circle cx="310" cy="260" r="6" fill="#5483B3" opacity="0.6" />
    </svg>
  </div>
)

const Login = () => {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  
  const { handleLogin } = useAuth()
  const { loading, error } = useSelector(state => state.auth)
  const navigate = useNavigate()
  const dispatch = useDispatch()

  // Clear errors on mount
  useEffect(() => {
    dispatch(setError(null))
  }, [dispatch])

  const handleSubmit = async (e) => {
    e.preventDefault()
    await handleLogin(username, password)
    navigate('/')
  }

  // Remove the full-page loading screen to allow button loading state

  return (
    <main className="min-h-screen bg-gradient-to-b from-neutral-900 via-neutral-800 to-neutral-900 flex items-center justify-center p-4">
      <div className="w-full max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">

          {/* Left side - Illustration */}
          <div className="hidden md:flex flex-col items-center justify-center">
            <h2 className="text-4xl   mb-4 text-center">
              Connect with Community
            </h2>
            <PeopleIllustration />
            <p className=" text-center text-md">
              Connect with the users around you
            </p>
          </div>

          {/* Right side - Login Form */}
          <div className="bg-gradient-to-b from-neutral-950  rounded-2xl p-8 ">
            <div className="mb-8 text-center flex flex-col items-center">
              <img src={logo} alt="Radius" className="w-16 h-16 mb-4" />
              <h1 className="text-4xl font-medium text-white mb-2 tracking-tight">
                Radius
              </h1>
              <p className="text-primary-400">connect again</p>
            </div>

            {/* Error Message */}
            {error && (
              <div className="mb-6 p-4 bg-red-500/10 border border-red-500/50 rounded-lg flex items-center gap-3 text-red-500 animate-in fade-in slide-in-from-top-2 duration-300">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <p className="text-sm font-medium">{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Username Input */}
              <div>
                <label className="block text-sm  text-primary-300 mb-2">
                  Username
                </label>
                <input
                  onChange={(e) => { setUsername(e.target.value) }}
                  type="text"
                  name="username"
                  id="username"
                  placeholder="Enter your username"
                  value={username}
                  className="w-full rounded-lg px-4 py-3 pr-12 text-white bg-neutral-950 outline-none border border-transparent focus:border-neutral-700 transition"
                  disabled={loading}
                />
              </div>

              {/* Password Input */}
              <div>
                <label className="block text-sm  text-primary-300 mb-2">
                  Password
                </label>
                <div className="relative">
                  <input
                    onChange={(e) => { setPassword(e.target.value) }}
                    type={showPassword ? "text" : "password"}
                    name="password"
                    id="password"
                    placeholder="Enter your password"
                    value={password}
                    className="w-full rounded-lg px-4 py-3 pr-12 text-white bg-neutral-950 outline-none border border-transparent focus:border-neutral-700 transition"
                    disabled={loading}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-primary-400 hover:text-primary-300 transition"
                  >
                    {showPassword ? (
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                        <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                      </svg>
                    ) : (
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M3.707 2.293a1 1 0 00-1.414 1.414l14 14a1 1 0 001.414-1.414l-1.473-1.473A10.014 10.014 0 0019.542 10C18.268 5.943 14.478 3 10 3a9.958 9.958 0 00-4.512 1.074l-1.78-1.781zm4.261 4.26l1.514 1.515a2.003 2.003 0 012.45 2.45l1.514 1.514a4 4 0 00-5.478-5.478z" clipRule="evenodd" />
                        <path d="M15.171 11.586a4 4 0 111.414-1.414l1.473 1.473c.078.088.157.177.233.266l1.414-1.414a1 1 0 00-1.414-1.414L15.171 11.586z" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full mt-8 rounded-lg bg-white px-6 py-3 font-bold text-primary-900 hover:bg-neutral-200 transition flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Signing In...
                  </>
                ) : (
                  "Sign In"
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="my-6 flex items-center">
              <div className="flex-1 border-t border-primary-600 border-opacity-30"></div>
              <span className="px-3 text-sm text-primary-400">or</span>
              <div className="flex-1 border-t border-primary-600 border-opacity-30"></div>
            </div>

            {/* Register Link */}
            <div className="text-center">
              <p className='text-sm'>
                Don't have an account?{' '}
                <Link
                  to="/register"
                  className="text-sm text-blue-500"
                >
                  Sign up here
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Login

