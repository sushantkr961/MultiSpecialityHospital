"use client";
import React, { useState } from "react";
import EditPatientForm from "./EditPatientForm";

const EditPatient = () => {
  const [formValues, setFormValues] = useState({
    firstName: "",
    lastName: "",
    username: "",
    mobile: "",
    email: "",
    password: "",
    passwordConfirmation: "",
    dob: "",
    gender: "",
    education: "",
    designation: "",
    department: "",
    address: "",
    city: "",
    country: "",
    state: "",
    postalCode: "",
    biography: "",
    avatar: "",
    status: "",
  });

  const formFields = [
    { label: "First Name", id: "firstName", name: "firstName", type: "text" },
    { label: "Last Name", id: "lastName", name: "lastName", type: "text" },
    { label: "Username", id: "username", name: "username", type: "text" },
    { label: "Mobile", id: "mobile", name: "mobile", type: "text" },
    { label: "Email", id: "email", name: "email", type: "email" },
    { label: "Password", id: "password", name: "password", type: "password" },
    {
      label: "Confirm Password",
      id: "passwordConfirmation",
      name: "passwordConfirmation",
      type: "password",
    },
    {
      label: "Date Of Birth",
      id: "dob",
      name: "dob",
      type: "date", // date input type
    },
    {
      label: "Gender",
      id: "gender",
      name: "gender",
      type: "radio",
      options: [
        { label: "Male", value: "male" },
        { label: "Female", value: "female" },
      ],
    },
    { label: "Education", id: "education", name: "education", type: "text" },
    {
      label: "Designation",
      id: "designation",
      name: "designation",
      type: "text",
    },
    {
      label: "Department",
      id: "department",
      name: "department",
      type: "dropdown",
      options: [
        { label: "Select Department", value: "" },
        { label: "Cardiology", value: "cardiology" },
        { label: "Neurology", value: "neurology" },
        { label: "Pediatrics", value: "pediatrics" },
        // Add more departments as necessary
      ],
    },
    { label: "Address", id: "address", name: "address", type: "text" },
    { label: "City", id: "city", name: "city", type: "text" },
    {
      label: "Country",
      id: "country",
      name: "country",
      type: "dropdown",
      options: [
        { label: "Select Country", value: "" },
        { label: "USA", value: "usa" },
        { label: "India", value: "india" },
        { label: "UK", value: "uk" },
        // Add more countries as necessary
      ],
    },
    { label: "State/Province", id: "state", name: "state", type: "text" },
    {
      label: "Postal Code",
      id: "postalCode",
      name: "postalCode",
      type: "text",
    },
    {
      label: "Short Biography",
      id: "biography",
      name: "biography",
      type: "textarea",
    },
    {
      label: "Avatar",
      id: "avatar",
      name: "avatar",
      type: "file", // file input type for uploading avatar
    },
    {
      label: "Status",
      id: "status",
      name: "status",
      type: "radio",
      options: [
        { label: "Active", value: "active" },
        { label: "In Active", value: "inactive" },
      ],
    },
  ];

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormValues({
      ...formValues,
      [name]: value,
    });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formValues); // Log form values to the console
  };

  return (
    <section className="max-w-full p-6 mx-auto bg-white dark:bg-gray-800">
      <h2 className="text-lg font-semibold text-gray-700 capitalize dark:text-white">
        Edit Patient
      </h2>
      <EditPatientForm
        formFields={formFields}
        formValues={formValues}
        handleInputChange={handleInputChange}
        handleSubmit={handleSubmit}
      />
    </section>
  );
};

export default EditPatient;
