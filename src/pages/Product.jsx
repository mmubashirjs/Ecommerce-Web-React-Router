import React from 'react'
import { useNavigate } from 'react-router-dom'
import useFetch from '../hooks/useFetch'


const Product = () => {

 
  const navigate = useNavigate()

  const [data, loading, err] = useFetch('https://fakestoreapi.com/products')

  return (
    <div className='flex flex-wrap gap-5 justify-center mt-5 bg-gray-200 min-h-screen p-5'>

 {loading && (
  <div className="flex justify-center items-center h-screen">
    <span className="loading loading-spinner loading-xl text-black scale-200"></span>
  </div>
)}

  {err && <h1  className='text-black text-3xl'>Error Occured</h1>}

  {!loading && !err && data.map((item) => (
    <div key={item.id}>

      <div className="card w-96 bg-white text-black shadow-xl">

        <figure className="h-56 bg-gray-100 p-5">
          <img
            src={item.image}
            alt="product image"
            className='h-52 w-full object-contain'
          />
        </figure>

        <div className="card-body">

          <h2 className="card-title line-clamp-1">
            {item.title}
          </h2>

          <p className='text-lg font-bold'>
            Price: ${item.price}
          </p>

          <div className="card-actions justify-end">
            <button className="btn btn-primary" onClick={() => navigate(`/singleProduct/${item.id}`)}>
              Show more
            </button>
          </div>

        </div>

      </div>

    </div>
  ))}

</div>
  )
}

export default Product