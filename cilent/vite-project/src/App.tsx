import React from 'react'
import GetAllProduct from './components/PTIT_CNTT4_IT104_SESSION29_EXERCISE01+02/GetAllProduct'
import GetAllStudent from './components/PTIT_CNTT4_IT104_SESSION29_EXERCISE03+04/GetAllStudent'
import GetStudentById from './components/PTIT_CNTT4_IT104_SESSION29_EXERCISE05/GetStudentById'
import CreateStudent from './components/PTIT_CNTT4_IT104_SESSION29_EXERCISE06/CreateStudent'
import ItemStudents from './components/PTIT_CNTT4_IT104_SESSION29_EXERCISE07+08/ItemStudents'

export default function App() {
  return (
    <div>
      <GetAllProduct></GetAllProduct>
      <GetAllStudent></GetAllStudent>
      <GetStudentById></GetStudentById>
      <CreateStudent></CreateStudent>
      <ItemStudents></ItemStudents>
    </div>
  )
}
