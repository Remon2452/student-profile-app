import { useState } from "react";

function StudentProfile({ name, id, department, email, image, isActive }) {
  const [showDetails, setShowDetails] = useState(true);
  const [greeting, setGreeting] = useState("");

  const handleSayHello = () => {
    setGreeting("Hello, welcome to my React application!");
  };

  return (
    <div className="card profile-card">
      <img src={image} alt={name} className="profile-img" />
      <h2>{name}</h2>

      {/* Conditional Rendering */}
      <p className={isActive ? "status-active" : "status-inactive"}>
        {isActive
          ? "Student is currently active."
          : "Student is currently inactive."}
      </p>

      {/* State: Show/Hide Details */}
      {showDetails && (
        <div className="details-box">
          <p><strong>Student ID:</strong> {id}</p>
          <p><strong>Department:</strong> {department}</p>
          <p><strong>Email:</strong> {email}</p>
        </div>
      )}

      <div className="btn-group">
        <button onClick={() => setShowDetails(!showDetails)}>
          {showDetails ? "Hide Details" : "Show Details"}
        </button>

        {/* Event Handling */}
        <button onClick={handleSayHello} className="hello-btn">
          Say Hello
        </button>
      </div>

      {greeting && <p className="greeting-msg">{greeting}</p>}
    </div>
  );
}

export default StudentProfile;
