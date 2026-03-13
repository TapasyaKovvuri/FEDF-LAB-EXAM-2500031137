import React, { useState } from 'react'

export default function EmployeeRegistration() {
    const [formData, setFormData] = useState({
       name:"",
       email:"",
       username:"",
       gender:"",
       pwd:"",
      });

      const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem('employeeData', JSON.stringify(formData));
    console.log('Registration saved:', formData);
     alert('Registration submitted successfully and saved!');
    setFormData({
      name: "",
      email: "",
      username: "",
      gender: "",
      pwd: "",
    });
  };

  return (
    <div>
       <h1 style={{ color: 'blue', textAlign: 'center' }}> Employee Registration:</h1>
        <form className='form' onSubmit={handleSubmit}>
            <label>Employee Name *</label>
            <input type="text" placeholder='Enter full name' name='name' 
            value={formData.name} onChange={handleChange} required/><br/><br/>
            <label>Email *</label>
            <input type="email" placeholder='Enter Email' name='email' 
            value={formData.email} onChange={handleChange} required/><br/><br/>
            <label>Gender *</label>
            <select
              name="gender" value={formData.gender} onChange={handleChange} required> 
              <option value="">Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select><br/><br/>
            <label>User Name *</label>
            <input type="text" placeholder='Enter User Name' name='username'
             value={formData.username} onChange={handleChange} required/><br/><br/>
            <label>Password *</label>
            <input type="password" placeholder='Enter Password' name='pwd' 
            value={formData.pwd} onChange={handleChange} required/><br/><br/>
            <br/>
            <button type="submit" className="btn">Register</button>
        </form>
    </div>
  )
}
