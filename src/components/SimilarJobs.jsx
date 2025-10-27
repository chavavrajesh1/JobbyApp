import { MdLocationOn } from "react-icons/md"
import { AiFillStar } from "react-icons/ai"

const SimilarJobs = ({similarJobData, employmentType}) => {
    const {
        companyLogoUrl,
        jobDescription,
        location,
        rating,
        title
    } = similarJobData

  return (
    <li className='bg-gray-800 text-white rounded-xl p-6 flex flex-col gap-4 shadow-md hover:shadow-ld transition'>
        {/* Logo + title + rating */}
        <div className='flex items-start gap-4'>
            <img 
                src={companyLogoUrl}
                alt="similar job company logo"
                className='w-14 h-14 rounded' 
            />
            <div>
                <h1 className='text-lg font-semibold'>{title}</h1>
                <div className='flex items-center gap-1 text-yellow-400'>
                    <AiFillStar className="w-5 h-5"/>
                    <p>{rating}</p>
                </div>
            </div>
        </div>

        {/* Description */}
        <div>
            <h1 className='text-md font-semibold mb-1'>Description</h1>
            <p className='text-gray-300 text-sm'>{jobDescription}</p>
        </div>

        {/* Location + employment type */}
        <div className='flex justify-between items-center text-gray-300 mt-auto'>
            <div className='flex items-center gap-1'>
                <MdLocationOn className="w-5 h-5"/>
                <p>{location}</p>
            </div>
            <p>{employmentType}</p>
        </div>
    </li>
  )
}

export default SimilarJobs
