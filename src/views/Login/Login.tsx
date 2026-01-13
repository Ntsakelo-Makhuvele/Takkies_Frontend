import logo from '../../assets/logo_new.png'
import * as Yup from 'yup';
import {useFormik} from 'formik'
import usePost from '../../hooks/usePost';
import { Link, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';

const Login = () => {
    const {res,postError,state,postData} = usePost();
    const [loginData,setLoginData] = useState<any>(); 
    const navigate = useNavigate()
    const formik = useFormik({
        initialValues:{
            email:'',
            password:''
        },
        validationSchema: Yup.object({
            email: Yup.string().email().required(),
            password: Yup.string().required()
        }),
        onSubmit: (data) => {
            if(data){
               postData('','api/v1/login',data,'POST');
            }
        }
    })

    useEffect(() => {
        if(res){
                if(res && res.accessToken){
                    sessionStorage.setItem('session_token',JSON.stringify(res.accessToken));
                    navigate('/');
                }   
        }

    },[res]);
   
    return (
        <div className="max-w-[700px] w-[90%] m-auto">
            <div className="text-left">
            <img src={logo} className='w-[200px] h-auto block m-auto'/> 
            {!state && postError && postError.status === 400 && <div className='mb-5 p-3 rounded-md bg-red-100'>
                <p>Invalid email or password</p>
            </div>}
            {!state && postError && postError.status === 404 && <div className='mb-5 p-3 rounded-md bg-red-100'>
                <p>User does not exist</p>
            </div>}
            <form action="" onSubmit={formik.handleSubmit}>
      <label htmlFor="price" className="block text-sm/6 font-medium text-gray-900">
        Email
      </label>
      <div className="mt-2 mb-5">
        <div className="flex items-center rounded-md bg-white pl-3 outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-indigo-600">
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Email"
            className="block min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-none sm:text-sm/6"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.email}
          />
        </div>
        {formik.touched.email && formik.errors && formik.errors.email && <p className='text-right text-red-500 pt-2'>Field is required</p>}
      </div>
         <label htmlFor="price" className="block text-sm/6 font-medium text-gray-900">
        Password
      </label>
      <div className="mt-2">
        <div className="flex items-center rounded-md bg-white pl-3 outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-indigo-600">
          <input
            id="password"
            name="password"
            type="password"
            placeholder="Password"
            className="block min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-none sm:text-sm/6"
               onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.password}
          />
        </div>
                {formik.touched.password && formik.errors && formik.errors.password && <p className='text-right text-red-500 pt-2'>Field is required</p>}
        <div>
            <button type='submit' className="mt-10 p-2 bg-gray-900 w-[100%] block m-auto text-white rounded-md cursor-pointer">Login</button>
            <p className='pt-2 text-center'>Don't have an account yet? <Link  to="/signup" className='underline'>Sign up</Link></p>
        </div>
      </div>
            
            </form>  
    </div>
        </div>
    )
}

export default Login;