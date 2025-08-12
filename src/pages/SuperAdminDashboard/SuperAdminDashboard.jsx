// import React from 'react'

// const SuperAdminDashboard = () => {
//     return (
//         <div>
//             ksagdjhdkavhbjnklcvjhbnsb
//         </div>
//     )
// }

// export default SuperAdminDashboard

// src/pages/SuperAdminDashboard.jsx

// export default function SuperAdminDashboard() {
//     const summaryData = [
//         { title: 'Total Hospitals', value: 42 },
//         { title: 'Total Users', value: 1204 },
//         { title: 'Total Vets', value: 87 },
//         { title: 'Appointments Today', value: 138 },
//     ];

//     const hospitals = [
//         { name: 'Care Pet Clinic', owner: 'Dr. Ravi', createdAt: '2025-05-26' },
//         { name: 'Happy Tails Hospital', owner: 'Dr. Anita', createdAt: '2025-05-25' },
//         { name: 'UrbanVet Center', owner: 'Dr. Khan', createdAt: '2025-05-24' },
//     ];

//     const appointments = [
//         { user: 'Aryan Soni', hospital: 'Care Pet Clinic', time: '09:00 AM' },
//         { user: 'Megha R.', hospital: 'Happy Tails Hospital', time: '10:30 AM' },
//         { user: 'Rohan T.', hospital: 'UrbanVet Center', time: '12:15 PM' },
//     ];

//     return (
//         <div className="p-6 bg-gray-100 min-h-screen">
//             <h1 className="text-2xl font-bold mb-6">SuperAdmin Dashboard</h1>

//             {/* Summary Cards */}
//             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-6">
//                 {summaryData.map((item, idx) => (
//                     <div key={idx} className="bg-white p-4 rounded-xl shadow text-center">
//                         <p className="text-gray-500">{item.title}</p>
//                         <p className="text-2xl font-bold text-teal-600">{item.value}</p>
//                     </div>
//                 ))}
//             </div>

//             {/* Recent Hospitals */}
//             <div className="bg-white p-4 rounded-xl shadow mb-6">
//                 <h2 className="text-xl font-semibold mb-4">Recent Hospital Registrations</h2>
//                 <table className="w-full text-left">
//                     <thead className="text-sm text-gray-500 border-b">
//                         <tr>
//                             <th className="py-2">Hospital</th>
//                             <th>Owner</th>
//                             <th>Date</th>
//                         </tr>
//                     </thead>
//                     <tbody className="text-sm">
//                         {hospitals.map((h, idx) => (
//                             <tr key={idx} className="border-b">
//                                 <td className="py-2">{h.name}</td>
//                                 <td>{h.owner}</td>
//                                 <td>{h.createdAt}</td>
//                             </tr>
//                         ))}
//                     </tbody>
//                 </table>
//             </div>

//             {/* Recent Appointments */}
//             <div className="bg-white p-4 rounded-xl shadow">
//                 <h2 className="text-xl font-semibold mb-4">Today’s Appointments</h2>
//                 <ul className="space-y-2 text-sm">
//                     {appointments.map((a, idx) => (
//                         <li key={idx} className="border p-2 rounded-lg flex justify-between">
//                             <span>{a.user} @ {a.hospital}</span>
//                             <span className="text-gray-500">{a.time}</span>
//                         </li>
//                     ))}
//                 </ul>
//             </div>
//         </div>
//     );
// }


import { BuildingStorefrontIcon, UsersIcon,  UserCircleIcon, CalendarDaysIcon } from '@heroicons/react/24/outline';

export default function SuperAdminDashboard() {
  const summaryData = [
    { title: 'Hospitals', value: 42, icon: <BuildingStorefrontIcon className="h-6 w-6 text-teal-600" /> },
    { title: 'Users', value: 1204, icon: <UsersIcon className="h-6 w-6 text-teal-600" /> },
    { title: 'Vets', value: 87, icon: < UserCircleIcon className="h-6 w-6 text-teal-600" /> },
    { title: 'Appointments Today', value: 138, icon: <CalendarDaysIcon className="h-6 w-6 text-teal-600" /> },
  ];

  const hospitals = [
    { name: 'Care Pet Clinic', owner: 'Dr. Ravi', createdAt: '2025-05-26' },
    { name: 'Happy Tails Hospital', owner: 'Dr. Anita', createdAt: '2025-05-25' },
    { name: 'UrbanVet Center', owner: 'Dr. Khan', createdAt: '2025-05-24' },
  ];

  const newUsers = [
    { name: 'Aryan Soni', email: 'aryan@gmail.com', joinedAt: '2025-05-27' },
    { name: 'Megha R.', email: 'megha@example.com', joinedAt: '2025-05-26' },
    { name: 'Rohan T.', email: 'rohan@example.com', joinedAt: '2025-05-26' },
  ];


  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold mb-6 text-teal-700">Super Admin Dashboard</h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {summaryData.map((item, idx) => (
          <div key={idx} className="bg-white p-5 rounded-xl shadow flex items-center gap-4 hover:shadow-md transition-shadow">
            <div className="bg-teal-100 p-2 rounded-full">
              {item.icon}
            </div>
            <div>
              <p className="text-gray-500 text-sm text-nowrap">{item.title}</p>
              <p className="text-2xl font-semibold text-teal-700">{item.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Hospitals */}
      <div className="bg-white rounded-xl shadow p-5 mb-6">
        <h2 className="text-xl font-semibold mb-4 text-teal-700">Recent Hospital Registrations</h2>
        <table className="w-full text-left">
          <thead className="text-sm text-gray-600 border-b">
            <tr>
              <th className="py-2">Hospital</th>
              <th>Owner</th>
              <th>Joined On</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {hospitals.map((h, idx) => (
              <tr key={idx} className="border-b hover:bg-gray-50 transition">
                <td className="py-2">{h.name}</td>
                <td>{h.owner}</td>
                <td>{h.createdAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Appointments */}
     <div className="bg-white rounded-xl shadow p-5">
        <h2 className="text-xl font-semibold mb-4 text-teal-700">Recently Onboarded Users</h2>
        <ul className="space-y-3 text-sm">
          {newUsers.map((user, idx) => (
            <li key={idx} className="p-3 border rounded-lg flex justify-between items-center hover:bg-gray-50 transition">
              <div>
                <p className="font-medium">{user.name}</p>
                <p className="text-gray-500 text-xs">{user.email}</p>
              </div>
              <span className="text-teal-600 font-semibold">{user.joinedAt}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
