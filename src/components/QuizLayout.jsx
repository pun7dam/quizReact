import React from 'react'

const QuizLayout = ({ children }) => {
  return (
    <div className='min-h-screen flex justify-center items-center bg-gray-100 p-6'>
      <div className='w-full max-w-2xl bg-white shadow-lg rounded-xl p-8'>
        {children}
      </div>
    </div>
  )
}

export default QuizLayout