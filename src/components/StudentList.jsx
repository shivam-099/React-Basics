import { useState } from "react";

const StudentList = () => {
  const [search, setSearch] = useState("");

  const students = [
    "Rahul",
    "Amit",
    "Priya",
    "Sneha",
    "Rohan",
    "Shivam",
    "Anjali",
    "Vikash",
  ];

  return (
    <div className="h-screen flex justify-center items-center">
      <div className="w-full h-[650px] max-w-md border rounded-lg p-6">
        <h1 className="text-2xl font-bold text-center mb-5">Student List</h1>

        {/* Search Input */}
        <input
          type="text"
          placeholder="Search student..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border rounded-md px-4 py-2 outline-none mb-5"
        />

        {/* Display Students */}
        <h2 className="font-semibold mb-3">Students</h2>

        {students
          .filter((name) => name.toLowerCase().includes(search.toLowerCase()))
          .map((name, index) => (
            <div key={index} className="border rounded-md p-3 mb-2">
              {name}
            </div>
          ))}
      </div>
    </div>
  );
};

export default StudentList;
