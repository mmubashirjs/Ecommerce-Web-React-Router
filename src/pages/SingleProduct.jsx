
import { useParams } from 'react-router-dom'
import useFetch from '../hooks/useFetch'
import Card from '../component/Card'

const SingleProduct = () => {
  const { id } = useParams()
  const [data, loading, err ] = useFetch(`https://fakestoreapi.com/products/${id}`)
  


  return (
    <>
    <h1>Single Product {id}</h1>
    {loading &&  <div className='flex justify-center items-center min-h-screen'>
    <span className="loading loading-spinner loading-xl text-black"></span>
  </div>}
    {err && <h1>Error Occured</h1>}
    <div className='flex justify-center flex-wrap item-center p-5 '>
      {!loading && !err && data && <Card title={data.title} price={data.price} src={data.image} description={data.description} />}
    </div>
    </>
  )
}

export default SingleProduct
