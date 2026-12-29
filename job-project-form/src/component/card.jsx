import React, { useState } from 'react';
import './card.css';

function Card() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [number, setNumber] = useState("");
    const [qualification, setQualification] = useState("");
    const [skills, setSkills] = useState("");
    const [experience, setExperience] = useState("");

    const [submitted, setSubmitted] = useState(false);

    function handleSubmit(e) {

        e.preventDefault();

        setSubmitted(true);
    }

    return (
        <>
            <div className="student-form-container">

                <h1 className="student-form-container-heading">
                    Job Application
                </h1>

                <h2 className="student-form-container-heading2">
                    Build Your Career With Us
                </h2>

                <form onSubmit={handleSubmit}>

                    {/* Name */}

                    <label>Name</label>

                    <input
                        type="text"
                        placeholder="Enter Your Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />

                    {/* Email */}

                    <label>Email</label>

                    <input
                        type="email"
                        placeholder="Enter Your Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    {/* Mobile Number */}

                    <label>Mobile Number</label>

                    <input
                        type="tel"
                        placeholder="Enter Your Mobile Number"
                        value={number}
                        onChange={(e) => setNumber(e.target.value)}
                        pattern="[0-9]{10}"
                        title="Enter a valid 10-digit mobile number"
                        required
                    />

                    {/* Qualification */}

                    <label>Qualification</label>

                    <select
                        value={qualification}
                        onChange={(e) => setQualification(e.target.value)}
                        required
                    >
                        <option value="">Select Qualification</option>
                        <option value="10th">10th</option>
                        <option value="12th">12th</option>
                        <option value="Diploma">Diploma</option>
                        <option value="UG">Undergraduate (UG)</option>
                        <option value="PG">Postgraduate (PG)</option>
                        <option value="Other">Other</option>
                    </select>

                    {/* Skills */}

                    <label>Skills</label>

                    <input
                        type="text"
                        placeholder="Enter Your Skills"
                        value={skills}
                        onChange={(e) => setSkills(e.target.value)}
                        required
                    />

                    {/* Experience */}

                    <label>Experience</label>

                    <select
                        value={experience}
                        onChange={(e) => setExperience(e.target.value)}
                        required
                    >
                        <option value="">Select Experience</option>
                        <option value="Fresher">Fresher</option>
                        <option value="1 Year">1 Year</option>
                        <option value="2 Years">2 Years</option>
                        <option value="3 Years">3 Years</option>
                        <option value="4+ Years">4+ Years</option>
                    </select>

                    {/* Submit Button */}

                    <button type="submit">
                        SUBMIT APPLICATION ✦
                    </button>

                </form>

                {/* Submitted Details */}

                {submitted && (

                    <div className="submitted-details">

                        <h2>Application Submitted Successfully!</h2>

                        <p><strong>Name:</strong> {name}</p>

                        <p><strong>Email:</strong> {email}</p>

                        <p><strong>Mobile Number:</strong> {number}</p>

                        <p><strong>Qualification:</strong> {qualification}</p>

                        <p><strong>Skills:</strong> {skills}</p>

                        <p><strong>Experience:</strong> {experience}</p>

                    </div>

                )}

            </div>
        </>
    );
}

export default Card;
