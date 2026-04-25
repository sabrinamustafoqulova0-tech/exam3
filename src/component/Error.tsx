import React from 'react'
import { Button } from '@/components/ui/button'

const Error = () => {
  return (
    <>
     <div className='flex flex-col gap-6 text-center my-[150px] justify-center items-center'>
      <h1 className='text-6xl text-[110px]'>404 Not Found</h1>
      <p>Your visited page not found. You may go home page.</p>
      <Button className=" bg-[#DB4444]  text-white p-[20px]">
          Back to home page
        </Button>
     </div>
    </>
  )
}

export default Error
