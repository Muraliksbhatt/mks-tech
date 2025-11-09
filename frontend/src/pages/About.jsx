import React, { useState, useEffect } from 'react'
import axios from 'axios'
import API_BASE_URL from '../config/api'
import './About.css'

const About = () => {
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/api/profile`)
        setProfile(response.data)
      } catch (error) {
        console.error('Error fetching profile:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchProfile()
  }, [])

  if (loading) {
    return <div className="loading">Loading...</div>
  }

  if (!profile) {
    return <div className="error">Failed to load profile</div>
  }

  return (
    <div className="about">
      <section className="about-hero">
        <div className="container">
          <h1 className="page-title">About Me</h1>
          <p className="page-subtitle">Get to know more about my journey and expertise</p>
        </div>
      </section>

      <section className="about-content">
        <div className="container">
          <div className="about-grid">
            <div className="about-text">
              <h2>Hello, I'm {profile.name}</h2>
              <p className="bio">{profile.bio}</p>
              <p>
                I'm a passionate full-stack developer with a strong foundation in modern web technologies.
                I enjoy building scalable applications, solving complex problems, and continuously learning
                new technologies to stay at the forefront of software development.
              </p>
              <p>
                My approach to development combines technical expertise with creative problem-solving,
                ensuring that every project I work on is both functional and user-friendly.
              </p>
            </div>

            <div className="about-stats">
              <div className="stat-card">
                <h3>5+</h3>
                <p>Years Experience</p>
              </div>
              <div className="stat-card">
                <h3>50+</h3>
                <p>Projects Completed</p>
              </div>
              <div className="stat-card">
                <h3>20+</h3>
                <p>Technologies</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="skills-section">
        <div className="container">
          <h2 className="section-title">Skills & Technologies</h2>
          <div className="skills-container">
            {profile.skills.map((skill, index) => (
              <div key={index} className="skill-item">
                {skill}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="experience-section">
        <div className="container">
          <h2 className="section-title">Experience</h2>
          <div className="timeline">
            {profile.experience.map((exp, index) => (
              <div key={index} className="timeline-item">
                <div className="timeline-marker"></div>
                <div className="timeline-content">
                  <h3>{exp.role}</h3>
                  <h4>{exp.company}</h4>
                  <span className="timeline-period">{exp.period}</span>
                  <p>{exp.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="education-section">
        <div className="container">
          <h2 className="section-title">Education</h2>
          <div className="education-list">
            {profile.education.map((edu, index) => (
              <div key={index} className="education-item">
                <h3>{edu.degree}</h3>
                <h4>{edu.institution}</h4>
                <span>{edu.period}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default About

