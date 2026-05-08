# 🚀 GSA Master - Deployment Guide

## 📋 Table of Contents

1. [Prerequisites](#prerequisites)
2. [Pre-Deployment Checklist](#pre-deployment-checklist)
3. [Deployment Options](#deployment-options)
4. [Environment Configuration](#environment-configuration)
5. [Security Hardening](#security-hardening)
6. [Performance Optimization](#performance-optimization)
7. [Monitoring & Maintenance](#monitoring--maintenance)
8. [Troubleshooting](#troubleshooting)

---

## Prerequisites

### System Requirements

**Minimum:**
- Node.js 14.0.0 or higher
- 1 GB RAM
- 10 GB disk space
- Linux/Windows/macOS

**Recommended:**
- Node.js 18.0.0 or higher
- 2 GB RAM
- 20 GB disk space
- Linux (Ubuntu 20.04+ or CentOS 8+)

### Software Dependencies

```bash
# Check Node.js version
node --version  # Should be >= 14.0.0

# Check npm version
npm --version   # Should be >= 6.0.0
```

---

## Pre-Deployment Checklist

### ✅ Security

- [ ] Change default admin password
- [ ] Set strong `SESSION_SECRET` in `.env`
- [ ] Review and update CORS settings
- [ ] Enable HTTPS (SSL/TLS)
- [ ] Set up firewall rules
- [ ] Disable directory listing
- [ ] Remove test/debug files
- [ ] Review file permissions

### ✅ Configuration

- [ ] Copy `.env.example` to `.env`
- [ ] Update all environment variables
- [ ] Set `NODE_ENV=production`
- [ ] Configure proper PORT
- [ ] Set correct APP_URL
- [ ] Configure email settings (if needed)
- [ ] Set up logging

### ✅ Files & Data

- [ ] Backup existing data
- [ ] Ensure `data/` directory exists
- [ ] Set proper file permissions
- [ ] Create necessary directories
- [ ] Test file upload functionality

### ✅ Testing

- [ ] Test login functionality
- [ ] Test user management
- [ ] Test video upload/playback
- [ ] Test on mobile devices
- [ ] Test in different browsers
- [ ] Load testing (if high traffic expected)

---

## Deployment Options

### Option 1: Traditional Server (VPS/Dedicated)

#### Step 1: Prepare Server

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js (Ubuntu/Debian)
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Verify installation
node --version
npm --version
```

#### Step 2: Deploy Application

```bash
# Create application directory
sudo mkdir -p /var/www/gsa-master
cd /var/www/gsa-master

# Upload your files (use SCP, SFTP, or Git)
# Example with Git:
git clone https://your-repo-url.git .

# Or upload via SCP:
# scp -r /local/path/* user@server:/var/www/gsa-master/

# Set permissions
sudo chown -R $USER:$USER /var/www/gsa-master
chmod -R 755 /var/www/gsa-master
```

#### Step 3: Configure Environment

```bash
# Copy environment file
cp .env.example .env

# Edit environment variables
nano .env
```

Update these critical values:
```env
NODE_ENV=production
PORT=8000
SESSION_SECRET=your-very-long-random-secret-key-here
APP_URL=https://your-domain.com
DEFAULT_ADMIN_PASSWORD=your-secure-password-here
```

#### Step 4: Install Process Manager (PM2)

```bash
# Install PM2 globally
sudo npm install -g pm2

# Start application
pm2 start server.js --name gsa-master

# Save PM2 configuration
pm2 save

# Set PM2 to start on boot
pm2 startup
# Follow the instructions shown
```

#### Step 5: Configure Reverse Proxy (Nginx)

```bash
# Install Nginx
sudo apt install -y nginx

# Create Nginx configuration
sudo nano /etc/nginx/sites-available/gsa-master
```

Add this configuration:

```nginx
server {
    listen 80;
    server_name your-domain.com www.your-domain.com;

    # Redirect HTTP to HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name your-domain.com www.your-domain.com;

    # SSL Configuration (after obtaining certificates)
    ssl_certificate /etc/letsencrypt/live/your-domain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/your-domain.com/privkey.pem;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header Referrer-Policy "no-referrer-when-downgrade" always;

    # Proxy to Node.js application
    location / {
        proxy_pass http://127.0.0.1:8000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
        
        # Timeouts
        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
    }

    # Static files caching
    location ~* \.(jpg|jpeg|png|gif|ico|css|js|svg|woff|woff2|ttf|eot)$ {
        proxy_pass http://127.0.0.1:8000;
        expires 30d;
        add_header Cache-Control "public, immutable";
    }

    # Video files
    location /api/videos/ {
        proxy_pass http://127.0.0.1:8000;
        proxy_buffering off;
        proxy_request_buffering off;
        client_max_body_size 500M;
    }

    # File upload size limit
    client_max_body_size 100M;

    # Gzip compression
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/xml text/javascript application/javascript application/json application/xml+rss;
}
```

```bash
# Enable site
sudo ln -s /etc/nginx/sites-available/gsa-master /etc/nginx/sites-enabled/

# Test configuration
sudo nginx -t

# Restart Nginx
sudo systemctl restart nginx
```

#### Step 6: Set Up SSL with Let's Encrypt

```bash
# Install Certbot
sudo apt install -y certbot python3-certbot-nginx

# Obtain SSL certificate
sudo certbot --nginx -d your-domain.com -d www.your-domain.com

# Test auto-renewal
sudo certbot renew --dry-run
```

#### Step 7: Configure Firewall

```bash
# Allow SSH
sudo ufw allow 22/tcp

# Allow HTTP and HTTPS
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp

# Enable firewall
sudo ufw enable

# Check status
sudo ufw status
```

---

### Option 2: Docker Deployment

#### Create Dockerfile

```dockerfile
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy application files
COPY . .

# Create data directory
RUN mkdir -p /app/data/video-library/uploaded \
    /app/data/video-library/dubbed \
    /app/data/video-library/dubbed-backup

# Set permissions
RUN chown -R node:node /app

# Switch to non-root user
USER node

# Expose port
EXPOSE 8000

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=40s --retries=3 \
  CMD node -e "require('http').get('http://localhost:8000/', (r) => {process.exit(r.statusCode === 200 ? 0 : 1)})"

# Start application
CMD ["node", "server.js"]
```

#### Create docker-compose.yml

```yaml
version: '3.8'

services:
  gsa-master:
    build: .
    container_name: gsa-master
    restart: unless-stopped
    ports:
      - "8000:8000"
    environment:
      - NODE_ENV=production
      - PORT=8000
    volumes:
      - ./data:/app/data
      - ./logs:/app/logs
    networks:
      - gsa-network
    healthcheck:
      test: ["CMD", "node", "-e", "require('http').get('http://localhost:8000/', (r) => {process.exit(r.statusCode === 200 ? 0 : 1)})"]
      interval: 30s
      timeout: 10s
      retries: 3
      start_period: 40s

networks:
  gsa-network:
    driver: bridge
```

#### Deploy with Docker

```bash
# Build image
docker-compose build

# Start container
docker-compose up -d

# View logs
docker-compose logs -f

# Stop container
docker-compose down
```

---

### Option 3: Cloud Platforms

#### Heroku

```bash
# Install Heroku CLI
# https://devcenter.heroku.com/articles/heroku-cli

# Login
heroku login

# Create app
heroku create gsa-master

# Set environment variables
heroku config:set NODE_ENV=production
heroku config:set SESSION_SECRET=your-secret-key

# Deploy
git push heroku main

# Open app
heroku open
```

#### AWS EC2

1. Launch EC2 instance (Ubuntu 20.04)
2. Configure security groups (ports 22, 80, 443)
3. Follow "Traditional Server" steps above
4. Use Elastic IP for static IP
5. Configure Route 53 for DNS

#### DigitalOcean

1. Create Droplet (Ubuntu 20.04)
2. Follow "Traditional Server" steps above
3. Use Floating IP for static IP
4. Configure DNS in DigitalOcean dashboard

---

## Environment Configuration

### Production .env File

```env
# Server Configuration
NODE_ENV=production
PORT=8000
HOST=0.0.0.0

# Application
APP_NAME="GSA Educational Council"
APP_URL=https://your-domain.com

# Security
SESSION_SECRET=generate-a-very-long-random-string-here-at-least-64-characters
CORS_ORIGIN=https://your-domain.com

# Logging
LOG_LEVEL=info
LOG_FILE=./logs/app.log

# Admin Account (CHANGE THESE!)
DEFAULT_ADMIN_EMAIL=admin@your-domain.com
DEFAULT_ADMIN_PASSWORD=your-very-secure-password-here

# File Upload
MAX_FILE_SIZE=104857600
UPLOAD_DIR=./data/video-library/uploaded
```

### Generate Secure Session Secret

```bash
# Linux/Mac
openssl rand -base64 64

# Or Node.js
node -e "console.log(require('crypto').randomBytes(64).toString('base64'))"
```

---

## Security Hardening

### 1. Change Default Credentials

```bash
# After first login, immediately change:
# - Admin email
# - Admin password
# - Session secret
```

### 2. File Permissions

```bash
# Set proper permissions
chmod 600 .env
chmod 755 server.js
chmod -R 755 data/
chmod -R 644 data/*.json
```

### 3. Disable Directory Listing

Already handled by server.js - no additional configuration needed.

### 4. Rate Limiting

The application includes built-in rate limiting for login attempts.

### 5. HTTPS Only

Always use HTTPS in production. Configure Nginx to redirect HTTP to HTTPS.

### 6. Security Headers

Already configured in Nginx example above.

---

## Performance Optimization

### 1. Enable Gzip Compression

Already configured in Nginx example.

### 2. Static File Caching

Already configured in Nginx example.

### 3. PM2 Cluster Mode

```bash
# Start in cluster mode (use all CPU cores)
pm2 start server.js -i max --name gsa-master

# Or specify number of instances
pm2 start server.js -i 4 --name gsa-master
```

### 4. Database Optimization

The application uses JSON file storage. For better performance with many users:
- Consider migrating to PostgreSQL or MongoDB
- Implement caching layer (Redis)
- Use CDN for static assets

---

## Monitoring & Maintenance

### PM2 Monitoring

```bash
# View status
pm2 status

# View logs
pm2 logs gsa-master

# Monitor resources
pm2 monit

# Restart application
pm2 restart gsa-master

# Reload without downtime
pm2 reload gsa-master
```

### Log Management

```bash
# Create logs directory
mkdir -p logs

# Rotate logs with logrotate
sudo nano /etc/logrotate.d/gsa-master
```

Add:
```
/var/www/gsa-master/logs/*.log {
    daily
    rotate 14
    compress
    delaycompress
    notifempty
    create 0640 www-data www-data
    sharedscripts
    postrotate
        pm2 reloadLogs
    endscript
}
```

### Backup Strategy

```bash
# Create backup script
nano backup.sh
```

```bash
#!/bin/bash
BACKUP_DIR="/backups/gsa-master"
DATE=$(date +%Y%m%d_%H%M%S)

# Create backup directory
mkdir -p $BACKUP_DIR

# Backup data directory
tar -czf $BACKUP_DIR/data_$DATE.tar.gz data/

# Keep only last 30 days
find $BACKUP_DIR -name "data_*.tar.gz" -mtime +30 -delete

echo "Backup completed: $BACKUP_DIR/data_$DATE.tar.gz"
```

```bash
# Make executable
chmod +x backup.sh

# Add to crontab (daily at 2 AM)
crontab -e
# Add: 0 2 * * * /var/www/gsa-master/backup.sh
```

### Health Checks

```bash
# Check if application is running
curl http://localhost:8000/

# Check response time
curl -w "@-" -o /dev/null -s http://localhost:8000/ <<'EOF'
    time_namelookup:  %{time_namelookup}\n
       time_connect:  %{time_connect}\n
    time_appconnect:  %{time_appconnect}\n
   time_pretransfer:  %{time_pretransfer}\n
      time_redirect:  %{time_redirect}\n
 time_starttransfer:  %{time_starttransfer}\n
                    ----------\n
         time_total:  %{time_total}\n
EOF
```

---

## Troubleshooting

### Application Won't Start

```bash
# Check logs
pm2 logs gsa-master --lines 100

# Check if port is in use
sudo lsof -i :8000

# Check Node.js version
node --version

# Check file permissions
ls -la server.js
ls -la data/
```

### Can't Access Application

```bash
# Check if application is running
pm2 status

# Check Nginx status
sudo systemctl status nginx

# Check Nginx logs
sudo tail -f /var/log/nginx/error.log

# Check firewall
sudo ufw status

# Test local access
curl http://localhost:8000/
```

### High Memory Usage

```bash
# Check memory usage
pm2 monit

# Restart application
pm2 restart gsa-master

# Check for memory leaks
node --inspect server.js
```

### Slow Performance

```bash
# Check CPU usage
top

# Check disk space
df -h

# Check I/O wait
iostat -x 1

# Optimize PM2
pm2 start server.js -i max --max-memory-restart 500M
```

---

## Post-Deployment Checklist

### ✅ Verification

- [ ] Application accessible via domain
- [ ] HTTPS working correctly
- [ ] Login functionality works
- [ ] User management works
- [ ] Video upload/playback works
- [ ] Mobile responsive design works
- [ ] All pages load correctly
- [ ] No console errors

### ✅ Security

- [ ] Default password changed
- [ ] SSL certificate valid
- [ ] Firewall configured
- [ ] Security headers present
- [ ] HTTPS redirect working

### ✅ Monitoring

- [ ] PM2 monitoring active
- [ ] Logs being written
- [ ] Backup script scheduled
- [ ] Health checks configured
- [ ] Error notifications set up

### ✅ Documentation

- [ ] Admin credentials documented (securely)
- [ ] Deployment process documented
- [ ] Backup/restore process documented
- [ ] Emergency contacts listed

---

## Support & Maintenance

### Regular Maintenance Tasks

**Daily:**
- Check application status
- Review error logs
- Monitor disk space

**Weekly:**
- Review access logs
- Check backup integrity
- Update security patches

**Monthly:**
- Review user accounts
- Clean up old data
- Performance optimization
- Security audit

### Getting Help

- Check logs: `pm2 logs gsa-master`
- Review documentation
- Check GitHub issues (if applicable)
- Contact system administrator

---

## Quick Reference

### Common Commands

```bash
# Start application
pm2 start server.js --name gsa-master

# Stop application
pm2 stop gsa-master

# Restart application
pm2 restart gsa-master

# View logs
pm2 logs gsa-master

# View status
pm2 status

# Restart Nginx
sudo systemctl restart nginx

# Check Nginx config
sudo nginx -t

# View Nginx logs
sudo tail -f /var/log/nginx/error.log
```

---

**Deployment Version:** 1.0.0  
**Last Updated:** May 7, 2026  
**Status:** Production Ready ✅

