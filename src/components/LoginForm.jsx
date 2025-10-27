import { useState } from "react"
import Cookies from 'js-cookie'
import { Navigate, useNavigate, Link } from 'react-router-dom'

const websiteLogoInForm =
  'https://assets.ccbp.in/frontend/react-js/logo-img.png'

const LoginForm = () => {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [showSubmitError, setShowSubmitError] = useState(false)
  const [errorMsg, setErrorMsg] = useState("")

  const navigate = useNavigate();

  const onSubmitSuccess = jwtToken => {
    Cookies.set('jwt_token', jwtToken, { expires: 30, path: "/" })
    navigate("/", { replace: true })
  }

  const onSubmitFailure = msg => {
    setShowSubmitError(true)
    setErrorMsg(msg)
  }

  const onSubmitLoginForm = async event => {
    event.preventDefault()
    const userDetails = { username, password }
    const loginApiUrl = 'https://apis.ccbp.in/login'
    const options = {
      method: "POST",
      body: JSON.stringify(userDetails),
    }
    const response = await fetch(loginApiUrl, options)
    const data = await response.json()
    if (response.ok) {
      onSubmitSuccess(data.jwt_token)
    } else {
      onSubmitFailure(data.error_msg)
    }
  }

  const jwtToken = Cookies.get("jwt_token")
  if (jwtToken !== undefined) {
    return <Navigate to="/" replace />
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form onSubmit={onSubmitLoginForm} className="bg-white shadow-lg rounded-xl p-8 w-full max-w-sm">

        {/* Logo */}
        <div className="flex justify-center mb-6">
          <img src={websiteLogoInForm} alt="website logo" className="h-10" />
        </div>

        {/* UserName */}
        <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">
          USERNAME
        </label>
        <input type="text" id="username" className="w-full px-4 py-2 border rounded-md mb-4 focus:ring-2 focus:ring-blue-400 outline-none" value={username} onChange={e => setUsername(e.target.value)} placeholder="Enter Username" />

        {/* Password */}
        <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
          PASSWORD
        </label>
        <input type="password" id="password" className="w-full px-4 py-2 border rounded-md mb-4 focus:ring-2 focus:ring-blue-400 outline-none" value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter Password" />

        {/* Submit */}
        <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-md font-medium hover:bg-blue-500 transition">Login</button>

        {/* Error Message */}
        {showSubmitError && (
          <p className="text-red-500 text-sm mt-3">*{errorMsg}</p>
        )}

        {/* Register Link */}
        <p className="text-sm text-gray-600 mt-4 text-center">
          Don't have an account?{" "}
          <Link to="/register" className="text-blue-600 font-medium hover:underline">
            Register
          </Link>
        </p>
      </form>
    </div>
  )
}

export default LoginForm
