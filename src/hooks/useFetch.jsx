import axios from 'axios'
import React, { useEffect, useState } from 'react'

const useFetch = (url) => {
    const [data , setData] = useState([])
    const [loading , setLoading] = useState(true)
    const [err , setErr] = useState(false)

    useEffect(()=> {


        setLoading(true)
        setErr(false)

        axios(url)
        .then((res)=> {
            setData(res.data)
            setLoading(false)
        })
        .catch((err)=> {
            setErr(true)
            setLoading(false)
            setData([])
        })

    },[url])


  return [data , loading , err]
}

export default useFetch
