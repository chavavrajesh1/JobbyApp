import { useEffect, useState } from "react"
import Cookies from "js-cookie"
import Header from "./Header"
import {BsSearch} from "react-icons/bs"
import {TailSpin} from "react-loader-spinner"
import JobCard from "./JobCard"

const apiStatusConstants = {
  initial:"INITIAL",
  inProgress:"IN_PROGRESS",
  success:"SUCCESS",
  failure:"FAILURE",
}

const AllJobs = () => {
  const [checkboxInputs, setCheckboxInputs] = useState([])
  const [radioInput,setRadioInput] = useState("")
  const [searchInput,setSearchInput] = useState("")
  const [jobsList,setJobsList] = useState([])
  const [profileData,setProfileData] = useState(null)
  const [apiStatus,setApiStatus] = useState(apiStatusConstants.initial)

  const getProfile = async() => {
    setApiStatus(apiStatusConstants.inProgress)
    const jwtToken = Cookies.get('jwt_token')

    const profileUrl = 'https:apis.ccbp.in/profile'
    const options = {
      method: "GET",
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    const response = await fetch(profileUrl,options)
      if(response.ok){
        const fetchedData = await response.json()
        const updatedData = {
          name: fetchedData.profile_details.name,
          profileImageUrl: fetchedData.profile_details.profile_image_url,
          shortBio: fetchedData.profile_details.short_bio,
        }
        setProfileData(updatedData)
      }else{
        setProfileData(null)
      }
  }

  const getJobs = async() => {
    setApiStatus(apiStatusConstants.inProgress)
    const jwtToken = Cookies.get("jwt_token")
    const employmentTypes = checkboxInputs.join(",")

    const jobsApiUrl = `https://apis.ccbp.in/jobs?employment_type=${employmentTypes}&minimum_package=${radioInput}&search=${searchInput}`
    const options = {
      method: "GET",
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    const response = await fetch(jobsApiUrl, options)
    if(response.ok){
      const fetchedData = await response.json()
      const updatedJobs = fetchedData.jobs.map(job => ({
        id: job.id,
        title: job.title,
        companyLogoUrl: job.company_logo_url,
        rating: job.rating,
        location: job.location,
        employmentType: job.employment_type,
        packagePerAnnum: job.package_per_annum,
        jobDescription: job.job_description,
      }))
      setJobsList(updatedJobs)
      setApiStatus(apiStatusConstants.success)
    }else{
      setApiStatus(apiStatusConstants.failure)
    }
  }

  useEffect(()=>{
    getProfile()
  },[])

  useEffect(()=>{
    getJobs()
  },[checkboxInputs,radioInput])

  const onSearchChange = e => setSearchInput(e.target.value)
  const onSearchClick = () => getJobs()

  const onCheckboxChange = e =>{
    const {value,checked} = e.target
    if(checked){
      setCheckboxInputs(prev => [...prev, value])
    }else{
      setCheckboxInputs(prev => prev.filter(item => item !== value))
    }
  }

  const onRadioChange = e => {
    setRadioInput(e.target.value)
  }


  const renderJobs = () => {
    if(apiStatus === apiStatusConstants.inProgress){
      return(
        <div className="flex justify-center items-center h-64" data-testid="loader">
          <TailSpin color="#3b82f6" height={50} width={50}/>
        </div>
      )
    }

    if(apiStatus === apiStatusConstants.failure){
      return(
        <div className="flex flex-col items-center text-center space-y-3 py-8">
          <img src="https://assets.ccbp.in/frontend/react-js/failure-img.png" alt="failure view" className="w-64" />
          <h1 className="text-xl font-semibold">Oops! Something Went Wrong</h1>
          <p className="text-gray-600">We cannot seem to find the page you are looking for.</p>
          <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">Retry</button>
        </div>
      )
    }

    if(jobsList.length === 0){
      return(
        <div className="flex flex-col items-center text-center space-y-3 py-8">
          <img src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png" alt="no jobs" className="w-64" />
          <h1 className="text-xl font-semibold">No Jobs Found</h1>
          <p>We could not find any jobs. Try other filters.</p>
        </div>
      )
    }

    return(
      <ul className="space-y-4">
        {jobsList.map(job => (
          <JobCard key={job.id} jobDetails={job}/>
        ))}
      </ul>
    )
  }

  return (
    <>
      <Header />
      <div className='flex bg-gray-100 min-h-screen'>
        {/* Filters Section */}
        <aside className='w-1/4 bg-white shadow p-4'>
          {profileData && (
            <div className='flex flex-col items-center text-center mb-6'>
              <img src={profileData.profileImageUrl} alt="profile" className='rounded-full w-24 h-24 mb-3' />
              <h1 className='text-lg font-bold'>{profileData.name}</h1>
              <p className='text-gray-600'>{profileData.shortBio}</p>
            </div>
          )}
          <hr className='my-4' />
          <div>
            <h1 className='font-semibold mb-2'>Type of Employment</h1>
            <div className='flex flex-col space-y-2 text-sm'>
              <label className="flex items-center space-x-2">
                <input type="checkbox" value="FULLTIME" onChange={onCheckboxChange} />
                <span>Full Time</span>
              </label>
              <label className="flex items-center space-x-2">
                <input type="checkbox" value="PARTTIME" onChange={onCheckboxChange} />
                <span>Part Time</span>
              </label>
              <label className="flex items-center space-x-2">
                <input type="checkbox" value="FREELANCE" onChange={onCheckboxChange} />
                <span>FreeLance</span>
              </label>
              <label className="flex items-center space-x-2">
                <input type="checkbox" value="INTERNSHIP" onChange={onCheckboxChange} />
                <span>Internship</span>
              </label>
            </div>
          </div>
          <hr className='my-4' />
          <div>
            <h1 className='font-semibold mb-2'>Salary Range</h1>
            <div className='flex flex-col space-y-2 text-sm'>
              <label className="flex items-center space-x-2">
                <input type="radio" name='salary' value="1000000" onChange={onRadioChange} />
                <span>10 LPA and above</span>
              </label>
              <label className="flex items-center space-x-2">
                <input type="radio" name='salary' value="2000000" onChange={onRadioChange} />
                <span>20 LPA and above</span>
              </label>
              <label className="flex items-center space-x-2">
                <input type="radio" name='salary' value="3000000" onChange={onRadioChange} />
                <span>30 LPA and above</span>
              </label>
            </div>
          </div>
        </aside>

        {/* Jobs Section */}
        <main className='flex-1 p-6'>
          <div className='flex items-center mb-6'>
            <input type="search" value={searchInput} placeholder='Enter Search Item' onChange={onSearchChange}
              className='flex-1 border rounded-l px-3 py-2 focus:outline-none focus:ring focus:border-blue-400' />
            <button type='button' className='bg-blue-500 text-white px-4 py-2 rounded-r hover:bg-blue-600'
              data-testid="searchButton" onClick={onSearchClick}>
              <BsSearch />
            </button>
          </div>
          {renderJobs()}
        </main>
      </div>
    </>
  )
}

export default AllJobs
