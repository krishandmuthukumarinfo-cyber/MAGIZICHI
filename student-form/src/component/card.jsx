import React, { useState } from 'react'
import "./card.css"
function Card() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [number, setNumber] = useState("");
    const [gender, setGender] = useState("");
    const [course, setCourse] = useState("");
    const [address, setAddress] = useState("");


    function handleSumbit(e) {
        e.preventDefault();

        alert("Welcome " + name);
    }


    return (
        <>
            <div>
                <form className='student-form-container' onSubmit={handleSumbit}>
                    <h1 className='student-form-container-heading'>Student Form</h1>
                    <h2 className='student-form-container-heading2'>Let Your Children Bright</h2>

                    <label>Name</label>
                    <input type="text" placeholder='Student Name' required value={name} onChange={(e) => setName(e.target.value)} />

                    <label>Email</label>
                    <input type="email" placeholder='Student Email' required value={email} onChange={(e) => setEmail(e.target.value)} />

                    <label>Mobile Number</label>
                    <input type="number" placeholder='Student Number' required value={number} onChange={(e) => setNumber(e.target.value)} />

                    <label>Gender</label>

                    <div>
                        <label>
                            <input
                                type="radio"
                                name="gender"
                                value="Male"
                                checked={gender === "Male"}
                                onChange={(e) => setGender(e.target.value)}
                                required
                            />
                            Male
                        </label>

                        <label>
                            <input
                                type="radio"
                                name="gender"
                                value="Female"
                                checked={gender === "Female"}
                                onChange={(e) => setGender(e.target.value)}
                            />
                            Female
                        </label>

                        <label>
                            <input
                                type="radio"
                                name="gender"
                                value="Other"
                                checked={gender === "Other"}
                                onChange={(e) => setGender(e.target.value)}
                            />
                            Other
                        </label>
                    </div>


                    <label>Course</label>

                    <select
                        value={course}
                        onChange={(e) => setCourse(e.target.value)}
                        required
                    >
                        <option value="">Select Course</option>
                        <option value="Java Full Stack">Java Full Stack</option>
                        <option value="Python Full Stack">Python Full Stack</option>
                        <option value="MERN Stack">MERN Stack</option>
                        <option value="React JS">React JS</option>
                        <option value="Web Development">Web Development</option>
                    </select>

                    <label>Address</label>
                    <input type="text" placeholder='Student Address' required value={address} onChange={(e) => setAddress(e.target.value)} />


                    <button type="submit">
                        SUBMIT APPLICATION ✦
                    </button>
                </form>
            </div>
        </>
    )
}

export default Card
