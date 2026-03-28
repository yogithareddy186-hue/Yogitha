
import React, { useState } from "react";
import "./App.css";

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username && password) {
      onLogin(username);
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Accessible Knowledge Portal</h2>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}


function SubjectDetail({ subject, onBack }) {
  return (
    <div className="detail-page">
      <button className="back-btn" onClick={onBack}>⬅ Back</button>
      <h2>{subject.title}</h2>
      <p>{subject.fullDescription}</p>

      {subject.topics && (
        <div className="topics-section">
          <h3>Topics Covered:</h3>
          <ul>
            {subject.topics.map((topic, index) => (
              <li key={index}>{topic}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

// ----------------------- Subject Card -----------------------
function SubjectCard({ subject, onSelect }) {
  return (
    <div className="subject-card">
      <h3>{subject.title}</h3>
      <p>{subject.description}</p>
      <button onClick={() => onSelect(subject)}>Explore</button>
    </div>
  );
}

// ----------------------- Dashboard -----------------------
function Dashboard({ user }) {
  const [search, setSearch] = useState("");
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  const subjects = [
    {
      title: "Mathematics",
      description: "Algebra, geometry, and calculus basics.",
      fullDescription:
        "Mathematics is the study of numbers, shapes, patterns, and logical relationships. It helps develop logical thinking and problem-solving skills and is widely used in science, engineering, and everyday life.",
      topics: [
        "Number Systems",
        "Algebra",
        "Geometry",
        "Trigonometry",
        "Mensuration",
        "Statistics",
        "Probability",
        "Calculus"
      ]
    },
    {
      title: "Computer Science",
      description: "Programming and algorithms.",
      fullDescription:
        "Computer Science is the study of computers, programming, and how data is processed and stored. It includes algorithms, data structures, databases, networking, and software development.",
      topics: [
        "Introduction to Computers",
        "Programming Fundamentals",
        "Data Structures",
        "Algorithms",
        "Object-Oriented Programming",
        "Database Management",
        "Web Development",
        "Computer Networks",
        "Cybersecurity"
      ]
    },
    {
      title: "Physics",
      description: "Motion, energy, and forces.",
      fullDescription:
        "Physics studies matter, energy, motion, and the forces of nature. It explains how objects move, how electricity works, and how the universe behaves.",
      topics: [
        "Units and Measurements",
        "Motion",
        "Laws of Motion",
        "Work, Energy, and Power",
        "Gravitation",
        "Waves and Sound",
        "Light (Optics)",
        "Electricity",
        "Magnetism",
        "Modern Physics"
      ]
    },
    {
      title: "Biology",
      description: "Study of living organisms.",
      fullDescription:
        "Biology is the study of living organisms and life processes. It explains how plants, animals, and humans grow, function, and interact with their environment.",
      topics: [
        "Introduction to Biology",
        "Cell Structure and Function",
        "Human Anatomy and Physiology",
        "Genetics",
        "Plant Biology",
        "Microorganisms",
        "Ecology and Environment",
        "Evolution",
        "Biotechnology"
      ]
    },
    {
      title: "Chemistry",
      description: "Matter, atoms, and chemical reactions.",
      fullDescription:
        "Chemistry studies matter, its structure, properties, and the changes it undergoes during chemical reactions. It is essential in medicine, agriculture, and industry.",
      topics: [
        "Basic Concepts of Chemistry",
        "Atomic Structure",
        "Periodic Table",
        "Chemical Bonding",
        "States of Matter",
        "Chemical Reactions",
        "Acids, Bases, and Salts",
        "Organic Chemistry",
        "Environmental Chemistry"
      ]
    }
  ];

  const filteredSubjects = subjects.filter((s) =>
    s.title.toLowerCase().includes(search.toLowerCase())
  );

  if (selectedSubject) {
    return (
      <SubjectDetail
        subject={selectedSubject}
        onBack={() => setSelectedSubject(null)}
      />
    );
  }

  return (
    <div className={darkMode ? "dashboard dark" : "dashboard"}>
      <header className="header">
        <h1>Welcome, {user}</h1>

        <div className="controls">
          <input
            type="text"
            placeholder="Search subjects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>
        </div>
      </header>

      <div className="subjects-grid">
        {filteredSubjects.map((subj, index) => (
          <SubjectCard
            key={index}
            subject={subj}
            onSelect={setSelectedSubject}
          />
        ))}
      </div>
    </div>
  );
}

// ----------------------- Main App -----------------------
export default function App() {
  const [user, setUser] = useState(null);

  return (
    <div className="app">
      {!user ? <Login onLogin={setUser} /> : <Dashboard user={user} />}
    </div>
  );
}

