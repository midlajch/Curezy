
CREATE DATABASE curezy;

USE curezy;

CREATE TABLE patient (
    id INT AUTO_INCREMENT PRIMARY KEY,
    fullName VARCHAR(191) NOT NULL,
    email VARCHAR(191) NOT NULL UNIQUE,
    phone VARCHAR(191) NOT NULL,
    address varchar(191)
    password VARCHAR(191) NOT NULL,
    age INT NOT NULL,
    gender VARCHAR(191) NOT NULL,
    emergencyContactName VARCHAR(191) NOT NULL,
    emergencyContactPhone VARCHAR(191) NOT NULL,
    insuranceProvider VARCHAR(191),
    insurancePolicyNumber VARCHAR(191),
    allergies VARCHAR(191),
    medications VARCHAR(191),
    bloodGroup VARCHAR(191) NOT NULL,
    country VARCHAR(191) NOT NULL,
    profileImage VARCHAR(191),
    createdAt DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3)
);


CREATE TABLE doctor (
    id INT AUTO_INCREMENT PRIMARY KEY,
    fullName VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    phone VARCHAR(20) NOT NULL,
    password VARCHAR(255) NOT NULL,
    address VARCHAR(255) NOT NULL,
    dateOfBirth DATE NOT NULL,
    gender VARCHAR(10) NOT NULL,
    qualification VARCHAR(255) NOT NULL,
    specialization VARCHAR(255) NOT NULL,
    workExperience VARCHAR(255) NOT NULL,
    certificateProof VARCHAR(512),  -- Store file path or URL
    profileImage VARCHAR(512),      -- Store file path or URL
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE appointments (
  id INT AUTO_INCREMENT PRIMARY KEY,  -- Unique ID for the appointment
  doctor_id INT NOT NULL,             -- Foreign Key linking to the doctor table
  patient_id INT NOT NULL,            -- Foreign Key linking to the patient table
  appointment_date VARCHAR(255) NOT NULL, -- Date and time for the appointment
  status ENUM('pending', 'confirmed', 'cancelled', 'completed') DEFAULT 'pending',  -- Status of the appointment
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,  -- Timestamp when the appointment was created
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, -- Timestamp for last update
  FOREIGN KEY (doctor_id) REFERENCES doctor(id),  -- Link doctor ID from the doctors table
  FOREIGN KEY (patient_id) REFERENCES patient(id)  -- Link patient ID from the patients table
);

CREATE TABLE timings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  doctor_id INT NOT NULL,
  daysAvailable VARCHAR(255),
  timeAvailable VARCHAR(255),
);

CREATE TABLE feedback (
  id INT AUTO_INCREMENT PRIMARY KEY,
  appointment_id INT NOT NULL, 
  doctor_id INT NOT NULL,
  patientName VARCHAR(255),
  feedback TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

