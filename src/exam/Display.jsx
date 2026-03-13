import React, { useEffect, useState } from 'react'

export default function Display() {
  const [employee, setEmployee] = useState(null)

  useEffect(() => {
    const raw = localStorage.getItem('employeeData')
    if (raw) {
      try {
        setEmployee(JSON.parse(raw))
      } catch (err) {
        console.error('Failed to parse employeeData from localStorage', err)
        setEmployee(null)
      }
    }
  }, [])

  return (
    <div>
      <h1 style={{ color: 'blue', textAlign: 'center' }}>Registered Employees:</h1>
      {!employee ? (
        <p>No registration data found. Please complete the registration form first.</p>
      ) : (
        <div>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Username</th>
              <th>Gender</th>
            </tr>
            <tr>
              <td>{employee.name}</td>
              <td>{employee.email}</td>
              <td>{employee.username}</td>
              <td>{employee.gender}</td>
            </tr>
            </table>
        </div>
      )}
    </div>
  )
}
