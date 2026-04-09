import { useEffect, useState } from "react";
import axios from "axios";

function FetchStudents() {

  const [students, setStudents] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8080/student/all")
      .then((res) => {
        setStudents(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <div style={{ marginTop: "30px" }}>
      <h2>API Students</h2>

      {students.map((s) => (
        <div key={s.id}>
          <p>ID: {s.id}</p>
          <p>Name: {s.name}</p>
          <p>Course: {s.course}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default FetchStudents;