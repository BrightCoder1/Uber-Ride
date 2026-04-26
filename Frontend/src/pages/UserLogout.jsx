import React from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const UserLogout = () => {
    const token = localStorage.getItem('token')
    const navigate = useNavigate()

    axios.post(`${import.meta.env.VITE_BASE_URL}/users/logout`,{
        headers:{
            Authorization: `Bearer ${token}`
        }
    }).then((res) => {
        if(res.status === 200){
            localStorage.removeItem('token')
            navigate("/login")
        }
    })

    return (
        <>
            <h1>Logout User</h1>
        </>
    )
}

export default UserLogout
