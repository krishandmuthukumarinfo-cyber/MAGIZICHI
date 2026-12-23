import React from 'react'
import "./profile.css"

function Profile() {
    return (
        <div className='profile-container'>

            <div className='profile-imgContainer'>
                <img className='profile-img' src="C:\React Prac\Profile-card\body2.png" alt="My Img"/>
            </div>

            <div className='profile-content'>
                <h1 className='profile-name'>M KRISHAND</h1>

                <p className='profile-skill'>
                    Multi Language FullStack Developer
                </p>

                <p className='profile-para'>
                    I am a multi language full stack developer.
                    I know how to develop software solutions
                    for businesses. I think like an entrepreneur,
                    understand business logic, and can manage a team.
                </p>

                <button className='profile-btn'>
                    Follow me
                </button>
            </div>

        </div>
    )
}

export default Profile