import React from 'react'
import {Link, Route, Routes} from 'react-router-dom'
import './style.css'
import Home from './Home';
import Display from './Display';
import APIdemo from './APIdemo';
import EmployeeRegistration from './EmployeeRegistration';

export default function MainNavBar() {
  return (
    <div>
        <nav>
        <Link to="/">Home</Link>&nbsp;&nbsp;
        <Link to="/registration">Add Employee</Link>&nbsp;&nbsp;
        <Link to="/display">Display Employees</Link>&nbsp;&nbsp;
        <Link to="/api">API</Link>&nbsp;&nbsp;
        </nav>
        <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/registration' element={<EmployeeRegistration/>}/>
            <Route path='/display' element={<Display/>}/>
            <Route path='/api' element={<APIdemo/>}/>
            <Route path='*' element={<h1>page not found</h1>}/>
        </Routes>
    </div>
  )
}
