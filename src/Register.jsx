import { Button, Col, Input, message, Row, Space } from 'antd'
import axios from 'axios'
import React, { useState } from 'react'


const initialState={email:"",password:""}
const Register = () => {

    const [state,setState]=useState(initialState)
    const [isProcessing,setIsProcessing]=useState(false)

    const handleChange=(e)=>setState(s=>({...s,[e.target.name]:e.target.value}))

    const handleRegister=()=>{
        let {email,password}=state
        const formData={firstName:"Ya",lastName:"Hussain",fullName:"Ya Hussain",email,password}
        console.log('formData', formData)
        setIsProcessing(true)
        axios.post("http://localhost:8000/auth/register",formData)
        .then(({status,data})=>{
            if(status === 201){
                message.success(data.message)
            }
        })
        .catch((error)=>{
            message.error(error.response.data.message)
            console.log('error', error)
        })
        .finally(()=>{
            setIsProcessing(false)
        })

    }
    const handleLogin=()=>{
        let {email,password}=state
        const formData={email,password}
        console.log('formData', formData)
        setIsProcessing(true)
        axios.post(`http://localhost:8000/auth/login`,formData)
        .then(({status,data})=>{
            if(status === 201){
                message.success(data.message)
                console.log('data.token', data.token)
                localStorage.setItem("jwt",data.token)
            }
        })
        .catch((error)=>{
            message.error(error.response.data.message)
            console.log('error', error)
        })
        .finally(()=>{
            setIsProcessing(false)
        })

    }

    const getUser=()=>{
        const token=localStorage.getItem("jwt")
        const config={headers :{Authorization: `Bearer ${token}`}}
        setIsProcessing(true)
        axios.get("http://localhost:8000/auth/user", config)
        .then(({status,data})=>{
            message.success(data.message)
            console.log('data', data)
           console.log('data.user', data.user)
        })
        .catch((error)=>{
            console.error('error', error)
             message.error(error.response.data.message)

        })
        .finally(()=>{
            setIsProcessing(false)
        })
    }

  return (
    <main style={{display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center",minHeight:"100vh"}}>
        <Row gutter={[16,16]}>
            <Col span={24}>
                <Input type='text' placeholder='Enter Your email' name='email' onChange={handleChange}/>
            </Col>
            <Col span={24}>
                <Input.Password  placeholder='Enter Your email' name='password' onChange={handleChange}/>
            </Col>

            <Col span={24}>
            <Space>

            <Button type='primary' onClick={handleRegister} loading={isProcessing}>Register</Button>
            <Button type='primary' onClick={handleLogin}>Login</Button>
            <Button type='primary' onClick={getUser}>getUser</Button>
            </Space>
            </Col>
        </Row>
    </main>
  )
}

export default Register