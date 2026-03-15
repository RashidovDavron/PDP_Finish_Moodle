// components/EmployeeChart.js
import React from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const EmployeeChart = () => {
  const months = [
    'Oct 2021',
    'Nov 2021',
    'Dec 2021',
    'Jan 2022',
    'Feb 2022',
    'Mar 2022',
  ];

  const data1 = [4, 6, 8, 10, 9, 12]; // '#7762e3'
  const data2 = [2, 4, 6, 8, 7, 10]; // '#f58569'

  const data = {
    labels: months,
    datasets: [
      {
        label: 'Inactive',
        data: data1,
        backgroundColor: '#7762e3',
        borderRadius: 5,
      },
      {
        label: 'Active',
        data: data2,
        backgroundColor: '#f58569',
        borderRadius: 5,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          font: {
            size: 14,
          },
        },
      },
      title: {
        display: true,
        text: 'Employee Status Over Months',
        font: {
          size: 18,
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 2,
        },
      },
    },
  };

  return (
    <div className="col-12  rounded border">
      <Bar data={data} options={options} />
    </div>
  );
};

export default EmployeeChart;
