import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import API_BASE_URL from '../config/api'
import './Home.css'

const Home = () => {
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
    <div className="home">
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1 className="hero-title">
                Hi, I'm <span className="highlight">{profile.name}</span>
              </h1>
              <h2 className="hero-subtitle">{profile.title}</h2>
              <p className="hero-description">{profile.bio}</p>
              <div className="hero-buttons">
                <Link to="/projects" className="btn btn-primary">
                  View My Work
                </Link>
                <Link to="/contact" className="btn btn-secondary">
                  Get In Touch
                </Link>
              </div>
            </div>
            <div className="hero-image">
              <div className="code-block">
                <div className="code-header">
                  <span className="code-dot"></span>
                  <span className="code-dot"></span>
                  <span className="code-dot"></span>
                </div>
                <div className="code-content">
                  <span className="code-keyword">const</span>{' '}
                  <span className="code-variable">developer</span> = {'{'}
                  <br />
                  &nbsp;&nbsp;<span className="code-property">name</span>:{' '}
                  <span className="code-string">'{profile.name}'</span>,
                  <br />
                  &nbsp;&nbsp;<span className="code-property">skills</span>:{' '}
                  <span className="code-array">[...tech]</span>,
                  <br />
                  &nbsp;&nbsp;<span className="code-property">passion</span>:{' '}
                  <span className="code-string">'coding'</span>
                  <br />
                  {'}'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="skills-preview">
        <div className="container">
          <h2 className="section-title">Technologies I Work With</h2>
          <div className="skills-grid">
            {profile.skills.slice(0, 8).map((skill, index) => (
              <div key={index} className="skill-card">
                {skill}
              </div>
            ))}
          </div>
          <Link to="/about" className="view-more">
            View All Skills →
          </Link>
        </div>
      </section>

      <section className="projects-preview">
        <div className="container">
          <h2 className="section-title">Featured Projects</h2>
          <div className="projects-grid">
            {profile.projects.slice(0, 3).map((project, index) => (
              <div key={index} className="project-card">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tech">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="tech-tag">{tech}</span>
                  ))}
                </div>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  View Project →
                </a>
              </div>
            ))}
          </div>
          <Link to="/projects" className="view-more">
            View All Projects →
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home

