# Deployment Guide

## Pushing to GitHub

The repository has been initialized and committed locally. To push to GitHub, you need to authenticate:

### Option 1: Using HTTPS (with Personal Access Token)

1. Generate a Personal Access Token on GitHub:
   - Go to GitHub Settings → Developer settings → Personal access tokens → Tokens (classic)
   - Generate new token with `repo` permissions
   - Copy the token

2. Push using the token:
   ```bash
   git push -u origin main
   ```
   When prompted:
   - Username: `Muraliksbhatt`
   - Password: `[paste your personal access token]`

### Option 2: Using SSH

1. Set up SSH key (if not already done):
   ```bash
   ssh-keygen -t ed25519 -C "your_email@example.com"
   ```

2. Add SSH key to GitHub:
   - Copy public key: `cat ~/.ssh/id_ed25519.pub`
   - Add to GitHub: Settings → SSH and GPG keys → New SSH key

3. Change remote URL:
   ```bash
   git remote set-url origin git@github.com:Muraliksbhatt/mks-tech.git
   ```

4. Push:
   ```bash
   git push -u origin main
   ```

## Domain Configuration (mks-tech.net)

### Backend Deployment

1. **Choose a hosting platform** (Heroku, Railway, Render, etc.)

2. **Set environment variables:**
   ```
   PORT=5000
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=your-app-password
   NODE_ENV=production
   ```

3. **Update CORS** in `backend/server.js` if needed for your backend URL

4. **Deploy backend** and note the API URL (e.g., `https://api.mks-tech.net`)

### Frontend Deployment

1. **Build the frontend:**
   ```bash
   cd frontend
   npm run build
   ```

2. **Set environment variable** (if using Vercel/Netlify):
   ```
   VITE_API_URL=https://api.mks-tech.net
   ```

3. **Deploy to hosting platform:**
   - **Vercel**: Connect GitHub repo, set build command: `cd frontend && npm run build`, output directory: `frontend/dist`
   - **Netlify**: Similar setup
   - **GitHub Pages**: Requires additional configuration

4. **Configure custom domain:**
   - Add `mks-tech.net` in your hosting platform's domain settings
   - Update DNS records as instructed by your hosting provider

## DNS Configuration

For `mks-tech.net`:

1. **A Record** (for root domain):
   - Type: A
   - Name: @
   - Value: [Your hosting IP]

2. **CNAME Record** (for www):
   - Type: CNAME
   - Name: www
   - Value: [Your hosting URL]

3. **CNAME Record** (for API subdomain, if using):
   - Type: CNAME
   - Name: api
   - Value: [Your backend hosting URL]

## Post-Deployment Checklist

- [ ] Backend is accessible and health check works
- [ ] Frontend is accessible at mks-tech.net
- [ ] API calls from frontend work correctly
- [ ] Contact form sends emails successfully
- [ ] All pages load correctly
- [ ] Mobile responsiveness works
- [ ] SSL certificate is active (HTTPS)

## Troubleshooting

### CORS Issues
- Ensure backend CORS includes your production frontend URL
- Check that API calls use the correct base URL

### Contact Form Not Working
- Verify SMTP credentials are correct
- Check backend logs for errors
- Ensure email service allows the connection

### Build Errors
- Ensure all dependencies are installed
- Check Node.js version compatibility
- Review build logs for specific errors

