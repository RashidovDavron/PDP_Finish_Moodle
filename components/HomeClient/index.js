import EmployeeChart from '@/components/Layout/EmployeeChart';
import TopCards from '@/components/TopCards';
import React from 'react';
import Notifications from '@/components/Notifications';
import Layout from '@/components/Layout';

export default function Dashboard() {
  const teams = [
    { key: 'a', name: 'Marketing', strength: 10, color: '#7762e3' },
    { key: 'b', name: 'HR', strength: 5, color: '#58e5f5' },
    { key: 'c', name: 'Developers', strength: 3, color: '#fabe7a' },
    { key: 'd', name: 'Design', strength: 10, color: '#f58569' },
  ];

  const employees = [
    { title: 'Inactive', size: 254, color: '#7762e3' },
    { title: 'Active', size: 300, color: '#f58569' },
    { title: 'Total', size: 3254, color: '#fabe7a' },
  ];

  const maxStrength = Math.max(...teams.map((team) => team.strength));

  return (
    <div className="container">
      <div className="row">
        <div className="col-12 col-md-9">
          <div className="row">
            {/* Teams Strength */}
            <div className="col-12 col-md-6 rounded border p-3">
              <h2 className="text-center mb-4">Teams Strength</h2>
              {teams.map((team, index) => {
                const widthPercent = (team.strength / maxStrength) * 100;
                return (
                  <div className="col-12 mb-3" key={index}>
                    <div className="d-flex justify-content-between mb-1">
                      <span>{team.name}</span>
                      <span>{team.strength}</span>
                    </div>
                    <div
                      className="progress"
                      style={{ height: '25px', borderRadius: '12px' }}
                    >
                      <div
                        className="progress-bar"
                        role="progressbar"
                        style={{
                          width: `${widthPercent}%`,
                          backgroundColor: team.color,
                          lineHeight: '25px',
                          fontWeight: 'bold',
                          color: '#fff',
                        }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Employees */}
            <div className="col-12 col-md-6 rounded border p-3">
              <h2 className="text-center mb-4">Employees</h2>
              <div className="d-flex align-items-center gap-3">
                <ul>
                  {employees.map((item, index) => (
                    <li key={index}>
                      <p>{item.title}</p>
                      <h5 className="fw-bold">{item.size}</h5>
                    </li>
                  ))}
                </ul>

                {/* Rasm */}
                <img
                  src="https://www.pinclipart.com/picdir/big/348-3489549_programs-icon-clipart.png"
                  alt="Employees"
                  style={{
                    width: '100%',
                    height: '200px',
                    objectFit: 'contain',
                    borderRadius: '8px',
                  }}
                />
              </div>
            </div>

            <EmployeeChart />
          </div>
        </div>

        <div className="col-12 col-md-3">
          <TopCards />

          <Notifications />
        </div>
      </div>
    </div>
  );
}
