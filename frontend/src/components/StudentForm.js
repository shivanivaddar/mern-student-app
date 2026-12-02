import React, { useEffect, useState } from "react";
import axios from "axios";

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:5000"
});

const emptyForm = {
  rollNumber: "",
  name: "",
  branch: "",
  email: "",
  phone: "",
  semester: ""
};

function getErrorMessage(error) {
  if (!error.response) {
    return "Could not reach the server. Check that the backend is running on port 5000.";
  }

  if (error.response.data?.code === 11000) {
    return "That roll number is already in use.";
  }

  return typeof error.response.data === "string"
    ? error.response.data
    : "The request could not be completed. Please try again.";
}

export default function StudentForm() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const fetchStudents = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await api.get("/students");
      setStudents(response.data);
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");

    try {
      if (editingId) {
        await api.put(`/students/${editingId}`, form);
        setNotice("Student details updated.");
      } else {
        await api.post("/students", form);
        setNotice("Student added to the register.");
      }

      resetForm();
      await fetchStudents();
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setSaving(false);
    }
  };

  const editStudent = (student) => {
    setForm({
      rollNumber: student.rollNumber || "",
      name: student.name || "",
      branch: student.branch || "",
      email: student.email || "",
      phone: student.phone || "",
      semester: student.semester || ""
    });
    setEditingId(student._id);
    setError("");
    setNotice("");
    document.getElementById("student-form")?.scrollIntoView({ behavior: "smooth" });
  };

  const deleteStudent = async (student) => {
    if (!window.confirm(`Remove ${student.name} from the register?`)) return;

    setDeletingId(student._id);
    setError("");
    setNotice("");

    try {
      await api.delete(`/students/${student._id}`);
      setNotice(`${student.name} was removed from the register.`);
      await fetchStudents();
      if (editingId === student._id) resetForm();
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setDeletingId(null);
    }
  };

  const filteredStudents = students.filter((student) =>
    [student.rollNumber, student.name, student.branch, student.email]
      .some((value) => value?.toLowerCase().includes(search.trim().toLowerCase()))
  );

  return (
    <main className="student-page">
      <header className="page-header">
        <div>
          <p className="eyebrow">REGISTRY / STUDENTS</p>
          <h1>Student register</h1>
          <p className="page-description">Manage enrollment details and keep your records up to date.</p>
        </div>
        <div className="total-count" aria-label={`${students.length} students total`}>
          <span className="count-number">{students.length}</span>
          <span className="count-label">{students.length === 1 ? "student" : "students"}</span>
        </div>
      </header>

      {error && <div className="feedback feedback-error" role="alert">{error}</div>}
      {notice && <div className="feedback feedback-success" role="status">{notice}</div>}

      <section className="form-section" aria-labelledby="form-heading">
        <div className="section-heading">
          <div>
            <p className="section-index">01 / RECORD DETAILS</p>
            <h2 id="form-heading">{editingId ? "Edit student" : "Add a student"}</h2>
          </div>
          {editingId && (
            <button className="text-button" type="button" onClick={resetForm}>Cancel edit</button>
          )}
        </div>

        <form id="student-form" className="student-form" onSubmit={handleSubmit}>
          <label className="field">
            <span>Roll number <span className="required-mark">*</span></span>
            <input name="rollNumber" value={form.rollNumber} onChange={handleChange} placeholder="e.g. 24CS018" required />
          </label>
          <label className="field">
            <span>Full name <span className="required-mark">*</span></span>
            <input name="name" value={form.name} onChange={handleChange} placeholder="Student name" required />
          </label>
          <label className="field">
            <span>Branch <span className="required-mark">*</span></span>
            <input name="branch" value={form.branch} onChange={handleChange} placeholder="e.g. Computer Science" required />
          </label>
          <label className="field">
            <span>Email address <span className="required-mark">*</span></span>
            <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="student@college.edu" required />
          </label>
          <label className="field">
            <span>Phone</span>
            <input name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="Optional" />
          </label>
          <label className="field">
            <span>Semester</span>
            <input name="semester" value={form.semester} onChange={handleChange} placeholder="e.g. 3" />
          </label>
          <div className="form-actions">
            <p><span className="required-mark">*</span> Required fields</p>
            <button className="primary-button" type="submit" disabled={saving}>
              {saving ? "Saving…" : editingId ? "Save changes" : "Add student"}
            </button>
          </div>
        </form>
      </section>

      <section className="list-section" aria-labelledby="list-heading">
        <div className="section-heading list-heading">
          <div>
            <p className="section-index">02 / ENROLLMENT</p>
            <h2 id="list-heading">All students <span className="heading-count">({students.length})</span></h2>
          </div>
          <label className="search-field">
            <span className="visually-hidden">Search students</span>
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search name, roll no…" />
            <span className="search-icon" aria-hidden="true">⌕</span>
          </label>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th scope="col">Student</th>
                <th scope="col">Roll number</th>
                <th scope="col">Branch</th>
                <th scope="col">Contact</th>
                <th scope="col">Semester</th>
                <th scope="col"><span className="visually-hidden">Actions</span></th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td className="table-message" colSpan="6">Loading student records…</td></tr>
              ) : filteredStudents.length === 0 ? (
                <tr>
                  <td className="table-message" colSpan="6">
                    {students.length === 0 ? "No students yet. Add the first record above." : "No students match your search."}
                  </td>
                </tr>
              ) : filteredStudents.map((student) => (
                <tr key={student._id}>
                  <td className="student-name-cell">
                    <span className="student-name">{student.name}</span>
                    <span className="student-email">{student.email}</span>
                  </td>
                  <td className="roll-cell">{student.rollNumber}</td>
                  <td>{student.branch}</td>
                  <td>{student.phone || <span className="muted-value">Not provided</span>}</td>
                  <td>{student.semester || <span className="muted-value">—</span>}</td>
                  <td className="row-actions">
                    <button className="table-action" type="button" onClick={() => editStudent(student)} aria-label={`Edit ${student.name}`}>Edit</button>
                    <button className="table-action delete-action" type="button" onClick={() => deleteStudent(student)} disabled={deletingId === student._id} aria-label={`Delete ${student.name}`}>
                      {deletingId === student._id ? "Removing…" : "Delete"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="list-footer">Showing {filteredStudents.length} of {students.length} records</p>
      </section>
    </main>
  );
}
