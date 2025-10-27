import Header from './Header'

const notFoundImage =
  'https://assets.ccbp.in/frontend/react-js/jobby-app-not-found-img.png'

const NotFound = () => {
  return (
    <>
    <Header/>
    <div className='flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white px-4'>
      <div className='mb-6'>
        <img src={notFoundImage} alt="not found" className='w-72 sm:w-96' />
      </div>
      <h1 className='text-3xl font-bold mb-2'>Page Not Found</h1>
      <p className='text-gray-400 text-center max-w-md'>We're sorry, the page you requested could not be found</p>
    </div>
    </>
  )
}

export default NotFound
