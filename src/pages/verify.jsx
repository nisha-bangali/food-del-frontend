import React, { useContext, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom';
import { StoreContext } from '../context/StoreContext';
import axios from 'axios';

const verify = () => {

    const [searchParams, setSearchParams]  = useSearchParams();
    const success = searchParams.get("success");
    const orderId = searchParams.get("orderId");
     const {url} = useContext(StoreContext)
     const navigate = useNavigate()

     const verifyPayment = async ()=>{
        const response = await axios.post(url + "/api/order/verify", {success, orderId})
        if(response.data.success){
            navigate("/myorders")
        }
        else{
            navigate("/")
        }
     }

     useEffect(()=>{
        verifyPayment()
     },[])

  return (
 <div className='grid min-h-[60vh]'>
  <div className='w-24 h-24 rounded-full place-self-center border-4 border-gray-400 border-t-amber-600 animate-spin'>
  </div>
</div>
  )
}

export default verify
