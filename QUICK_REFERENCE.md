# 📋 GSA Master - Quick Reference Card

Quick commands and information for daily operations.

---

## 🚀 Starting & Stopping

### Development
```bash
npm start                    # Start server
node server.js              # Direct start
./start.sh                  # Linux/Mac script
start.bat                   # Windows script
```

### Production (PM2)
```bash
pm2 start server.js --name gsa-master    # Start
pm2 stop gsa-master                      # Stop
pm2 restart gsa-master                   # Restart
pm2 reload gsa-master                    # Zero-downtime reload
pm2 delete gsa-master                    # Remove from PM2
```

### Docker
```bash
docker-compose up -d         # Start
docker-compose down          # Stop
docker-compose restart       # Restart
docker-compose logs -f       # View logs
```

---

## 📊 Monitoring

### PM2
```bash
pm2 status                   # Status overview
pm2 logs gsa-master         # View logs
pm2 logs gsa-master --lines 100  # Last 100 lines
pm2 monit                    # Real-time monitoring
pm2 flush                    # Clear logs
```

### System
```bash
top                          # CPU/Memory usage
df -h                        # Disk space
free -h                      # Memory usage
netstat -tulpn | grep 8000  # Check port
```

### Logs
```bash
tail -f logs/app.log                    # Application logs
sudo tail -f /var/log/nginx/error.log  # Nginx errors
sudo tail -f /var/log/nginx/access.log # Nginx access
journalctl -u nginx -f                  # Nginx systemd logs
```

---

## 🔧 Configuration

### Environment
```bash
nano .env                    # Edit environment
cat .env                     # View environment
source .env                  # Load environment
```

### Nginx
```bash
sudo nano /etc/nginx/sites-available/gsa-master  # Edit config
sudo nginx -t                                     # Test config
sudo systemctl restart nginx                      # Restart
sudo systemctl status nginx                       # Status
```

---

## 💾 Backup & Restore

### Backup
```bash
# Manual backup
tar -czf backup_$(date +%Y%m%d).tar.gz data/

# Backup with timestamp
tar -czf backup_$(date +%Y%m%d_%H%M%S).tar.gz data/

# Backup to specific location
tar -czf /backups/gsa_$(date +%Y%m%d).tar.gz data/
```

### Restore
```bash
# Extract backup
tar -xzf backup_YYYYMMDD.tar.gz

# Restore to specific location
tar -xzf backup_YYYYMMDD.tar.gz -C /var/www/gsa-master/
```

---

## 🔒 Security

### SSL Certificate
```bash
sudo certbot renew                    # Renew certificate
sudo certbot renew --dry-run         # Test renewal
sudo certbot certificates            # List certificates
```

### Firewall
```bash
sudo ufw status                      # Check status
sudo ufw allow 80/tcp               # Allow HTTP
sudo ufw allow 443/tcp              # Allow HTTPS
sudo ufw enable                     # Enable firewall
sudo ufw disable                    # Disable firewall
```

### Permissions
```bash
chmod 600 .env                      # Secure .env
chmod 755 server.js                 # Server executable
chmod -R 755 data/                  # Data directory
chown -R $USER:$USER /path/to/app  # Change ownership
```

---

## 🐛 Troubleshooting

### Check if Running
```bash
pm2 status                          # PM2 status
ps aux | grep node                  # Find Node processes
lsof -i :8000                       # Check port 8000
curl http://localhost:8000/         # Test locally
```

### Restart Services
```bash
pm2 restart gsa-master              # Restart app
sudo systemctl restart nginx        # Restart Nginx
sudo systemctl restart pm2-$USER    # Restart PM2
```

### Clear Cache
```bash
pm2 flush                           # Clear PM2 logs
rm -rf data/*.tmp                   # Remove temp files
npm cache clean --force             # Clear npm cache
```

### View Errors
```bash
pm2 logs gsa-master --err          # Error logs only
sudo journalctl -xe                # System errors
dmesg | tail                       # Kernel messages
```

---

## 📁 File Locations

### Application
```
/var/www/gsa-master/               # Application root
/var/www/gsa-master/server.js      # Main server
/var/www/gsa-master/data/          # Data directory
/var/www/gsa-master/.env           # Environment config
```

### Nginx
```
/etc/nginx/sites-available/gsa-master  # Site config
/etc/nginx/sites-enabled/gsa-master    # Enabled site
/var/log/nginx/error.log               # Error log
/var/log/nginx/access.log              # Access log
```

### SSL
```
/etc/letsencrypt/live/your-domain.com/fullchain.pem  # Certificate
/etc/letsencrypt/live/your-domain.com/privkey.pem    # Private key
```

---

## 🌐 URLs

### Local Development
```
http://localhost:8000/              # Main app
http://localhost:8000/login.html    # Login page
http://127.0.0.1:8000/              # Alternative
```

### Production
```
https://your-domain.com/            # Main app
https://your-domain.com/login.html  # Login page
```

---

## 👥 Default Credentials

```
Email: gsaeducationalcouncil@gmail.com
Password: 9818012958aRch@
```

**⚠️ CHANGE IMMEDIATELY AFTER FIRST LOGIN!**

---

## 📱 Mobile Testing

### Browser DevTools
```
F12                                 # Open DevTools
Ctrl+Shift+M                       # Toggle device toolbar
Ctrl+Shift+R                       # Hard refresh
```

### Screen Sizes
```
Mobile:  ≤768px
Tablet:  769px - 1024px
Desktop: >1024px
```

---

## 🔄 Updates

### Application Update
```bash
# Backup first
tar -czf backup_before_update.tar.gz data/

# Pull updates (if using Git)
git pull origin main

# Restart
pm2 restart gsa-master
```

### System Updates
```bash
sudo apt update                    # Update package list
sudo apt upgrade                   # Upgrade packages
sudo apt autoremove               # Remove unused packages
```

---

## 📞 Emergency Commands

### Stop Everything
```bash
pm2 stop all                       # Stop all PM2 apps
sudo systemctl stop nginx          # Stop Nginx
```

### Kill Processes
```bash
pm2 kill                           # Kill PM2 daemon
pkill -f "node server.js"         # Kill Node process
sudo killall node                  # Kill all Node processes
```

### Rollback
```bash
# Restore from backup
tar -xzf backup_YYYYMMDD.tar.gz
pm2 restart gsa-master
```

---

## 📊 Performance

### Check Resources
```bash
pm2 monit                          # PM2 monitoring
htop                               # Interactive process viewer
iostat -x 1                        # I/O statistics
vmstat 1                           # Virtual memory stats
```

### Optimize
```bash
pm2 start server.js -i max         # Cluster mode
pm2 start server.js --max-memory-restart 500M  # Auto-restart on memory limit
```

---

## 🔍 Useful Commands

### Find Files
```bash
find . -name "*.log"               # Find log files
find . -type f -size +100M         # Find large files
du -sh data/*                      # Directory sizes
```

### Network
```bash
netstat -tulpn                     # All listening ports
ss -tulpn                          # Socket statistics
ping your-domain.com               # Test connectivity
nslookup your-domain.com           # DNS lookup
```

### Disk Space
```bash
df -h                              # Disk usage
du -sh *                           # Directory sizes
ncdu                               # Interactive disk usage
```

---

## 📚 Documentation

- `README.md` - Project overview
- `DEPLOYMENT.md` - Deployment guide
- `PRODUCTION_CHECKLIST.md` - Pre-launch checklist
- `DEPLOYMENT_READY.md` - Getting started
- `docs/` - Additional documentation

---

## 🆘 Support

**Email:** gsaeducationalcouncil@gmail.com  
**Documentation:** See README.md  
**Logs:** `pm2 logs gsa-master`

---

**Quick Reference Version:** 1.0.0  
**Last Updated:** May 7, 2026

