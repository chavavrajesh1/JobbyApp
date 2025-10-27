import { useState } from "react"
import { useNavigate,Link } from "react-router-dom"
import Cookies from "js-cookie"

const websiteLogoInForm =
    "https://assets.ccbp.in/frontend/react-js/logo-img.png"

const RegistrationForm = () => {
    const [username,setUsername] = useState("")
    const [password, setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const [showSubmitError, setShowSubmitError] = useState(false)
    const [errorMsg, setErrorMsg] = useState("")

    const navigate = useNavigate()

    const onSubmitSuccess = jwtToken => {
        Cookies.set("jwt_token",jwtToken,{ expires:30, path:"/" })
        navigate("/", {replace:true})
    }

    const onSubmitFailure = msg => {
        setShowSubmitError(true)
        setErrorMsg(msg)
    }

    const onSubmitRegisterForm = async event => {
        event.preventDefault()

        if (password !== confirmPassword) {
            setShowSubmitError(true)
            setErrorMsg("Passwords do not match")
            return
        }

        const userDetails = { username,password }
        const registerApiUrl = "https://apis.ccbp.in/register"
        const options = {
            method : "POST",
            body: JSON.stringify(userDetails),
        }
        try {
            const response = await fetch(registerApiUrl, options)
            const data = await response.json()
            if(response.ok){
                onSubmitSuccess(data.jwt_token)
            }else{
                onSubmitFailure(data.error_msg)
            }
        } catch(err){
            onSubmitFailure("Something went wrong. Please try again.")
        }
    }

    return (
        <div className='flex items-center justify-center min-h-screen bg-gray-100'>
            <form
                onSubmit={onSubmitRegisterForm}
                className='bg-white shadow-lg rounded-xl p-8 w-full max-w-sm'
            >
                {/* Logo */}
                <div className='flex justify-center mb-6'>
                    <img src={websiteLogoInForm} alt="website logo" className="h-10" />
                </div>

                {/* Username */}
                <label
                    htmlFor="username"
                    className="block text-sm font-medium text-gray-700 mb-1"
                >
                    USERNAME
                </label>
                <input
                    type="text"
                    id="username"
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                    className="w-full px-4 py-2 border rounded-md mb-4 focus:ring-2 focus:ring-blue-400 outline-none"
                    placeholder="Enter Username" required
                />

                {/* Password */}
                <label
                    htmlFor="password"
                    className="block text-sm font-medium text-gray-700 mb-1">
                    PASSWORD
                </label>
                <input
                    type="password"
                    id="password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    className="w-full px-4 py-2 border rounded-md mb-4 focus:ring-2 focus:ring-blue-400 outline-none"
                    placeholder="Enter Password" required
                />

                {/* Confirm Password */}
                <label
                    htmlFor="confirmPassword"
                    className="block text-sm font-medium text-gray-700 mb-1">
                    CONFIRM PASSWORD
                </label>
                <input
                    type="password"
                    id="confirmPassword"
                    value={confirmPassword}
                    onChange={e => setConfirmPassword(e.target.value)}
                    className="w-full px-4 py-2 border rounded-md mb-4 focus:ring-2 focus:ring-blue-400 outline-none"
                    placeholder="Enter Confirm Password" required
                />

                {/* Submit */}
                <button
                    type="submit"
                    className="w-full bg-green-600 text-white py-2 rounded-md font-medium hover:bg-green-500 transition">
                    Register
                </button>

                {/* Error Message */}
                {showSubmitError && (
                    <p className="text-red-500 text-sm mt-3">{errorMsg}</p>
                )}

                {/* Login Link */}
                <p className="text-sm text-gray-600 mt-4 text-center">
                    Already have an account?{" "}
                    <Link to="/login" className="text-blue-600 font-medium hover:underline">
                        Login
                    </Link>
                </p>
            </form>
        </div>
    )
}

export default RegistrationForm
