// App.js
import React, { useState, useEffect, useRef } from "react";
import {
  ChatBubbleOvalLeftIcon,
  AcademicCapIcon,
  ArrowRightOnRectangleIcon,
  CalendarDaysIcon,
  BookOpenIcon,
  UserGroupIcon,
  DocumentTextIcon,
  GlobeAltIcon,
} from "@heroicons/react/24/outline";

// ✅ Use Vite env variable (VITE_API_BASE)
const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000/api";

// ---------------------- Reusable Custom Hook ----------------------
function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    fetch(url)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Failed to load (${res.status})`);
        }
        return res.json();
      })
      .then((data) => {
        if (isMounted) {
          setData(data);
          setError(null);
        }
      })
      .catch((err) => {
        if (isMounted) {
          setError(err.message);
          setData(null);
        }
      })
      .finally(() => isMounted && setLoading(false));

    return () => (isMounted = false);
  }, [url]);

  return { data, loading, error };
}

// ---------------------- UI Components ----------------------
function Navbar({ onLogout }) {
  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-sm shadow-sm px-6 py-4 flex justify-between items-center">
      <div className="flex items-center">
        <AcademicCapIcon className="h-8 w-8 text-purple-600" />
        <span className="ml-2 text-xl font-bold text-purple-700">UNIBOT</span>
      </div>
      <div className="space-x-6 hidden md:flex">
        <NavLink href="#timetable" icon={<CalendarDaysIcon className="h-5 w-5" />} text="Timetable" />
        <NavLink href="#exams" icon={<BookOpenIcon className="h-5 w-5" />} text="Exams" />
        <NavLink href="#assignments" icon={<DocumentTextIcon className="h-5 w-5" />} text="Assignments" />
        <NavLink href="#staff" icon={<UserGroupIcon className="h-5 w-5" />} text="Staff" />
        <NavLink href="#resources" icon={<GlobeAltIcon className="h-5 w-5" />} text="Resources" />
        <NavLink href="#chat" icon={<ChatBubbleOvalLeftIcon className="h-5 w-5" />} text="Chatbot" />
      </div>
      <button
        onClick={onLogout}
        className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors duration-200"
      >
        <ArrowRightOnRectangleIcon className="h-5 w-5" />
        Logout
      </button>
    </nav>
  );
}

function NavLink({ href, icon, text }) {
  return (
    <a href={href} className="text-gray-700 hover:text-purple-600 flex items-center gap-2">
      {icon}
      <span>{text}</span>
    </a>
  );
}

function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const allowedDomain = "college.edu"; // you can also load from env if you like

  const validateEmail = (email) => {
    const domain = email.split("@")[1] || "";
    return domain.toLowerCase().endsWith(allowedDomain);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateEmail(email)) {
      setError(`Please enter a valid ${allowedDomain} email.`);
      return;
    }
    setError("");
    onLogin(email);
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gray-100 p-4">
      <div className="max-w-md w-full bg-white p-8 rounded-lg shadow-xl">
        <h2 className="text-3xl font-bold mb-6 text-center text-purple-700">UNIBOT Login</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <label className="block">
            <span className="text-gray-700">College Email ID</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={`you@${allowedDomain}`}
              className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500 transition-colors"
              required
            />
          </label>
          {error && <p className="text-red-600 text-sm mt-2">{error}</p>}
          <button
            type="submit"
            className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-md font-semibold transition-colors duration-200"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

function Section({ id, title, children }) {
  return (
    <section id={id} className="p-6 bg-white rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold mb-4 text-purple-700">{title}</h2>
      {children}
    </section>
  );
}

function Timetable() {
  const { data, loading, error } = useFetch(`${API_BASE}/timetable`);
  if (loading) return <p className="text-center py-4">Loading timetable…</p>;
  if (error) return <p className="text-center text-red-600 py-4">{error}</p>;

  return (
    <Section id="timetable" title="Timetable">
      <table className="w-full table-auto border-collapse">
        <thead>
          <tr className="bg-purple-100">
            <th className="border border-gray-300 p-3 text-left">Day</th>
            <th className="border border-gray-300 p-3 text-left">Subject</th>
            <th className="border border-gray-300 p-3 text-left">Time</th>
          </tr>
        </thead>
        <tbody>
          {data.map((entry, i) => (
            <tr key={i} className="hover:bg-gray-50">
              <td className="border border-gray-300 p-3">{entry.day}</td>
              <td className="border border-gray-300 p-3">{entry.subject}</td>
              <td className="border border-gray-300 p-3">{entry.time}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Section>
  );
}

function ExamSchedule() {
  const { data, loading, error } = useFetch(`${API_BASE}/exams`);
  if (loading) return <p className="text-center py-4">Loading exam schedule…</p>;
  if (error) return <p className="text-center text-red-600 py-4">{error}</p>;

  return (
    <Section id="exams" title="Exam Schedule">
      <ul className="list-disc pl-6 space-y-2">
        {data.map((exam, i) => (
          <li key={i}>
            <strong className="text-gray-800">{exam.subject}</strong>: {exam.exam_date}
          </li>
        ))}
      </ul>
    </Section>
  );
}

function CollegeEvents() {
  const events = [
    { name: "Workshop on AI", date: "2025-10-10" },
    { name: "Seminar on Blockchain", date: "2025-11-05" },
  ];
  return (
    <Section id="events" title="College Events">
      <ul className="list-disc pl-6 space-y-2">
        {events.map((e, i) => (
          <li key={i}>
            <span className="text-gray-800">{e.name}</span> - {e.date}
          </li>
        ))}
      </ul>
    </Section>
  );
}

function Assignments() {
  const { data, loading, error } = useFetch(`${API_BASE}/assignments`);
  if (loading) return <p className="text-center py-4">Loading assignments…</p>;
  if (error) return <p className="text-center text-red-600 py-4">{error}</p>;

  return (
    <Section id="assignments" title="Assignments & Projects">
      {data.map((a, i) => (
        <div key={i} className="mb-4 border border-gray-200 rounded-lg p-4 shadow-sm">
          <h3 className="text-xl font-semibold text-purple-600">{a.title}</h3>
          <p><strong>Due Date:</strong> {a.due_date}</p>
          <p className="text-gray-600 mt-1">{a.description}</p>
        </div>
      ))}
    </Section>
  );
}

function StaffContacts() {
  const { data, loading, error } = useFetch(`${API_BASE}/staff`);
  if (loading) return <p className="text-center py-4">Loading staff contacts…</p>;
  if (error) return <p className="text-center text-red-600 py-4">{error}</p>;

  return (
    <Section id="staff" title="Staff Contacts">
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {data.map((s, i) => (
          <li key={i} className="bg-gray-50 p-4 rounded-lg">
            <p>
              <strong className="text-purple-600">{s.name}</strong> ({s.department})
            </p>
            <p>Email: <a href={`mailto:${s.email}`} className="text-blue-600 hover:underline">{s.email}</a></p>
            <p>Phone: {s.phone || "N/A"}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function Resources() {
  const { data: linksData, loading: linksLoading, error: linksError } = useFetch(`${API_BASE}/college_links`);
  const { data: lostFoundData, loading: lostFoundLoading, error: lostFoundError } = useFetch(`${API_BASE}/lostfound`);
  if (linksLoading || lostFoundLoading) return <p className="text-center py-4">Loading resources…</p>;
  if (linksError || lostFoundError) return <p className="text-center text-red-600 py-4">Failed to load resources</p>;

  return (
    <Section id="resources" title="Resources & Links">
      <ul className="list-disc pl-6 mb-4">
        {Object.entries(linksData).map(([key, url]) => (
          <li key={key}>
            <a href={url} target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:underline font-medium">
              {key.charAt(0).toUpperCase() + key.slice(1)}
            </a>
          </li>
        ))}
      </ul>
      <p>
        Lost and Found:{" "}
        <a href={lostFoundData.lost_and_found_link} target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:underline">
          Click here
        </a>
      </p>
    </Section>
  );
}

function Chatbot() {
  const [sessionId] = useState(() => Math.random().toString(36).substring(7));
  const [messages, setMessages] = useState([
    { author: "bot", text: "Hi! How can I assist you with your college queries today?" },
  ]);
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function sendMessage() {
    if (!input.trim() || isSending) return;
    const userMessage = input;
    setInput("");
    setIsSending(true);

    setMessages((msgs) => [...msgs, { author: "user", text: userMessage }]);

    try {
      const res = await fetch(`${API_BASE}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage, session_id: sessionId }),
      });
      const data = await res.json();
      if (data.response) {
        setMessages((msgs) => [...msgs, { author: "bot", text: data.response }]);
      } else {
        setMessages((msgs) => [...msgs, { author: "bot", text: "No response from server." }]);
      }
    } catch {
      setMessages((msgs) => [...msgs, { author: "bot", text: "Error: Failed to get a response." }]);
    } finally {
      setIsSending(false);
    }
  }

  return (
    <Section id="chat" title="UNIBOT Chatbot">
      <div className="border border-gray-200 rounded-lg p-4 h-96 flex flex-col bg-gray-50">
        <div className="flex-1 overflow-y-auto mb-4 space-y-4">
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.author === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`p-3 rounded-lg max-w-xs md:max-w-md ${
                  msg.author === "user"
                    ? "bg-purple-600 text-white rounded-br-none"
                    : "bg-gray-200 text-gray-800 rounded-bl-none"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>
        <div className="flex space-x-2">
          <input
            type="text"
            value={input}
            placeholder="Type your message…"
            onChange={(e) => setInput(e.target.value)}
            className="flex-grow border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-purple-500 focus:border-purple-500"
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            disabled={isSending}
          />
          <button
            onClick={sendMessage}
            className="bg-purple-600 hover:bg-purple-700 text-white px-4 rounded-md font-semibold transition-colors duration-200 disabled:opacity-50"
            disabled={isSending}
          >
            {isSending ? "Sending…" : "Send"}
          </button>
        </div>
      </div>
    </Section>
  );
}

// ---------------------- Main App Component ----------------------
function App() {
  const [userEmail, setUserEmail] = useState(null);
  const handleLogin = (email) => setUserEmail(email);
  const handleLogout = () => setUserEmail(null);

  if (!userEmail) return <Login onLogin={handleLogin} />;

  return (
    <div className="min-h-screen bg-gray-100 font-sans text-gray-800">
      <Navbar onLogout={handleLogout} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <header className="text-center">
          <h1 className="text-5xl font-extrabold mb-4">
            Your College <span className="text-purple-600">UNIBOT</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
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
        © 2025 UNIBOT. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
