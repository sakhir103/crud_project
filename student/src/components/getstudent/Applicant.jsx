import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import './applicant.css'
import axios from 'axios'
import toast from 'react-hot-toast'

const Applicant = () => {
    
    const [students, setStudents] = useState([])
    
    useEffect(() => {
        const fetchData = async() => {
            const response = await axios.get("http://localhost:8000/api/getall")
            setStudents(response.data)
        }
        
        fetchData()
        
    },[])

    const deleteStudent = async(userId) => {
        await axios.delete(`http://localhost:8000/api/delete/${userId}`)
        .then((response)=>{
            setStudents((prevStudent) => prevStudent.filter((student)=>
                    student._id !== userId
                ))
            toast.success(response.data.msg, {position:'top-right'})
        }).catch((error) => {
            console.log(error)
        })
    }
    
    return (
        <div className='applicantTable'>
        <Link to={'/add'} className='addButton'>Add Student</Link>
        <table border={1} cellPadding={10} cellSpacing={0}>
        <thead>
            <tr>
                <th>S.No.</th>
                <th>Student Name</th>
                <th>Student Email</th>
                <th>Actions</th>
            </tr>
        </thead>
        <tbody>
        {
            students.map((student, index)=>{
                return(
                    <tr key={student._id}>
                        <td>{index + 1}</td>
                        <td>{student.fname} {student.lname}</td>
                        <td>{student.email}</td>
                        <td className='actionButtons'>
                            <button onClick={()=> deleteStudent(student._id)}><i className="fa-solid fa-trash"></i></button>
                            <Link to={`/edit/`+student._id}><i className="fa-solid fa-pen-to-square"></i></Link>
                        </td>
                    </tr>
                )
            })
        }
        
        </tbody>
        </table>
        </div>
    )
}

export default Applicant