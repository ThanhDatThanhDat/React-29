import axios from 'axios';
import React, { useEffect, useState } from 'react'

export default function ItemStudents() {
const [studentList, setStudentList]=useState<any[]>([]);
    async function getData() {
        const res = await axios.get("http://localhost:8080/student");
        setStudentList(res.data);
    }
    useEffect(()=>{
        getData();
    }, []);
    async function deleteStudent(id: number){
        if(confirm("Xóa sinh viên này.")){
            await axios.delete(`http://localhost:8080/student/${id}`);
            getData();
        }
    }
  return (
    <>
        <h1>Quản lý sinh viên</h1>
        <table>
            <thead>
                <tr>
                    <th>Tên sinh viên</th>
                    <th>Email</th>
                    <th>Địa chỉ</th>
                    <th>SĐT</th>
                    <th>Lựa chọn</th>
                </tr>
            </thead>
            <tbody>
                {
                    studentList.map((student, index) =>{
                        return <tr key={index}>
                            <td>{student.student_name}</td>
                            <td>{student.email}</td>
                            <td>{student.address}</td>
                            <td>{student.phone}</td>
                            <td>
                                <button>sua</button>
                                <button onClick={()=>deleteStudent(student.id)}>Xóa</button>
                            </td>
                        </tr>
                    })
                }
            </tbody>
        </table>
    </>
  )
}