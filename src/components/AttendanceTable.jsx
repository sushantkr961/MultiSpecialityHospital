"use client";
import React, { useState, useEffect } from "react";

const AttendanceTable = ({ employees }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [daysInMonth, setDaysInMonth] = useState([]);

  // Helper function to get the month name
  const getMonthName = (date) => {
    const monthNames = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];
    return monthNames[date.getMonth()];
  };

  // Helper function to get the number of days in the current month
  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth() + 1; // JavaScript months are 0-based.
    return new Date(year, month, 0).getDate();
  };

  // Update days in the current month when the component mounts or currentMonth changes
  useEffect(() => {
    const daysArray = Array.from(
      { length: getDaysInMonth(currentMonth) },
      (_, i) => i + 1
    );
    setDaysInMonth(daysArray);
  }, [currentMonth]);

  return (
    <section className="max-w-full p-6 mx-auto bg-white dark:bg-gray-800">
      <h2 className="text-lg font-semibold text-gray-700 capitalize dark:text-white">
        Attendance Sheet
      </h2>

      {/* Filter Section */}
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-4">
        <input
          type="text"
          placeholder="Employee Name"
          className="block w-full px-4 py-2 text-gray-700 bg-white border border-gray-200 rounded-md dark:bg-gray-900 dark:text-gray-300 dark:border-gray-600 focus:border-blue-400 focus:outline-none focus:ring focus:ring-blue-300"
        />
        <input
          type="date"
          className="block w-full px-4 py-2 text-gray-700 bg-white border border-gray-200 rounded-md dark:bg-gray-900 dark:text-gray-300 dark:border-gray-600 focus:border-blue-400 focus:outline-none focus:ring focus:ring-blue-300"
        />
      </div>

      {/* Table Section */}
      <div className="overflow-x-auto mt-6">
        <table className="min-w-full text-left border-collapse">
          <thead>
            <tr>
              <th className="py-3 px-4 border-b dark:border-gray-700">
                {getMonthName(currentMonth)}
              </th>
              {/* Days in Month */}
              {daysInMonth.map((day) => (
                <th
                  key={day}
                  className="py-3 px-4 border-b dark:border-gray-700"
                >
                  {day.toString().padStart(2, "0")}{" "}
                  {/* Pad single-digit days */}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {/* Employee Rows */}
            {employees.map((employee, index) => (
              <tr key={index}>
                <td className="py-3 px-4 border-b dark:border-gray-700">
                  {employee.name}
                </td>
                {/* Attendance Icons */}
                {employee.attendance.map((status, i) => (
                  <td
                    key={i}
                    className="py-3 px-4 border-b dark:border-gray-700 text-center"
                  >
                    {status === "present" ? (
                      <span className="inline-block w-6 h-6 text-green-500">
                        &#10004; {/* Checkmark */}
                      </span>
                    ) : (
                      <span className="inline-block w-6 h-6 text-red-500">
                        &#10006; {/* Cross */}
                      </span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default AttendanceTable;
