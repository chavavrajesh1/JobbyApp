import {Link,useNavigate} from "react-router-dom"
import {ImHome} from "react-icons/im"
import {FiLogOut} from "react-icons/fi"
import Cookies from "js-cookie"

const websiteLogo = 'https://assets.ccbp.in/frontend/react-js/logo-img.png'

const Header = () => {
  const navigate = useNavigate();

  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    navigate("/login",{replace:true})
  }

  return (
   <nav className='bg-white shadow-md px-6 py-4 flex justify-between items-center sticky top-0 z-50'>
    {/* Logo */}
    <Link to="/" className="flex items-center">
      <img src={websiteLogo} alt="website logo" className='h-10 w-auto' />
    </Link>

    {/*  Navigation Links */}
    <ul className='flex items-center space-x-6'>
      <li className='flex items-center space-x-2'>
        <Link to="/" className="flex items-center gap-1 text-gray-700 hover:text-blue-600">
          <ImHome className="text-xl"/>
          <span className='font-medium'>Home</span>
        </Link>
      </li>
      <li>
        <Link to="/jobs" className="text-gray-700 font-medium hover:text-blue-600">
          Jobs
        </Link>
      </li>
      <li className='flex items-center gap-2'>
        <FiLogOut className="text-xl text-gray-700 cursor-pointer sm:hidden" onClick={onClickLogout}/>
        <button type='button' onClick={onClickLogout} className='bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600 hidden sm:flex'>
          Logout
        </button>
      </li>
    </ul>
   </nav>
  )
}

export default Header
