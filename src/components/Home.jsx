import { useNavigate } from "react-router-dom"
import Header from "./Header"
import { useEffect } from "react"

const Home = () => {

  const navigate = useNavigate()

  const onRedirectToJobs = () => {
    navigate("/jobs",{replace:true})
  }

  useEffect(()=>{
    // Disable scroll when Home mounts
    document.body.style.overflow = "hidden"

    //Re-enable scroll when leaving Home
    return () => {
      document.body.style.overflow = "auto"
    }
  },[])

  return (
    <>
    <Header/>
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-blue-50 to-blue-100">
      <div className="max-w-3xl text-center px-6">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 leading-tight mb-6">
          Find the Job That <br /> Fits Your Life
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          Millions of people are searching for jobs, salary information, and company reviews.
          Find the job that fits your abilities and potential.
        </p>
        <button type="button" onClick={onRedirectToJobs}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg text-lg font-medium shadow hover:bg-blue-500 transition">
          Find Jobs
        </button>
      </div>
    </div>
    </>
  )
}

export default Home
