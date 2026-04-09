//Dashboard code

import React, { useEffect, useState } from 'react';
import { getEmployees } from '../services/api';

function Dashboard() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    getEmployees(token).then(res => setEmployees(res.data));
  }, []);

  return (
    <div>
      <h2>Employee Dashboard</h2>
      <ul>
        {employees.map(emp => (
          <li key={emp.Id}>{emp.Name} - {emp.Role}</li>
        ))}
      </ul>
    </div>
  );
}

export default Dashboard;
