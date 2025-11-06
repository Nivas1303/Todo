import React, { useEffect, useState } from "react";

const Dashboard = () => {
  const [employees, setEmployees] = useState([]);
  const [newEmp, setNewEmp] = useState({
    firstname: "",
    lastName: "",
    dob: "",
    address: "",
    phonenumber: "",
    email: "",
  });
  const [decodedUser, setDecodedUser] = useState({ username: "" });

  const token = localStorage.getItem("token");
  const storedHash = localStorage.getItem("hashCode");

  // 🔹 Decode JWT token to extract username
  useEffect(() => {
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split(".")[1]));
        setDecodedUser({
          username: payload.sub || payload.username || "Unknown",
        });
      } catch (error) {
        console.error("Error decoding token:", error);
      }
    }
  }, [token]);

  // 🔹 Fetch employees from backend
  const fetchEmployees = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/emp/allemp", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) throw new Error("Failed to fetch employees");
      const data = await response.json();
      setEmployees(data);
    } catch (error) {
      console.error("Error fetching employees:", error);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // 🔹 Create employee (will work only for admin via backend)
  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:8080/api/emp/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(newEmp),
      });
      if (!response.ok) throw new Error("Failed to create employee");
      setNewEmp({
        firstname: "",
        lastName: "",
        dob: "",
        address: "",
        phonenumber: "",
        email: "",
      });
      fetchEmployees();
    } catch (error) {
      alert("Only admins can create employees ❌");
    }
  };

  // 🔹 Delete employee (backend restricted to ADMIN)
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this employee?")) return;

    try {
      const response = await fetch(`http://localhost:8080/api/emp/delete/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) throw new Error("Delete failed");
      fetchEmployees();
    } catch (error) {
      alert("Only admins can delete employees ❌");
    }
  };

  // 🔹 Logout (auto logout using stored hash)
  const handleLogout = async () => {
    try {
      const response = await fetch("http://localhost:8080/auth/logout", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response.ok) {
        localStorage.removeItem("token");
        localStorage.removeItem("hashCode");
        alert(`Logged out successfully ✅`);
        window.location.href = "/";
      } else {
        alert("Logout failed ❌");
      }
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  // 🔹 Auto logout if hash exists
  useEffect(() => {
    if (storedHash) {
      console.log("Auto-logout with hash:", storedHash);
      handleLogout();
    }
  }, [storedHash]);

  return (
    <div style={styles.container}>
      {/* HEADER */}
      <div style={styles.header}>
        <h2>Employee Dashboard</h2>
        <div>
          <span>
            Logged in as <strong>{decodedUser.username}</strong>
          </span>
          <button onClick={handleLogout} style={styles.logoutButton}>
            Logout
          </button>
        </div>
      </div>

      {/* EMPLOYEE TABLE */}
      <h3>Employee List</h3>
      <table style={styles.table}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Firstname</th>
            <th>Last Name</th>
            <th>DOB</th>
            <th>Address</th>
            <th>Phone</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.firstname}</td>
              <td>{emp.lastName}</td>
              <td>{emp.dob}</td>
              <td>{emp.address}</td>
              <td>{emp.phonenumber}</td>
              <td>{emp.email}</td>
              <td>
                <button
                  style={styles.deleteBtn}
                  onClick={() => handleDelete(emp.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* CREATE EMPLOYEE FORM */}
      <form style={styles.form} onSubmit={handleCreate}>
        <h3>Create Employee</h3>
        <input
          type="text"
          placeholder="First Name"
          value={newEmp.firstname}
          onChange={(e) => setNewEmp({ ...newEmp, firstname: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Last Name"
          value={newEmp.lastName}
          onChange={(e) => setNewEmp({ ...newEmp, lastName: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="DOB (YYYY-MM-DD)"
          value={newEmp.dob}
          onChange={(e) => setNewEmp({ ...newEmp, dob: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Address"
          value={newEmp.address}
          onChange={(e) => setNewEmp({ ...newEmp, address: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Phone Number"
          value={newEmp.phonenumber}
          onChange={(e) =>
            setNewEmp({ ...newEmp, phonenumber: e.target.value })
          }
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={newEmp.email}
          onChange={(e) => setNewEmp({ ...newEmp, email: e.target.value })}
          required
        />
        <button type="submit" style={styles.addBtn}>
          Add Employee
        </button>
      </form>
    </div>
  );
};

// 🎨 Styling
const styles = {
  container: {
    padding: "30px",
    fontFamily: "Poppins, sans-serif",
    background: "linear-gradient(to right, #003366, #0059b3, #0073e6)",
    minHeight: "100vh",
    color: "#fff",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "#fff",
    color: "#000",
    padding: "10px 20px",
    borderRadius: "10px",
  },
  logoutButton: {
    background: "#e60000",
    color: "white",
    border: "none",
    borderRadius: "5px",
    padding: "5px 10px",
    cursor: "pointer",
    marginLeft: "10px",
  },
  table: {
    width: "100%",
    background: "#fff",
    color: "#000",
    borderRadius: "10px",
    marginTop: "20px",
    padding: "10px",
  },
  deleteBtn: {
    background: "#cc0000",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    padding: "5px 8px",
    cursor: "pointer",
  },
  form: {
    background: "#fff",
    color: "#000",
    borderRadius: "10px",
    padding: "20px",
    marginTop: "30px",
  },
  addBtn: {
    background: "#0073e6",
    color: "white",
    border: "none",
    padding: "10px",
    borderRadius: "5px",
    marginTop: "10px",
    cursor: "pointer",
  },
};

export default Dashboard;
