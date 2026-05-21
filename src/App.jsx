import React from 'react'

const App = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col justify-center items-center text-center p-10">

  <h1 className="text-5xl font-bold text-gray-800 mb-6">
    Our Application
  </h1>

  <p className="max-w-3xl text-lg text-gray-700 leading-8">
    This ecommerce web application is built using React, React Router, 
    Tailwind CSS, and DaisyUI. The project demonstrates modern frontend 
    development concepts including reusable components, API fetching, 
    dynamic routing, loading states, error handling, and responsive design.
  </p>

  <div className="mt-10 flex gap-5 flex-wrap justify-center">

    <div className="bg-white shadow-lg rounded-xl p-6 w-64">
      <h2 className="text-2xl font-bold mb-3">
        React
      </h2>
      <p>
        Component-based frontend library.
      </p>
    </div>

    <div className="bg-white shadow-lg rounded-xl p-6 w-64">
      <h2 className="text-2xl font-bold mb-3">
        Tailwind CSS
      </h2>
      <p>
        Utility-first modern CSS framework.
      </p>
    </div>

    <div className="bg-white shadow-lg rounded-xl p-6 w-64">
      <h2 className="text-2xl font-bold mb-3">
        React Router
      </h2>
      <p>
        Dynamic page navigation and routing.
      </p>
    </div>

  </div>

</div>
  )
}

export default App
