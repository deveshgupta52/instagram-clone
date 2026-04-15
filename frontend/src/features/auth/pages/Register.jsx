import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router'
import { useAuth } from '../hooks/useAuth'
import { useSelector, useDispatch } from 'react-redux'
import { setError } from '../auth.slice'
import logo from '../../../assets/logo.png'
import { Loader2, CheckCircle2, XCircle, AlertCircle } from 'lucide-react'

const CommunityIllustration = () => (
  <div className="relative w-full h-80 mb-8 flex items-center justify-center">
    <svg viewBox="0 0 400 320" className="w-full h-full">
      {/* Background decorative circles */}
      <circle cx="40" cy="50" r="40" fill="#C1E8FF" opacity="0.2" />
      <circle cx="360" cy="80" r="35" fill="#7DA0CA" opacity="0.2" />
      <circle cx="200" cy="20" r="30" fill="#5483B3" opacity="0.15" />

      {/* Central connecting lines (network theme) */}
      <line x1="80" y1="140" x2="200" y2="160" stroke="#7DA0CA" strokeWidth="2" opacity="0.4" />
      <line x1="200" y1="160" x2="320" y2="140" stroke="#7DA0CA" strokeWidth="2" opacity="0.4" />
      <line x1="150" y1="100" x2="200" y2="160" stroke="#5483B3" strokeWidth="1.5" opacity="0.3" />
      <line x1="250" y1="100" x2="200" y2="160" stroke="#5483B3" strokeWidth="1.5" opacity="0.3" />

      {/* Person 1 - left */}
      <g>
        <circle cx="80" cy="100" r="13" fill="#7DA0CA" />
        <rect x="70" y="118" width="20" height="28" fill="#5483B3" />
        <rect x="60" y="148" width="10" height="24" fill="#021024" />
        <rect x="80" y="148" width="10" height="24" fill="#021024" />
      </g>

      {/* Person 2 - center top */}
      <g>
        <circle cx="200" cy="80" r="14" fill="#C1E8FF" />
        <rect x="189" y="100" width="22" height="32" fill="#7DA0CA" />
        <rect x="178" y="134" width="11" height="26" fill="#052659" />
        <rect x="211" y="134" width="11" height="26" fill="#052659" />
      </g>

      {/* Person 3 - right */}
      <g>
        <circle cx="320" cy="100" r="13" fill="#7DA0CA" />
        <rect x="310" y="118" width="20" height="28" fill="#5483B3" />
        <rect x="300" y="148" width="10" height="24" fill="#021024" />
        <rect x="320" y="148" width="10" height="24" fill="#021024" />
      </g>

      {/* Person 4 - bottom left */}
      <g>
        <circle cx="130" cy="200" r="12" fill="#5483B3" />
        <rect x="122" y="216" width="16" height="26" fill="#7DA0CA" />
        <rect x="114" y="244" width="9" height="22" fill="#021024" />
        <rect x="139" y="244" width="9" height="22" fill="#021024" />
      </g>

      {/* Person 5 - bottom right */}
      <g>
        <circle cx="270" cy="200" r="12" fill="#5483B3" />
        <rect x="262" y="216" width="16" height="26" fill="#7DA0CA" />
        <rect x="254" y="244" width="9" height="22" fill="#021024" />
        <rect x="279" y="244" width="9" height="22" fill="#021024" />
      </g>

      {/* Connecting nodes */}
      <circle cx="80" cy="120" r="3" fill="#C1E8FF" opacity="0.7" />
      <circle cx="200" cy="95" r="3" fill="#C1E8FF" opacity="0.7" />
      <circle cx="320" cy="120" r="3" fill="#C1E8FF" opacity="0.7" />
    </svg>
  </div>
)

const Register = () => {
  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  
  // Username availability state
  const [availability, setAvailability] = useState('idle') // 'idle' | 'checking' | 'available' | 'taken'
  
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { handleRegister, handleCheckUsername } = useAuth()
  const { loading, error } = useSelector(state => state.auth)

  // Clear errors on mount
  useEffect(() => {
    dispatch(setError(null))
  }, [dispatch])

  // Debounced username check
  useEffect(() => {
    if (!username) {
      setAvailability('idle')
      return
    }

    if (username.length < 3) {
      setAvailability('idle')
      return
    }

    setAvailability('checking')
    const timeoutId = setTimeout(async () => {
      const response = await handleCheckUsername(username)
      if (response.available) {
        setAvailability('available')
      } else {
        setAvailability('taken')
      }
    }, 500)

    return () => clearTimeout(timeoutId)
  }, [username])

  async function handleSubmit(e) {
    if (availability === 'taken') return
    e.preventDefault()
    await handleRegister(username, email, password)
    navigate('/')
  }

  // Remove blocking loading screen

  return (
    <main className="min-h-screen bg-gradient-to-b from-neutral-900 via-neutral-800 to-neutral-900 flex items-center justify-center p-4">
      <div className="w-full max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">

          {/* Left side - Illustration */}
          <div className="hidden md:flex flex-col items-center justify-center">
            <h2 className="text-4xl mb-4 text-center">
              Join the Network
            </h2>
            <CommunityIllustration />
            <p className="text-center text-md">
              Create your account and start connecting
            </p>
          </div>

          {/* Right side - Register Form */}
          <div className="bg-gradient-to-b from-neutral-950 rounded-2xl p-8">
            <div className="mb-8 text-center flex flex-col items-center">
              <img src={logo} alt="Radius" className="w-16 h-16 mb-4" />
              <h1 className="text-4xl font-medium text-white mb-2 tracking-tight">
                Radius
              </h1>
              <p className="text-primary-400">create new account</p>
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
              <div className="space-y-1">
                <label className="block text-sm text-primary-300 mb-2 font-medium">
                  Username
                </label>
                <div className="relative flex items-center">
                  <input
                    onChange={(e) => { setUsername(e.target.value) }}
                    type="text"
                    name="username"
                    id="username"
                    placeholder="Choose a username"
                    value={username}
                    className={`w-full rounded-lg px-4 py-3 pr-12 text-white bg-neutral-950 outline-none border transition-all ${
                      availability === 'available' ? 'border-green-500/50' : 
                      availability === 'taken' ? 'border-red-500/50' : 
                      'border-transparent'
                    }`}
                    required
                  />
                  <div className="absolute right-4">
                    {availability === 'checking' && (
                      <Loader2 className="w-5 h-5 text-blue-500 animate-spin" />
                    )}
                    {availability === 'available' && (
                      <CheckCircle2 className="w-5 h-5 text-green-500" />
                    )}
                    {availability === 'taken' && (
                      <XCircle className="w-5 h-5 text-red-500" />
                    )}
                  </div>
                </div>
                {availability === 'taken' && (
                  <p className="text-xs text-red-500 ml-1 mt-1 font-medium">Username is already taken</p>
                )}
                {availability === 'available' && (
                  <p className="text-xs text-green-500 ml-1 mt-1 font-medium">Username is available!</p>
                )}
              </div>

              {/* Email Input */}
              <div>
                <label className="block text-sm text-primary-300 mb-2">
                  Email
                </label>
                <input
                  onChange={(e) => { setEmail(e.target.value) }}
                  type="email"
                  name="email"
                  id="email"
                  placeholder="Enter your email address"
                  value={email}
                  className="w-full rounded-lg px-4 py-3 pr-12 text-white bg-neutral-950 outline-none border border-transparent focus:border-neutral-700 transition"
                  disabled={loading}
                  required
                />
              </div>

              {/* Password Input */}
              <div>
                <label className="block text-sm text-primary-300 mb-2">
                  Password
                </label>
                <div className="relative">
                  <input
                    onChange={(e) => { setPassword(e.target.value) }}
                    type={showPassword ? "text" : "password"}
                    name="password"
                    id="password"
                    placeholder="Create a password"
                    value={password}
                    className="w-full rounded-lg px-4 py-3 pr-12 text-white bg-neutral-950 outline-none border border-transparent focus:border-neutral-700 transition"
                    disabled={loading}
                    required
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

              {/* Register Button */}
              <button
                type="submit"
                disabled={loading || availability === 'taken'}
                className="w-full mt-8 rounded-lg bg-white px-6 py-3 font-bold text-primary-900 hover:bg-neutral-200 transition flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Creating Account...
                  </>
                ) : (
                  "Create Account"
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="my-6 flex items-center">
              <div className="flex-1 border-t border-primary-600 border-opacity-30"></div>
              <span className="px-3 text-sm text-primary-400">or</span>
              <div className="flex-1 border-t border-primary-600 border-opacity-30"></div>
            </div>

            {/* Login Link */}
            <div className="text-center">
              <p className="text-sm">
                Already have an account?{' '}
                <Link
                  to="/login"
                  className="text-sm text-blue-500"
                >
                  Sign in here
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Register
