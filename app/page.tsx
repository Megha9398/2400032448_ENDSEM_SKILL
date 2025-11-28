export default function Home() {
  const student = {
    name: "Megha Sri Ratna",
    roll: "21A91A05H4",
    department: "Computer Science"
  };

  return (
    <div style={{
      maxWidth: "350px",
      margin: "30px auto",
      padding: "20px",
      border: "2px solid #999",
      borderRadius: "10px",
      textAlign: "center",
      fontFamily: "Arial"
    }}>
      <img 
        src="/profile.jpg" 
        alt="Profile Image" 
        style={{ width: "100%", borderRadius: "10px" }}
      />

      <h2 style={{ marginTop: "15px" }}>Student Profile</h2>
      <p><strong>Name:</strong> {student.name}</p>
      <p><strong>Roll No:</strong> {student.roll}</p>
      <p><strong>Department:</strong> {student.department}</p>
    </div>
  );
}
