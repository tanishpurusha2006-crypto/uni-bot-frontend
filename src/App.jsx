import React, { useEffect, useState } from "react";

const API_BASE = "http://localhost:5000/api";

function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-sm shadow-sm px-6 py-4 flex justify-between items-center">
      <div className="flex items-center">
        <img src="https://via.placeholder.com/40" alt="College Logo" className="h-8 w-auto" />
        <span className="ml-2 text-xl font-bold text-purple-700">Uni Bot</span>
      </div>
      <div className="space-x-6 hidden md:flex">
        <a href="#timetable" className="text-gray-700 hover:text-purple-600">Timetable</a>
        <a href="#exams" className="text-gray-700 hover:text-purple-600">Exams</a>
        <a href="#events" className="text-gray-700 hover:text-purple-600">Events</a>
        <a href="#assignments" className="text-gray-700 hover:text-purple-600">Assignments</a>
        <a href="#staff" className="text-gray-700 hover:text-purple-600">Staff</a>
        <a href="#resources" className="text-gray-700 hover:text-purple-600">Resources</a>
        <a href="#chat" className="text-gray-700 hover:text-purple-600">Chatbot</a>
      </div>
      <button className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg">Login</button>
    </nav>
  );
}

// ---------------- TIMETABLE ----------------
function Timetable() {
  const [timetable, setTimetable] = useState([]);
  useEffect(() => {
    fetch(`${API_BASE}/timetable`)
      .then(res => res.json())
      .then(data => setTimetable(data))
      .catch(console.error);
  }, []);
  return (
    <section id="timetable" className="p-6">
      <h2 className="text-2xl font-bold mb-4">Timetable</h2>
      <table className="w-full table-auto border-collapse border border-gray-300">
        <thead>
          <tr>
            <th className="border border-gray-300 p-2">Day</th>
            <th className="border border-gray-300 p-2">Subject</th>
            <th className="border border-gray-300 p-2">Time</th>
          </tr>
        </thead>
        <tbody>
          {timetable.map((entry, i) => (
            <tr key={i}>
              <td className="border border-gray-300 p-2">{entry.day}</td>
              <td className="border border-gray-300 p-2">{entry.subject}</td>
              <td className="border border-gray-300 p-2">{entry.time}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

// ---------------- EXAMS ----------------
function ExamSchedule() {
  const [exams, setExams] = useState([]);
  useEffect(() => {
    fetch(`${API_BASE}/exams`)
      .then(res => res.json())
      .then(data => setExams(data))
      .catch(console.error);
  }, []);
  return (
    <section id="exams" className="p-6 bg-gray-50">
      <h2 className="text-2xl font-bold mb-4">Exam Schedule</h2>
      <ul className="list-disc pl-6">
        {exams.map((exam, i) => (
          <li key={i}>
            <strong>{exam.subject}</strong>: {exam.exam_date}
          </li>
        ))}
      </ul>
    </section>
  );
}

// ---------------- EVENTS ----------------
function CollegeEvents() {
  const events = [
    { name: "Workshop on AI", date: "2025-10-10" },
    { name: "Seminar on Blockchain", date: "2025-11-05" },
  ];
  return (
    <section id="events" className="p-6">
      <h2 className="text-2xl font-bold mb-4">College Events</h2>
      <ul className="list-disc pl-6">
        {events.map((e, i) => (
          <li key={i}>{e.name} - {e.date}</li>
        ))}
      </ul>
    </section>
  );
}

// ---------------- ASSIGNMENTS ----------------
function Assignments() {
  const [assignments, setAssignments] = useState([]);
  useEffect(() => {
    fetch(`${API_BASE}/assignments`)
      .then(res => res.json())
      .then(data => setAssignments(data))
      .catch(console.error);
  }, []);
  return (
    <section id="assignments" className="p-6 bg-gray-50">
      <h2 className="text-2xl font-bold mb-4">Assignments & Projects</h2>
      {assignments.map((a, i) => (
        <div key={i} className="mb-4 border border-gray-300 rounded-lg p-4">
          <h3 className="text-xl font-semibold">{a.title}</h3>
          <p><strong>Due Date:</strong> {a.due_date}</p>
          <p>{a.description}</p>
        </div>
      ))}
    </section>
  );
}

// ---------------- STAFF ----------------
function StaffContacts() {
  const [staff, setStaff] = useState([]);
  useEffect(() => {
    fetch(`${API_BASE}/staff`)
      .then(res => res.json())
      .then(data => setStaff(data))
      .catch(console.error);
  }, []);
  return (
    <section id="staff" className="p-6">
      <h2 className="text-2xl font-bold mb-4">Staff Contacts</h2>
      <ul>
        {staff.map((s, i) => (
          <li key={i} className="mb-2">
            <p><strong>{s.name}</strong> ({s.department})</p>
            <p>Email: {s.email}</p>
            <p>Phone: {s.phone || "N/A"}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

// ---------------- RESOURCES ----------------
function Resources() {
  const [links, setLinks] = useState({});
  const [lostFound, setLostFound] = useState("");
  useEffect(() => {
    fetch(`${API_BASE}/college_links`)
      .then(res => res.json())
      .then(data => setLinks(data))
      .catch(console.error);
    fetch(`${API_BASE}/lostfound`)
      .then(res => res.json())
      .then(data => setLostFound(data.lost_and_found_link))
      .catch(console.error);
  }, []);
  return (
    <section id="resources" className="p-6 bg-gray-50">
      <h2 className="text-2xl font-bold mb-4">Resources & Links</h2>
      <ul className="list-disc pl-6 mb-4">
        {Object.entries(links).map(([key, url]) => (
          <li key={key}>
            <a href={url} target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:underline">
              {key.charAt(0).toUpperCase() + key.slice(1)}
            </a>
          </li>
        ))}
      </ul>
      <p>
        Lost and Found:{" "}
        <a href={lostFound} target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:underline">
          Click here
        </a>
      </p>
    </section>
  );
}

// ---------------- CHATBOT ----------------
function Chatbot() {
  const [sessionId] = useState(() => Math.random().toString(36).substring(7));
  const [messages, setMessages] = useState([
    { author: "bot", text: "Hi! How can I assist you with your college queries today?" },
  ]);
  const [input, setInput] = useState("");

  async function sendMessage() {
    if (!input.trim()) return;
    setMessages((msgs) => [...msgs, { author: "user", text: input }]);
    try {
      const res = await fetch(`${API_BASE}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input, session_id: sessionId }),
      });
      const data = await res.json();
      if (data.response) {
        setMessages((msgs) => [...msgs, { author: "bot", text: data.response }]);
      }
    } catch (e) {
      setMessages((msgs) => [...msgs, { author: "bot", text: "Error: Failed to fetch response" }]);
    }
    setInput("");
  }

  return (
    <section id="chat" className="p-6">
      <h2 className="text-2xl font-bold mb-4">Chatbot</h2>
      <div className="border border-gray-300 rounded-lg p-4 h-96 flex flex-col">
        <div className="flex-1 overflow-y-auto mb-4 space-y-2">
          {messages.map((msg, i) => (
            <div key={i} className={`p-2 rounded-md max-w-xs ${msg.author === "user" ? "bg-purple-100 self-end" : "bg-gray-100"}`}>
              {msg.text}
            </div>
          ))}
        </div>
        <div className="flex space-x-2">
          <input
            type="text"
            value={input}
            placeholder="Type your message..."
            onChange={(e) => setInput(e.target.value)}
            className="flex-grow border border-gray-300 rounded-md px-3 py-2"
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />
          <button onClick={sendMessage} className="bg-purple-600 hover:bg-purple-700 text-white px-4 rounded-md">
            Send
          </button>
        </div>
      </div>
    </section>
  );
}

// ---------------- MAIN APP ----------------
function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 font-sans">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
        <header className="text-center">
          <h1 className="text-4xl font-extrabold mb-2">Your College <span className="text-purple-600">Uni Bot</span></h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Get instant answers to timetables, exams, assignments, events, staff contacts, and more—in one place.
          </p>
        </header>
        <Timetable />
        <ExamSchedule />
        <CollegeEvents />
        <Assignments />
        <StaffContacts />
        <Resources />
        <Chatbot />
      </main>
      <footer className="bg-white shadow-inner py-6 text-center text-gray-600">
        © 2025 Uni Bot. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
