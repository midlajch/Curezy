import { NextResponse } from "next/server";
import { conn } from "@/app/api/Database/connect"; // Adjust the path if needed.
import path from 'path';
import { writeFile } from "fs/promises";
import { hash } from 'bcryptjs'; // Import the hash function

export async function POST(request) {
    try {
        const data = await request.formData();
        const fullName = data.get("fullName");
        const email = data.get("email");
        const phone = data.get("phone");
        const password = data.get("password");
        const address = data.get("address");
        const dob = data.get("dob");
        const gender = data.get("gender");
        const qualification = data.get("qualification");
        const specialization = data.get("specialization");
        const experience = data.get("experience");
        const profileImageFile = data.get("profileImage");
        const certificateFile = data.get("certificate");

        let profileImagePath = "";
        let certificatePath = "";

        // Server-side validation - crucial for security and data integrity
        if (!fullName || !email || !phone || !password || !address || !dob || !gender || !qualification || !specialization || !experience) {
            return NextResponse.json({ message: "All fields are required!" }, { status: 400 });
        }

        if (!email.includes("@")) {
            return NextResponse.json({ message: "Invalid email address." }, { status: 400 });
        }


        // Upload Profile Image
        if (profileImageFile && profileImageFile.size > 0) {
            const bytes = await profileImageFile.arrayBuffer();
            const buffer = Buffer.from(bytes);
            const ext = path.extname(profileImageFile.name);
            const newProfileImageName = `profile_${email}${ext}`; // Use email in filename
            // Store in the public directory
            const profileImageFullPath = path.join(process.cwd(), "public", "DocImage", newProfileImageName);

            try {
                await writeFile(profileImageFullPath, buffer);
                profileImagePath = `${newProfileImageName}`; // Store the relative path
            } catch (error) {
                console.error("Error saving profile image:", error);
                return NextResponse.json({ message: "Failed to save profile image." }, { status: 500 });
            }

        }

        // Upload Certificate
        if (certificateFile && certificateFile.size > 0) {
            const bytes = await certificateFile.arrayBuffer();
            const buffer = Buffer.from(bytes);
            const ext = path.extname(certificateFile.name);
            const newCertificateName = `cert_${email}${ext}`; // Use email in filename
            // Store in the public directory
            const certificateFullPath = path.join(process.cwd(), "public", "DocCerti", newCertificateName);
            try {
                await writeFile(certificateFullPath, buffer);
                certificatePath = `/DocCerti/${newCertificateName}`; // Store relative path
            } catch (error) {
                console.error("Error saving certificate:", error);
                return NextResponse.json({ message: "Failed to save certificate." }, { status: 500 });
            }
        }

        // Hash the password
        const hashedPassword = await hash(password, 10);

        // Insert into Database
        const query = `
        INSERT INTO doctor (fullName, email, phone, password, address, dateOfBirth, gender, qualification, specialization, workExperience, certificateProof, profileImage)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
        const values = [
            fullName,
            email,
            phone,
            hashedPassword,
            address,
            dob,
            gender,
            qualification,
            specialization,
            experience,
            certificatePath,
            profileImagePath,
        ];

        try {
            const [result] = await conn.execute(query, values);
             if (result.affectedRows === 0) {
                return NextResponse.json({ message: "Failed to register doctor." }, { status: 500 });
            }
        } catch (dbError) {
            console.error("Database error:", dbError);
            return NextResponse.json({ message: "Database error: " + dbError.message }, { status: 500 }); // Include the error message for debugging
        }

        return NextResponse.json({ message: "Doctor Registered Successfully!" }, { status: 200 });
    } catch (error) {
        console.error("Unexpected error:", error);
        return NextResponse.json({ message: "Something Went Wrong! " + error.message }, { status: 500 }); // Include error message
    } 
    finally {
      if (conn) {
        try {
          await conn.end(); // Properly close the connection
        } catch (err) {
          console.error("Error closing database connection:", err);
        }
      }
    }
}

