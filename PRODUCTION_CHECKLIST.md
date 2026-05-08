# ✅ Production Deployment Checklist

Use this checklist before deploying GSA Master to production.

---

## 🔒 Security (Critical)

### Authentication & Authorization
- [ ] Changed default admin email
- [ ] Changed default admin password to strong password (min 12 characters)
- [ ] Generated secure SESSION_SECRET (64+ characters)
- [ ] Reviewed and updated all user accounts
- [ ] Tested login functionality
- [ ] Verified password reset works (if implemented)
- [ ] Tested role-based access control

### Environment Configuration
- [ ] Created `.env` file from `.env.example`
- [ ] Set `NODE_ENV=production`
- [ ] Updated `APP_URL` to production domain
- [ ] Configured `CORS_ORIGIN` correctly
- [ ] Set secure `SESSION_SECRET`
- [ ] Removed or secured debug endpoints

### File Security
- [ ] Set `.env` permissions to 600 (`chmod 600 .env`)
- [ ] Set proper directory permissions (755 for dirs, 644 for files)
- [ ] Verified `data/` directory is not publicly accessible
- [ ] Checked that sensitive files are in `.gitignore`
- [ ] Removed any `.git` directory from production server

### Network Security
- [ ] Configured firewall (allow only 22, 80, 443)
- [ ] Enabled HTTPS/SSL
- [ ] Obtained valid SSL certificate
- [ ] Configured SSL redirect (HTTP → HTTPS)
- [ ] Tested SSL configuration (https://www.ssllabs.com/ssltest/)
- [ ] Disabled unnecessary ports

---

## 🚀 Application Setup

### Server Configuration
- [ ] Node.js version >= 14.0.0 installed
- [ ] npm version >= 6.0.0 installed
- [ ] Application files uploaded to server
- [ ] Dependencies installed (if any)
- [ ] Process manager installed (PM2 recommended)
- [ ] Application starts without errors

### Directory Structure
- [ ] `data/` directory exists
- [ ] `data/video-library/uploaded/` exists
- [ ] `data/video-library/dubbed/` exists
- [ ] `data/video-library/dubbed-backup/` exists
- [ ] `logs/` directory created
- [ ] Proper permissions set on all directories

### Data & Storage
- [ ] `data/store.json` initialized
- [ ] `data/video-library.json` initialized
- [ ] Sufficient disk space available (20GB+ recommended)
- [ ] Backup strategy implemented
- [ ] Backup script tested

---

## 🌐 Web Server (Nginx/Apache)

### Nginx Configuration
- [ ] Nginx installed
- [ ] Site configuration created
- [ ] Reverse proxy configured
- [ ] SSL certificates installed
- [ ] HTTP to HTTPS redirect configured
- [ ] Security headers added
- [ ] Gzip compression enabled
- [ ] Static file caching configured
- [ ] File upload size limit set (100MB+)
- [ ] Configuration tested (`nginx -t`)
- [ ] Nginx restarted

### DNS Configuration
- [ ] Domain DNS configured
- [ ] A record points to server IP
- [ ] WWW subdomain configured (if needed)
- [ ] DNS propagation verified
- [ ] Domain accessible via browser

---

## 🧪 Testing

### Functional Testing
- [ ] Application loads at production URL
- [ ] Login page accessible
- [ ] Can log in with admin credentials
- [ ] Dashboard loads correctly
- [ ] All navigation items work
- [ ] Practice mode works
- [ ] Test mode works
- [ ] Brain games work
- [ ] Video upload works
- [ ] Video playback works
- [ ] User management works
- [ ] Leaderboard displays correctly
- [ ] Logout works

### Mobile Testing
- [ ] Tested on mobile device (phone)
- [ ] Tested on tablet
- [ ] Hamburger menu appears on mobile
- [ ] Hamburger menu opens/closes correctly
- [ ] All features work on mobile
- [ ] Touch interactions work
- [ ] Responsive layout correct

### Browser Testing
- [ ] Tested in Chrome
- [ ] Tested in Firefox
- [ ] Tested in Safari
- [ ] Tested in Edge
- [ ] No console errors
- [ ] All features work in all browsers

### Performance Testing
- [ ] Page load time < 3 seconds
- [ ] Video streaming works smoothly
- [ ] No memory leaks
- [ ] Application handles concurrent users
- [ ] File uploads complete successfully

---

## 📊 Monitoring & Logging

### Process Management
- [ ] PM2 installed and configured
- [ ] Application running via PM2
- [ ] PM2 startup script configured
- [ ] PM2 auto-restart enabled
- [ ] PM2 logs accessible

### Logging
- [ ] Application logs being written
- [ ] Log rotation configured
- [ ] Error logs monitored
- [ ] Access logs enabled (Nginx)
- [ ] Log retention policy set

### Monitoring
- [ ] Health check endpoint working
- [ ] Uptime monitoring configured
- [ ] Disk space monitoring enabled
- [ ] Memory usage monitoring enabled
- [ ] CPU usage monitoring enabled
- [ ] Alert notifications configured

---

## 💾 Backup & Recovery

### Backup Strategy
- [ ] Backup script created
- [ ] Backup schedule configured (daily recommended)
- [ ] Backup location secured
- [ ] Backup retention policy set (30 days recommended)
- [ ] Backup tested (restore test)
- [ ] Off-site backup configured (optional)

### Recovery Plan
- [ ] Recovery procedure documented
- [ ] Recovery tested
- [ ] Backup restoration time known
- [ ] Emergency contacts documented

---

## 📝 Documentation

### Internal Documentation
- [ ] Deployment process documented
- [ ] Server access credentials secured
- [ ] Admin credentials documented (securely)
- [ ] Backup/restore procedure documented
- [ ] Troubleshooting guide created
- [ ] Emergency procedures documented

### User Documentation
- [ ] User guide available
- [ ] Admin guide available
- [ ] FAQ created
- [ ] Support contact information provided

---

## 🔄 Post-Deployment

### Immediate Actions (First 24 Hours)
- [ ] Monitor error logs continuously
- [ ] Check application performance
- [ ] Verify all features working
- [ ] Monitor server resources
- [ ] Test backup script
- [ ] Verify SSL certificate

### First Week
- [ ] Daily log reviews
- [ ] User feedback collection
- [ ] Performance optimization
- [ ] Security audit
- [ ] Backup verification

### Ongoing Maintenance
- [ ] Weekly log reviews
- [ ] Monthly security updates
- [ ] Quarterly performance reviews
- [ ] Regular backup tests
- [ ] User account audits

---

## 🚨 Emergency Contacts

### Technical Team
- [ ] System Administrator: _______________
- [ ] Developer: _______________
- [ ] Database Admin: _______________

### Service Providers
- [ ] Hosting Provider: _______________
- [ ] Domain Registrar: _______________
- [ ] SSL Certificate Provider: _______________

### Emergency Procedures
- [ ] Rollback procedure documented
- [ ] Emergency shutdown procedure documented
- [ ] Data breach response plan documented

---

## ✅ Final Verification

### Pre-Launch Checklist
- [ ] All above items completed
- [ ] Stakeholders notified
- [ ] Launch time scheduled
- [ ] Rollback plan ready
- [ ] Support team briefed
- [ ] Users notified (if applicable)

### Launch Day
- [ ] Application deployed
- [ ] DNS updated (if needed)
- [ ] SSL verified
- [ ] Monitoring active
- [ ] Team on standby
- [ ] Users notified

### Post-Launch (First Hour)
- [ ] Application accessible
- [ ] No critical errors
- [ ] Performance acceptable
- [ ] Users can log in
- [ ] Core features working
- [ ] Monitoring data flowing

---

## 📋 Sign-Off

### Deployment Team

**Deployed By:** _______________  
**Date:** _______________  
**Time:** _______________  

**Verified By:** _______________  
**Date:** _______________  
**Time:** _______________  

**Approved By:** _______________  
**Date:** _______________  
**Time:** _______________  

---

## 📞 Support Information

**Production URL:** _______________  
**Server IP:** _______________  
**SSH Access:** _______________  
**Admin Email:** _______________  
**Support Email:** _______________  

---

**Checklist Version:** 1.0.0  
**Last Updated:** May 7, 2026  
**Status:** Ready for Use ✅

