# MKS Tech Portfolio

Personal portfolio website for Muralik SB - Full Stack Developer

**Domain:** [mks-tech.net](https://mks-tech.net)

## 🚀 Features

- **Modern UI/UX**: Beautiful, responsive design with smooth animations
- **Backend API**: Node.js/Express server with profile and contact endpoints
- **React Frontend**: Fast, modern React application built with Vite
- **Contact Form**: Working contact form with email integration
- **Responsive Design**: Mobile-first approach, works on all devices

## 📁 Project Structure

```
mks-tech-portfolio/
├── backend/          # Node.js/Express API
│   ├── server.js     # Main server file
│   └── package.json  # Backend dependencies
├── frontend/         # React application
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── pages/       # Page components
│   │   └── App.jsx      # Main app component
│   └── package.json     # Frontend dependencies
└── README.md
```

## 🛠️ Tech Stack

### Backend
- Node.js
- Express.js
- Nodemailer (for email functionality)
- CORS
- dotenv

### Frontend
- React 18
- React Router DOM
- Vite
- Axios
- CSS3 (Custom styling)

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:

```env
PORT=5000
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
NODE_ENV=development
```

### Frontend Setup

```bash
cd frontend
npm install
```

## 🚀 Running the Application

### Development Mode

**Backend:**
```bash
cd backend
npm run dev
```
Server will run on `http://localhost:5000`

**Frontend:**
```bash
cd frontend
npm run dev
```
Application will run on `http://localhost:3000`

### Production Build

**Backend:**
```bash
cd backend
npm start
```

**Frontend:**
```bash
cd frontend
npm run build
npm run preview
```

## 🌐 API Endpoints

### GET `/api/profile`
Returns profile information including:
- Personal details
- Skills
- Experience
- Education
- Projects
- Social links

### POST `/api/contact`
Submit contact form
- **Body:** `{ name, email, subject, message }`
- **Response:** `{ success: boolean, message: string }`

### GET `/api/health`
Health check endpoint

## 🎨 Pages

- **Home**: Hero section, skills preview, featured projects
- **About**: Detailed information about skills, experience, and education
- **Projects**: Complete project portfolio
- **Contact**: Contact form and social links

## 🔧 Configuration for mks-tech.net

### Domain Setup

1. **Backend**: Update CORS settings in `server.js` to allow requests from `https://mks-tech.net`
2. **Frontend**: Update API base URL in frontend components to point to your production backend
3. **Environment Variables**: Set production environment variables on your hosting platform

### Deployment

#### Backend Deployment (e.g., Heroku, Railway, Render)
- Set environment variables in your hosting platform
- Ensure PORT is configured correctly
- Configure SMTP settings for email functionality

#### Frontend Deployment (e.g., Vercel, Netlify)
- Build the frontend: `npm run build`
- Deploy the `dist` folder
- Configure environment variables if needed

## 📝 Customization

### Update Profile Data
Edit `backend/server.js` to update:
- Personal information
- Skills
- Experience
- Education
- Projects
- Social links

### Styling
All styles are in CSS files within each component/page directory. Main color scheme uses `#00d4ff` (cyan) as the primary accent color.

## 📄 License

MIT License

## 👤 Author

**Muralik SB**
- GitHub: [@Muraliksbhatt](https://github.com/Muraliksbhatt)
- Website: [mks-tech.net](https://mks-tech.net)

---

Built with ❤️ using React and Node.js

