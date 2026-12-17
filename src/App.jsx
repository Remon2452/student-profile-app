import Header from "./components/Header";
import StudentProfile from "./components/StudentProfile";
import StudentInfo from "./components/StudentInfo";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const student = {
    name: "Shahadat Hossain Remon",
    id: "MERN-15-001",
    department: "Web Development",
    email: "student@example.com",
    image: "https://via.placeholder.com/150",
    isActive: true,
  };

  const skills = ["JavaScript", "React", "HTML", "CSS", "Git"];

  return (
    <div className="app-container">
      <Header />

      <main className="main-content">
        <StudentProfile
          name={student.name}
          id={student.id}
          department={student.department}
          email={student.email}
          image={student.image}
          isActive={student.isActive}
        />

        <StudentInfo skills={skills} />
      </main>

      <Footer />
    </div>
  );
}

export default App;
