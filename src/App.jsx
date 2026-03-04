import React from "react";

function App() {
  const student = {
    name: "Ch. Gowri",
    regNo: "2500032560",
    department: "Computer Science and Engineering",
  };

  const subjects = [
    { name: "Data Structures", attendance: 82 },
    { name: "Operating Systems", attendance: 74 },
    { name: "Computer Networks", attendance: 58 },
    { name: "Database Systems", attendance: 91 },
    { name: "Software Engineering", attendance: 67 },
  ];

  const getStatusColor = (percentage) => {
    if (percentage > 75) return "bg-green-100 text-green-700";
    if (percentage >= 60) return "bg-yellow-100 text-yellow-700";
    return "bg-red-100 text-red-700";
  };

  return (
    <div className="min-h-screen flex bg-gray-100">

      {/* Sidebar */}
      <aside className="w-64 bg-indigo-700 text-white p-6 hidden md:block">
        <h2 className="text-2xl font-bold mb-6">University Portal</h2>

        <ul className="space-y-4">
          <li className="hover:bg-indigo-600 p-2 rounded cursor-pointer">
            Dashboard
          </li>
          <li className="hover:bg-indigo-600 p-2 rounded cursor-pointer">
            Attendance
          </li>
          <li className="hover:bg-indigo-600 p-2 rounded cursor-pointer">
            Profile
          </li>
          <li className="hover:bg-indigo-600 p-2 rounded cursor-pointer">
            Settings
          </li>
        </ul>
      </aside>

      {/* Main Content */}
      <div className="flex-1">

        {/* Top Header */}
        <header className="bg-white shadow p-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">Attendance Overview</h1>
          <div className="text-sm text-gray-600">
            {student.name}
          </div>
        </header>

        {/* Student Info */}
        <div className="p-6">

          <div className="bg-white rounded-xl shadow p-6 mb-6">
            <h2 className="text-lg font-bold mb-2">Student Details</h2>
            <p><span className="font-semibold">Name:</span> {student.name}</p>
            <p><span className="font-semibold">Register No:</span> {student.regNo}</p>
            <p><span className="font-semibold">Department:</span> {student.department}</p>
          </div>

          {/* Subject Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {subjects.map((subject, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition duration-300"
              >
                <h3 className="text-lg font-semibold mb-3">
                  {subject.name}
                </h3>

                <span
                  className={`px-4 py-2 rounded-full text-lg font-bold ${getStatusColor(subject.attendance)}`}
                >
                  {subject.attendance}%
                </span>

              </div>
            ))}

          </div>

        </div>

      </div>
    </div>
  );
}

export default App;
