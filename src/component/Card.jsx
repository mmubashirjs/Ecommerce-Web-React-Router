import React from 'react'
import SingleProduct from '../pages/SingleProduct'

const Card = ({src , title , price , description , id}) => {
  

  
  return (
    <div className="card bg-base-100 w-70 shadow-sm">
  <figure>
    <img
      src={src}
      alt="product image" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">Card Title: {title}</h2>
    <p>Card Price: {price}</p>
    <p>Description : {description}</p>
    <div className="card-actions justify-end">
      <button  className="btn btn-primary">Buy Now</button>
      
    </div>
  </div>
</div>
  )
}

export default Card
