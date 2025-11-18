const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
const corsOptions = {
  origin: [
    'http://localhost:3000',
    'http://localhost:3001',
    'https://mks-tech.net',
    'https://www.mks-tech.net'
  ],
  credentials: true
};
app.use(cors(corsOptions));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Profile data
const profileData = {
  name: "Muralik SB",
  title: "Full Stack Developer & Technology Enthusiast",
  email: "contact@mks-tech.net",
  location: "India",
  // Add your profile image URL here (can be local path like '/images/profile.jpg' or external URL)
  profileImage: "", // Example: "/images/profile.jpg" or "https://example.com/profile.jpg"
  bio: "Passionate full-stack developer with expertise in modern web technologies. I love building scalable applications and solving complex problems.",
  skills: [
    "JavaScript", "TypeScript", "React", "Node.js", "Express",
    "MongoDB", "PostgreSQL", "AWS", "Docker", "Git", "REST APIs",
    "GraphQL", "Next.js", "Python", "Java"
  ],
  experience: [
    {
      company: "Tech Company",
      role: "Senior Full Stack Developer",
      period: "2022 - Present",
      description: "Leading development of scalable web applications using React and Node.js"
    },
    {
      company: "Startup Inc",
      role: "Full Stack Developer",
      period: "2020 - 2022",
      description: "Developed and maintained multiple client projects using modern JavaScript frameworks"
    }
  ],
  education: [
    {
      institution: "University",
      degree: "Bachelor of Science in Computer Science",
      period: "2016 - 2020"
    }
  ],
  projects: [
    {
      title: "E-Commerce Platform",
      description: "Full-stack e-commerce solution with payment integration",
      tech: ["React", "Node.js", "MongoDB", "Stripe"],
      link: "https://github.com/Muraliksbhatt"
    },
    {
      title: "Real Estate Application",
      description: "Property listing and management system",
      tech: ["Next.js", "TypeScript", "PostgreSQL"],
      link: "https://github.com/Muraliksbhatt"
    },
    {
      title: "API Gateway Service",
      description: "Microservices architecture with API gateway",
      tech: ["Node.js", "Docker", "AWS"],
      link: "https://github.com/Muraliksbhatt"
    }
  ],
  socialLinks: {
    github: "https://github.com/Muraliksbhatt",
    linkedin: "https://linkedin.com/in/muraliksb",
    twitter: "https://twitter.com/muraliksb"
  }
};

// Routes

// Get profile
app.get('/api/profile', (req, res) => {
  res.json(profileData);
});

// Contact form submission
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    // Validate input
    if (!name || !email || !message) {
      return res.status(400).json({ 
        success: false, 
        message: 'Please fill in all required fields' 
      });
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Please provide a valid email address' 
      });
    }

    // Configure nodemailer (using environment variables)
    // For production, set these in .env file
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: process.env.SMTP_PORT || 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER || 'your-email@gmail.com',
        pass: process.env.SMTP_PASS || 'your-app-password'
      }
    });

    // Email content
    const mailOptions = {
      from: email,
      to: profileData.email,
      subject: subject || `Contact Form Submission from ${name}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Subject:</strong> ${subject || 'No subject'}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `
    };

    // Send email (commented out for now - configure SMTP in production)
    // await transporter.sendMail(mailOptions);

    // For now, just log and return success
    console.log('Contact form submission:', { name, email, subject, message });

    res.json({ 
      success: true, 
      message: 'Thank you for your message! I will get back to you soon.' 
    });

  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to send message. Please try again later.' 
    });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'MKS Tech API is running' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`API available at http://localhost:${PORT}/api`);
});

