import React from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import {
  TextField, Button, FormControl, InputLabel, Select, MenuItem,
  FormControlLabel, Switch, Typography, Box
} from '@mui/material';
import { Link, useOutletContext } from 'react-router';
import { Card, Navbar, Nav, Container } from 'react-bootstrap';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaPaperPlane, FaArrowLeft, FaHome, FaSeedling } from 'react-icons/fa';
import "./Contact.css"


const programOptions = [
  { value: 0, label: 'Please select' },
  { value: 1, label: 'Software Engineering' },
  { value: 2, label: 'Information System' },
  { value: 3, label: 'Information Assurance' },
  { value: 4, label: 'Internet of Things' },
  { value: 5, label: 'Artificial Intelligence' },
  { value: 6, label: 'Digital Art & Design' },
];

export default function Contact() {
  const {theme} = useOutletContext();
  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      phone: "",
      program: 0,
      message: "",
      agree: false
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Required.").min(2, "Must be 2 characters or more"),
      email: Yup.string().required("Required.").email("Invalid email"),
      phone: Yup.number().typeError("Please enter a valid number"),
      program: Yup.number().min(1, "Please select a program."),
      message: Yup.string().required("Required.").min(10, "Must be 10 characters or more"),
      agree: Yup.boolean().oneOf([true], "The terms and conditions must be accepted.")
    }),
    onSubmit: (values) => {
      alert(JSON.stringify(values, null, 2));
    }
  });

  return (
    <>
      <div className={`container py-5 mt-5 contact-page ${theme}`}>
        <div className="mb-4">
          <Link to="/" className="text-decoration-none">
            <Button variant="outline-secondary" size="sm">
              <FaArrowLeft className="me-2" />
              Back to Collection
            </Button>
          </Link>
        </div>

        <div className="text-center mb-5">
          <h1 className="display-4 mb-3">Contact Us</h1>
          <p className="lead text-muted">
            Get in touch with us for any questions about our orchid collection
          </p>
        </div>

        <Box sx={{ maxWidth: 500, mx: "auto", mt: 4, p: 3, border: "1px solid #eee", borderRadius: 2, background: "#fff" }}>
          <form onSubmit={formik.handleSubmit}>
            <TextField
              fullWidth
              label="Name"
              name="name"
              margin="normal"
              value={formik.values.name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.name && Boolean(formik.errors.name)}
            />
            {formik.touched.name && formik.errors.name && (
              <Typography variant="caption" color="red">{formik.errors.name}</Typography>
            )}

            <TextField
              fullWidth
              label="Email"
              name="email"
              margin="normal"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.email && Boolean(formik.errors.email)}
            />
            {formik.touched.email && formik.errors.email && (
              <Typography variant="caption" color="red">{formik.errors.email}</Typography>
            )}

            <TextField
              fullWidth
              label="Phone"
              name="phone"
              margin="normal"
              value={formik.values.phone}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.phone && Boolean(formik.errors.phone)}
            />
            {formik.touched.phone && formik.errors.phone && (
              <Typography variant="caption" color="red">{formik.errors.phone}</Typography>
            )}

            <FormControl fullWidth margin="normal">
              <InputLabel id="program-label">Program of Study</InputLabel>
              <Select
                labelId="program-label"
                id="program"
                name="program"
                value={formik.values.program}
                label="Program of Study"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.program && Boolean(formik.errors.program)}
              >
                {programOptions.map(option => (
                  <MenuItem key={option.value} value={option.value}>{option.label}</MenuItem>
                ))}
              </Select>
            </FormControl>
            {formik.touched.program && formik.errors.program && (
              <Typography variant="caption" color="red">{formik.errors.program}</Typography>
            )}

            <TextField
              fullWidth
              label="Message"
              name="message"
              margin="normal"
              multiline
              rows={4}
              value={formik.values.message}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.message && Boolean(formik.errors.message)}
            />
            {formik.touched.message && formik.errors.message && (
              <Typography variant="caption" color="red">{formik.errors.message}</Typography>
            )}

            <FormControlLabel
              control={
                <Switch
                  name="agree"
                  checked={formik.values.agree}
                  onChange={formik.handleChange}
                  color="primary"
                />
              }
              label="Agree to terms and conditions."
            />
            {formik.touched.agree && formik.errors.agree && (
              <Typography variant="caption" color="red">{formik.errors.agree}</Typography>
            )}

            <Button
              fullWidth
              type="submit"
              variant="contained"
              color="primary"
              sx={{ mt: 2 }}
            >
              SEND
            </Button>
          </form>
        </Box>
      </div>
    </>
  );
}