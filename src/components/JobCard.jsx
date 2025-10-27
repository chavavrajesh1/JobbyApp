import {Link} from "react-router-dom"
import { AiFillStar } from "react-icons/ai"
import { HiLocationMarker, HiMail } from "react-icons/hi"

const JobCard = ({ jobDetails }) => {
    const {
        title,
        companyLogoUrl,
        rating,
        employmentType,
        location,
        id,
        packagePerAnnum,
        jobDescription,
    } = jobDetails


  return (
    <Link to={`/jobs/${id}`} className="block bg-white shadow-md rounded-lg p-5 hover:shadow-lg transition">
        <li className='list-none'>
            {/* Company + Title + Rating */}
            <div className='flex items-center space-x-4 mb-4'>
                <img src={companyLogoUrl} 
                     alt="company logo"
                     className='w-14 h-14 object-contain' 
                />
                <div>
                    <h1 className='text-lg font-semibold text-gray-800'>{title}</h1>
                    <div className='flex items-center space-x-1 text-yellow-500'>
                        <AiFillStar className="text-xl"/>
                        <p className='text-gray-700 font-medium'>{rating}</p>
                    </div>
                </div>
            </div>

            {/* Location + Employment Type + Package */}
            <div className="flex justify-between items-center mb-4">
                <div className="flex space-x-6 text-gray-600 text-sm">
                    <div className="flex items-center space-x-1">
                        <HiLocationMarker className="text-lg"/>
                        <p>{location}</p>
                    </div>
                    <div className="flex items-center space-x-1">
                        <HiMail className="text-lg"/>
                        <p>{employmentType}</p>
                    </div>
                </div>
                <p className="text-gray-800 font-semibold">{packagePerAnnum}</p>
            </div>

            <hr className="my-3"/>

            {/* Job Description */}
            <h1 className="text-md font-semibold mb-2 text-gray-800">Description</h1>
            <p className="text-gray-600 text-sm leading-relaxed">{jobDescription}</p>
        </li>
    </Link>
  )
}

export default JobCard
