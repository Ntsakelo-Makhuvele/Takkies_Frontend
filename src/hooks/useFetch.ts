import axios from "axios";
import { useState } from "react";

const url = 'http://localhost:3008'

const useFetch = () => {
    const [data,setData] = useState<any>();
    const [error,setError] = useState<any>();
    const [loading,setLoading] = useState(false);

const getData = (token:any,endpoint:any,body:any) => {
    setLoading(true);
    axios({
        method:'GET',
       headers:{
        "Content-Type":'application/json',
        Authorization:token ? token : '',
       },
       baseURL:`${url}/${endpoint}`,
      data:body? body:{}
    }).then(response => {
            setLoading(false)
            setData(response.data)     
    }).catch(error => {
        setLoading(false)
        setError(error)
    })
} 
return {data,error,loading,getData,setData,setError}   
}

export default useFetch;