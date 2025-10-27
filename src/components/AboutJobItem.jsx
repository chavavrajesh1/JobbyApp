import { useParams } from 'react-router-dom'
import Header from './Header'
import { useEffect, useState } from 'react'
import { AiFillStar } from 'react-icons/ai'
import SimilarJobs from './SimilarJobs'
import { TailSpin } from 'react-loader-spinner'
import {MdLocationOn} from 'react-icons/md'
import {BiLinkExternal} from 'react-icons/bi'
import Cookies from 'js-cookie'

const apiStatusConstants = {
  initial: "INITIAL",
  success: "SUCCESS",
  failure: "FAILURE",
  inProgress: "IN_PROGRESS",
}

const AboutJobItem = () => {
  const { id } = useParams()
  const [jobDataDetails, setJobDataDetails] = useState(null)
  const [similarJobData, setSimilarJobsData] = useState([])
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)

  useEffect(() => {
    getJobData()
  }, [id])

  const getJobData = async () => {
    setApiStatus(apiStatusConstants.inProgress)
    const jwtToken = Cookies.get('jwt_token')
    const jobDetailsApiUrl = `https://apis.ccbp.in/jobs/${id}`
    const options = {
      method: "GET",
      headers: { Authorization: `Bearer ${jwtToken}` },
    }

    const response = await fetch(jobDetailsApiUrl, options)
    if (response.ok) {
      const data = await response.json()
      const updatedJobDetailsData = {
        companyLogoUrl: data.job_details.company_logo_url,
        companyWebsiteUrl: data.job_details.company_website_url,
        employmentType: data.job_details.employment_type,
        id: data.job_details.id,
        jobDescription: data.job_details.job_description,
        lifeAtCompany: {
          description: data.job_details.life_at_company.description,
          imageUrl: data.job_details.life_at_company.image_url,
        },
        location: data.job_details.location,
        packagePerAnnum: data.job_details.package_per_annum,
        rating: data.job_details.rating,
        skills: data.job_details.skills.map(eachSkill => ({
          imageUrl: eachSkill.image_url,
          name: eachSkill.name,
        })),
        title: data.job_details.title,
      }

      const updatedSimilarJobs = data.similar_jobs.map(eachItem => ({
        companyLogoUrl: eachItem.company_logo_url,
        id: eachItem.id,
        jobDescription: eachItem.job_description,
        location: eachItem.location,
        rating: eachItem.rating,
        title: eachItem.title,
      }))

      setJobDataDetails(updatedJobDetailsData)
      setSimilarJobsData(updatedSimilarJobs)
      setApiStatus(apiStatusConstants.success)
    } else {
      setApiStatus(apiStatusConstants.failure)
    }
  }

  const renderJobDetailsSuccessView = () => {
    if (!jobDataDetails) return null

    const {
      companyLogoUrl,
      companyWebsiteUrl,
      employmentType,
      jobDescription,
      lifeAtCompany,
      location,
      packagePerAnnum,
      rating,
      skills,
      title,
    } = jobDataDetails

    return (
      <>
        <div className='bg-gray-800 text-white rounded-xl p-6 mb-8'>
          {/* Header Section */}
          <div className='flex justify-between items-start mb-4'>
            <div className='flex gap-4'>
              <img src={companyLogoUrl} alt="Job details company logo" />
              <div>
                <h1 className='text-xl font-bold'>{title}</h1>
                <div className='flex items-center gap-1 text-yellow-400'>
                  <AiFillStar className='w-5 h-5' />
                  <p>{rating}</p>
                </div>
              </div>
            </div>
            <div className='text-right'>
              <p className='text-gray-300'>{packagePerAnnum}</p>
            </div>
          </div>

          {/* Location + Type */}
          <div className='flex justify-between items-center mb-4'>
            <div className='flex gap-6 text-gray-300'>
              <div className='flex items-center gap-1'>
                <MdLocationOn className='w-5 h-5' />
                <p>{location}</p>
              </div>
              <p>{employmentType}</p>
            </div>
          </div>

          <hr className='border-gray-600 mb-4' />

          {/* Description */}
          <div className='flex justify-between items-center mb-2'>
            <h1 className='text-lg font-semibold'>Description</h1>
            <a
              href={companyWebsiteUrl}
              target="_blank"
              rel='noreferrer'
              className='text-blue-400 hover:underline flex items-center gap-1'>
              Visit <BiLinkExternal />
            </a>
          </div>
          <p className='text-gray-300 mb-6'>{jobDescription}</p>

          {/* Skills */}
          <h1 className='text-lg font-semibold mb-3'>Skills</h1>
          <ul className='grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6'>
            {
              skills.map(each => (
                <li key={each.name} className='flex items-center gap-2'>
                  <img src={each.imageUrl} alt={each.name} className='w-10 h-10' />
                  <p>{each.name}</p>
                </li>
              ))
            }
          </ul>

          {/* Life at Company */}
          <div className='flex flex-col sm:flex-row gap-6 items-start'>
            <div>
              <h1 className='text-lg font-semibold mb-2'>Life At Company</h1>
              <p className='text-gray-300'>{lifeAtCompany.description}</p>
            </div>
            <img src={lifeAtCompany.imageUrl} alt="life at Company" className='rounded-lg w-full sm:w-1/2' />
          </div>
        </div>

        {/* Similar Jobs */}
        <h1 className='text-2xl font-bold mb-4'>Similar Jobs</h1>
        <ul className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
          {similarJobData.map(eachItem => (
            <SimilarJobs key={eachItem.id} similarJobData={eachItem} employmentType={employmentType} />
          ))}
        </ul>
      </>
    )
  }

  const renderJobFailureView = () => {
    return(
      <div className='flex flex-col items-center justify-center text-center py-10'>
        <img 
          src="https://assets.ccbp.in/frontend/react-js/failure-img.png" alt="failure view"
          className='w-64 mb-64' />
        <h1 className='text-xl font-bold mb-2'>!Oops Something Went Wrong</h1>
        <p className='text-gray-500 mb-4'>We Can't seem to find the page you are looking for.</p>
        <button className='bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700'>Retry</button>
      </div>
    )}

    const renderJobLoadingView = () => (
      <div className='flex justify-center items-center h-64' data-testid="loader">
        <TailSpin color='#0b69ff' height={50} width={50}/>
      </div>
    )

  const renderJobDetails = () => {
    switch (apiStatus) {
      case apiStatusConstants.success:
        return renderJobDetailsSuccessView()
      case apiStatusConstants.failure:
        return renderJobFailureView()
      case apiStatusConstants.inProgress:
        return renderJobLoadingView()
      default:
        return null
    }
  }

  return (
    <>
      <Header />
      <div className='max-w-5xl mx-auto px-4 py-8'>{renderJobDetails()}</div>
    </>
  )
}

export default AboutJobItem
