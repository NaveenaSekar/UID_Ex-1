import React, { useState } from 'react';

const fields = [
  { label: 'Student Name', name: 'studentName', type: 'text' },
  { label: 'Roll No', name: 'rollNo', type: 'text' },
  { label: 'Email ID', name: 'email', type: 'email' },
  { label: 'Phone Number', name: 'phone', type: 'tel' },
];

const StudentRegistrationForm = () => {
  const [formData, setFormData] = useState({
    studentName: '',
    rollNo: '',
    email: '',
    phone: '',
  });
  const [submitted, setSubmitted] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(formData);
  };

  return (
    <div style={{ margin: '2rem auto', maxWidth: 400 }}>
      <h3>Student Registration Form</h3>
      <form onSubmit={handleSubmit}>
        {fields.map((field) => (
          <div key={field.name} style={{ marginBottom: '1rem' }}>
            <label>
              {field.label}:<br />
              <input
                type={field.type}
                name={field.name}
                value={formData[field.name]}
                onChange={handleChange}
                required
                style={{ width: '100%', padding: '0.5rem' }}
              />
            </label>
          </div>
        ))}
        <button type="submit" style={{ padding: '0.5rem 1rem' }}>Register</button>
      </form>
      {submitted && (
        <div style={{ marginTop: '2rem', background: '#f0f0f0', padding: '1rem', borderRadius: 8 }}>
          <h4>Registration Details:</h4>
          <ul>
            <li><strong>Student Name:</strong> {submitted.studentName}</li>
            <li><strong>Roll No:</strong> {submitted.rollNo}</li>
            <li><strong>Email ID:</strong> {submitted.email}</li>
            <li><strong>Phone Number:</strong> {submitted.phone}</li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default StudentRegistrationForm; 