import axios from "axios";
import { useState } from "react";

const url = 'http://localhost:3008'

const usePost = () => {
    const [res,setRes] = useState<any>();
    const [postError,setPostError] = useState<any>();
    const [state,setState] = useState(false);

const postData = (token:any,endpoint:any,body:any,method:string) => {
    setState(true);
    setRes(null);
    setPostError(null);
    axios({
       method:method,
       headers:{
        "Content-Type":'application/json',
        Authorization:token ? "Bearer "+ token : ''
       },
       baseURL:`${url}/${endpoint}`,
       data:body? body:{}
    }).then(response => {
            setState(false)
            setRes(response.data)     
    }).catch(error => {
        setState(false)
        setPostError(error)
    })
} 
return {res,postError,state,postData}   
}

export default usePost;