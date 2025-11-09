import React, { useState, useEffect } from 'react'
import axios from 'axios'
import API_BASE_URL from '../config/api'
import './Projects.css'

const Projects = () => {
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
    return <div className="error">Failed to load projects</div>
  }

  return (
    <div className="projects">
      <section className="projects-hero">
        <div className="container">
          <h1 className="page-title">My Projects</h1>
          <p className="page-subtitle">A collection of my recent work and side projects</p>
        </div>
      </section>

      <section className="projects-content">
        <div className="container">
          <div className="projects-grid">
            {profile.projects.map((project, index) => (
              <div key={index} className="project-card-large">
                <div className="project-header">
                  <h3>{project.title}</h3>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-external-link"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                      <polyline points="15 3 21 3 21 9"></polyline>
                      <line x1="10" y1="14" x2="21" y2="3"></line>
                    </svg>
                  </a>
                </div>
                <p className="project-description">{project.description}</p>
                <div className="project-tech-stack">
                  <span className="tech-label">Tech Stack:</span>
                  <div className="tech-tags">
                    {project.tech.map((tech, i) => (
                      <span key={i} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                </div>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-button"
                >
                  View Project
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="github-section">
        <div className="container">
          <div className="github-card">
            <h2>Want to see more?</h2>
            <p>Check out my GitHub profile for more projects and contributions</p>
            <a
              href={profile.socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Visit GitHub
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Projects

