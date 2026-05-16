import { useEffect, useState } from "react";
import axios from "axios";

function App() {

  const API =
    "http://localhost:5000/api/students";

  const [students, setStudents] =
    useState([]);

  const [form, setForm] = useState({
    name: "",
    rollNo: "",
    department: ""
  });

  const [editId, setEditId] =
    useState(null);

  /*
  FETCH STUDENTS
  */

  const fetchStudents = async () => {

    const res =
      await axios.get(API);

    setStudents(res.data);
  };

  useEffect(() => {

    fetchStudents();

  }, []);

  /*
  ADD OR UPDATE STUDENT
  */

  const handleSubmit = async () => {

    if (editId) {

      await axios.put(
        `${API}/${editId}`,
        form
      );

      setEditId(null);

    } else {

      await axios.post(API, form);
    }

    setForm({
      name: "",
      rollNo: "",
      department: ""
    });

    fetchStudents();
  };

  /*
  EDIT STUDENT
  */

  const handleEdit = (student) => {

    setForm({
      name: student.name,
      rollNo: student.rollNo,
      department: student.department
    });

    setEditId(student._id);
  };

  /*
  DELETE STUDENT
  */

  const handleDelete = async (id) => {

    await axios.delete(
      `${API}/${id}`
    );

    fetchStudents();
  };

  return (

    <div style={{ padding: 20 }}>

      <h1>Student Records</h1>

      <input
        type="text"
        placeholder="Name"
        value={form.name}
        onChange={(e) =>
          setForm({
            ...form,
            name: e.target.value
          })
        }
      />

      <br /><br />

      <input
        type="text"
        placeholder="Roll No"
        value={form.rollNo}
        onChange={(e) =>
          setForm({
            ...form,
            rollNo: e.target.value
          })
        }
      />

      <br /><br />

      <input
        type="text"
        placeholder="Department"
        value={form.department}
        onChange={(e) =>
          setForm({
            ...form,
            department: e.target.value
          })
        }
      />

      <br /><br />

      <button onClick={handleSubmit}>

        {
          editId
            ? "Update Student"
            : "Add Student"
        }

      </button>

      <hr />

      {
        students.map((student) => (

          <div
            key={student._id}
            style={{
              border: "1px solid gray",
              padding: "10px",
              marginBottom: "10px"
            }}
          >

            <h3>{student.name}</h3>

            <p>
              Roll No:
              {" "}
              {student.rollNo}
            </p>

            <p>
              Department:
              {" "}
              {student.department}
            </p>

            <button
              onClick={() =>
                handleEdit(student)
              }
            >
              Edit
            </button>

            <button
              onClick={() =>
                handleDelete(student._id)
              }
              style={{
                marginLeft: "10px"
              }}
            >
              Delete
            </button>

          </div>
        ))
      }

    </div>
  );
}

export default App;