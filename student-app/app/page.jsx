"use client";
import "./globals.css";

export default function Page() {

  const student = {
    name: "Neelima Mukkanti",
    rollNumber: "2400032158",
    department: "B. Tech - Computer Science",
    year: "2rd Year",
    email: "2400032158@kluniversity.in",
    phone: "+91-7075538127",
    address: "Nellore",
    cgpa: "9.35",
  };

  return (
    <main className="container">
      <div className="card">

        <img className="avatar" src="/profile.jpg" alt="profile" />

        <div className="info">
          <h1 className="name">{student.name}</h1>

          <div className="meta">
            Roll No: <b>{student.rollNumber}</b> • {student.department} • {student.year}
          </div>

          <div className="grid">
            <div className="field">
              <span className="label">Email</span>
              <div className="value">{student.email}</div>
            </div>

            <div className="field">
              <span className="label">Phone</span>
              <div className="value">{student.phone}</div>
            </div>

            <div className="field">
              <span className="label">CGPA</span>
              <div className="value">{student.cgpa}</div>
            </div>

            <div className="field">
              <span className="label">Address</span>
              <div className="value">{student.address}</div>
            </div>
          </div>

          <div className="actions">
            <button
              className="btn"
              onClick={() => {
                const file = new Blob(
                  [JSON.stringify(student, null, 2)],
                  { type: "application/json" }
                );
                const a = document.createElement("a");
                a.href = URL.createObjectURL(file);
                a.download = `${student.rollNumber}.json`;
                a.click();
              }}
            >
              Download JSON
            </button>
          </div>

        </div>
      </div>
    </main>
  );
}

