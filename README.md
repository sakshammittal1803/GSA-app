# 🎓 GSA Master - Abacus Mental Math Training Platform

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D14.0.0-brightgreen.svg)
![License](https://img.shields.io/badge/license-Private-red.svg)

A comprehensive web-based platform for teaching and practicing mental math using the Soroban (Japanese abacus) method.

---

## ✨ Features

### 🎯 Core Functionality
- **Practice Mode** - Interactive abacus training with real-time feedback
- **Test Mode** - Timed assessments with performance tracking
- **Brain Games** - Engaging mental math games
- **Sample Papers** - Downloadable practice materials
- **Video Library** - Educational video content with multi-language support
- **Leaderboard** - Student rankings and achievements

### 👥 User Management
- **Multi-role System** - Operator, Teacher, and Student roles
- **Granular Permissions** - Customizable access control
- **User Analytics** - Progress tracking and performance reports
- **Multi-device Support** - Configurable device access

### 📱 Responsive Design
- **Mobile-First** - Optimized for smartphones and tablets
- **Touch-Friendly** - Large buttons and intuitive gestures
- **Hamburger Menu** - Clean mobile navigation
- **Adaptive Layout** - Seamless desktop/mobile experience

### 🌍 Internationalization
- **Multi-language Support** - English and Romanian (extensible)
- **Dynamic Translation** - Client-side language switching
- **Localized Content** - Translated UI and messages

---

## 🚀 Quick Start

### Prerequisites

- Node.js 14.0.0 or higher
- npm 6.0.0 or higher

### Installation

```bash
# Clone the repository
git clone https://github.com/your-org/gsa-master.git
cd gsa-master

# Install dependencies (if any)
npm install

# Start the server
npm start
```

The application will be available at:
- http://localhost:8000
- http://127.0.0.1:8000

### Default Login

```
Email: gsaeducationalcouncil@gmail.com
Password: 9818012958aRch@
```

**⚠️ IMPORTANT: Change these credentials immediately after first login!**

---

## 📁 Project Structure

```
gsa-master/
├── server.js                 # Main server file
├── gsamaster.html           # Main application page
├── login.html               # Login page
├── index.html               # Landing page
├── style.css                # Main styles
├── responsive.css           # Mobile responsive styles
├── responsive.js            # Mobile functionality
├── auth-system.js           # Authentication logic
├── auth-storage-indexeddb.js # Client-side storage
├── i18n.js                  # Internationalization (server)
├── client-i18n.js           # Internationalization (client)
├── translations.js          # Translation utilities
├── soroban-shared.js        # Soroban/abacus logic
├── soroban-source-service.js # Soroban data service
├── public-share.js          # Public sharing functionality
├── data/                    # Application data
│   ├── store.json          # User and session data
│   ├── video-library.json  # Video metadata
│   └── video-library/      # Video files
│       ├── uploaded/       # User-uploaded videos
│       ├── dubbed/         # Dubbed videos
│       └── dubbed-backup/  # Backup dubbed videos
├── locales/                 # Translation files
│   ├── en.json             # English translations
│   └── ro.json             # Romanian translations
├── assets/                  # Static assets
│   ├── logo.png            # Application logo
│   └── audio/              # Audio files
├── tools/                   # Utility scripts
└── docs/                    # Documentation
```

---

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
# Server
PORT=8000
NODE_ENV=production

# Security
SESSION_SECRET=your-secret-key-here

# Application
APP_URL=https://your-domain.com
```

See `.env.example` for all available options.

---

## 📱 Mobile Features

### Responsive Navigation
- **Hamburger Menu** - Collapsible sidebar on mobile
- **Touch Optimized** - 44px minimum touch targets
- **Adaptive Layout** - Content-first mobile design
- **Hidden Top Nav** - Maximizes screen space on mobile

### Breakpoints
- **Mobile:** ≤768px
- **Tablet:** 769px - 1024px
- **Desktop:** >1024px

---

## 👥 User Roles & Permissions

### Operator (Admin)
- Full system access
- User management
- Video management
- System configuration
- Analytics and reports

### Teacher
- Student management
- Progress tracking
- Video uploads
- Test creation
- Performance reports

### Student
- Practice mode
- Test mode
- Brain games
- Video viewing
- Leaderboard participation

---

## 🎨 Customization

### Branding
- Update `assets/logo.png` with your logo
- Modify colors in `style.css` (`:root` variables)
- Update `APP_NAME` in configuration

### Languages
- Add new language files in `locales/`
- Update `i18n.js` with new language codes
- Translate all UI strings

### Features
- Enable/disable features in user permissions
- Customize test parameters
- Adjust video storage limits

---

## 🔒 Security

### Best Practices
- ✅ Password hashing (PBKDF2)
- ✅ Session management
- ✅ Rate limiting on login
- ✅ CORS configuration
- ✅ Input validation
- ✅ Secure file uploads

### Recommendations
- Use HTTPS in production
- Change default credentials
- Set strong session secrets
- Regular security updates
- Implement firewall rules
- Enable access logging

---

## 📊 Performance

### Optimization Features
- Static file caching
- Gzip compression (via Nginx)
- Efficient JSON storage
- Lazy loading
- Responsive images
- Minimal dependencies

### Scalability
- Stateless architecture
- Horizontal scaling ready
- CDN compatible
- Database migration path

---

## 🐛 Troubleshooting

### Common Issues

**Application won't start:**
```bash
# Check if port is in use
lsof -i :8000

# Check Node.js version
node --version
```

**Can't login:**
- Verify credentials
- Check `data/store.json` exists
- Review server logs

**Videos won't upload:**
- Check disk space
- Verify `data/video-library/` permissions
- Check file size limits

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed troubleshooting.

---

## 📚 Documentation

- **[DEPLOYMENT.md](DEPLOYMENT.md)** - Complete deployment guide
- **[CLEANUP_SUMMARY.md](CLEANUP_SUMMARY.md)** - File cleanup history
- **[RESPONSIVE_UPDATE.md](RESPONSIVE_UPDATE.md)** - Mobile responsive features
- **[MOBILE_NAVBAR_UPDATE.md](MOBILE_NAVBAR_UPDATE.md)** - Mobile navigation details

---

## 🔄 Updates & Maintenance

### Regular Tasks
- Backup `data/` directory daily
- Review logs weekly
- Update Node.js monthly
- Security patches as needed

### Backup
```bash
# Backup data
tar -czf backup_$(date +%Y%m%d).tar.gz data/

# Restore data
tar -xzf backup_YYYYMMDD.tar.gz
```

---

## 🤝 Support

### Getting Help
1. Check documentation
2. Review server logs
3. Check GitHub issues
4. Contact administrator

### Reporting Issues
- Describe the problem
- Include error messages
- Provide steps to reproduce
- Share browser/device info

---

## 📄 License

This software is proprietary and confidential. Unauthorized copying, distribution, or use is strictly prohibited.

**Copyright © 2026 GSA Educational Council. All rights reserved.**

---

## 🙏 Acknowledgments

- Soroban/Abacus methodology
- Open-source community
- Educational partners
- Beta testers

---

## 📞 Contact

**GSA Educational Council**
- Email: gsaeducationalcouncil@gmail.com
- Website: [Your Website]
- Support: [Support Portal]

---

**Version:** 1.0.0  
**Last Updated:** May 7, 2026  
**Status:** Production Ready ✅

