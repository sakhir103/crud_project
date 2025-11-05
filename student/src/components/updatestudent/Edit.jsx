import React, { useEffect, useState } from 'react'
import "../addstudent/put.css"
import { Link, useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'
import toast from 'react-hot-toast'

const Edit = () => {

    const students ={
        fname:"",
        lname:"",
        email:""
    }

    const {id} = useParams()
    const navigate = useNavigate()
    const [student, setStudent] = useState(students)

    const inputChangeHandler = (e) => {
        const {name, value} = e.target
        setStudent({...student, [name]:value})
    }

    useEffect(()=>{
        axios.get(`http://localhost:8000/api/getone/${id}`)
        .then((response)=>{
            setStudent(response.data); 
        }).catch((error)=>{
            console.log(error)
        })
    },[id])

    const submitForm = async(e)=>{
        e.preventDefault();
        await axios.put(`http://localhost:8000/api/update/${id}`, student)
        .then((response) => {
            toast.success(response.data.msg, {position:'top-right'})
            navigate("/")
        }).catch(error => console.log(error))
    }

  return (
    <div className='addStudent'>
        <Link to={"/"}>Back</Link>
        <h3>Update Student</h3>
        <form className='addStudentForm' onSubmit={submitForm}>
            <div className="inputGroup">
                <label htmlFor="fname">First Name</label>
                <input type="text" value={student.fname} onChange={inputChangeHandler} id='fname' name='fname' autoComplete='off' placeholder='First Name' />
            </div>
            <div className="inputGroup">
                <label htmlFor="lname">Last Name</label>
                <input type="text" value={student.lname} onChange={inputChangeHandler} id='lname' name='lname' autoComplete='off' placeholder='Last Name' />
            </div>
            <div className="inputGroup">
                <label htmlFor="email">Email</label>
                <input type="email" value={student.email} onChange={inputChangeHandler} id='email' name='email' autoComplete='off' placeholder='Email' />
            </div>
            <div className="inputGroup">
                <button type='submit'>Update Student</button>
            </div>
        </form>
    </div>
  )
}

export default Edit