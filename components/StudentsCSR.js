"use client";

import { useEffect, useState } from "react";

export default function StudentsCSR() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [programme, setProgramme] = useState("All");

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );

        if (!res.ok) {
          throw new Error("Failed to fetch students");
        }

        const data = await res.json();

        const programmes = [
          "MCA",
          "MSc Data Science",
          "MSc Computer Science",
          "MBA",
        ];

        const christStudents = data.map((student, index) => ({
          ...student,
          programme: programmes[index % programmes.length],
          year: index % 2 === 0 ? "1st Year" : "2nd Year",
        }));

        setStudents(christStudents);
      } catch (err) {
        setError("Unable to load student directory.");
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  const filteredStudents = students.filter((student) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      student.name.toLowerCase().includes(searchText) ||
      student.username.toLowerCase().includes(searchText);

    const matchesProgramme =
      programme === "All" || student.programme === programme;

    return matchesSearch && matchesProgramme;
  });

  return (
    <section id="directory" className="bg-white py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-10">
          <span className="inline-block text-xs font-semibold tracking-wide uppercase text-campus-600 bg-campus-50 px-3 py-1 rounded-full">
            Client-Side Rendered
          </span>

          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-gray-900">
            Student Directory
          </h2>

          <p className="mt-3 text-gray-500">
            Explore students and filter them by programme.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mb-8">

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="🔎 Search student name..."
            className="flex-1 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-campus-500"
          />

          <select
            value={programme}
            onChange={(e) => setProgramme(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-campus-500"
          >
            <option value="All">All Programmes</option>
            <option value="MCA">MCA</option>
            <option value="MSc Data Science">MSc Data Science</option>
            <option value="MSc Computer Science">
              MSc Computer Science
            </option>
            <option value="MBA">MBA</option>
          </select>
        </div>

        {!loading && !error && (
          <p className="text-sm text-gray-500 mb-6">
            Showing {filteredStudents.length} of {students.length} students
          </p>
        )}

        {loading && (
          <div className="text-center py-12">
            <div className="animate-spin h-8 w-8 border-4 border-campus-500 border-t-transparent rounded-full mx-auto mb-4"></div>
            <p className="text-gray-500">
              Loading students...
            </p>
          </div>
        )}

        {error && (
          <div className="text-center py-12">
            <p className="text-red-500">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-4 bg-campus-600 text-white px-5 py-2 rounded-lg"
            >
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && filteredStudents.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">
              No students found.
            </p>
          </div>
        )}

        {!loading && !error && filteredStudents.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {filteredStudents.map((student) => (
              <div
                key={student.id}
                className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all"
              >

                <div className="flex items-center gap-4 mb-5">

                  <div className="w-12 h-12 rounded-full bg-campus-100 text-campus-700 flex items-center justify-center font-bold text-lg">
                    {student.name.charAt(0)}
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900">
                      {student.name}
                    </h3>

                    <p className="text-sm text-gray-500">
                      {student.year}
                    </p>
                  </div>

                </div>

                <div className="space-y-2 text-sm text-gray-600">

                  <p>
                    📚 <b>{student.programme}</b>
                  </p>

                  <p>
                    📍 Bangalore Central Campus
                  </p>

                  <p>
                    📧 {student.email}
                  </p>

                </div>

                <div className="mt-5 pt-4 border-t border-gray-100">

                  <span className="inline-flex items-center gap-2 bg-green-50 text-green-600 px-3 py-1 rounded-full text-xs font-semibold">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    Active Student
                  </span>

                </div>

              </div>
            ))}

          </div>
        )}

      </div>
    </section>
  );
}