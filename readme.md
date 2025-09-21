# 🖥️ System Monitor Dashboard

A beautiful, real-time system monitoring dashboard built with Node.js, Express, and EJS. Monitor your system's CPU usage per core, memory consumption, and system statistics with an elegant glassmorphism UI.



## ✨ Features

### 🎯 Core Functionality
- **Real-time CPU Monitoring** - Track CPU usage for each core with live updates
- **Memory Statistics** - Monitor total, free, and used memory with percentage indicators
- **System Information** - Display platform, architecture, hostname, and uptime
- **Interactive Charts** - CPU trend line chart and memory distribution doughnut chart
- **Auto-refresh** - Data updates every 2 seconds automatically

### 🎨 UI/UX Features
- **Glassmorphism Design** - Modern translucent UI with backdrop blur effects
- **Responsive Layout** - Optimized for desktop, tablet, and mobile devices
- **Animated Progress Bars** - Smooth transitions and visual feedback
- **Dark Theme** - Easy on the eyes with gradient backgrounds
- **Live Status Indicator** - Shows real-time data streaming status

### 🔌 API Endpoints
- `GET /` - Main dashboard view
- `GET /api/system-stats` - Complete system statistics JSON
- `GET /api/memory` - Memory usage details
- `GET /api/cpu` - CPU usage per core
- `GET /api/system-info` - System information

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/system-monitor-dashboard.git
   cd system-monitor-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the server**
   ```bash
   npm start
   ```

4. **Open your browser**
   ```
   http://localhost:3000
   ```

### Development Mode
```bash
npm run dev
```
*Uses nodemon for automatic server restart on file changes*


## 🛠️ Technology Stack

| Technology | Purpose | Version |
|------------|---------|---------|
| **Node.js** | Runtime Environment | 14+ |
| **Express.js** | Web Framework | 4.18+ |
| **EJS** | Template Engine | 3.1+ |
| **Tailwind CSS** | CSS Framework | Via CDN |
| **Chart.js** | Data Visualization | 3.9+ |
| **Font Awesome** | Icons | 6.0+ |

## 📊 API Documentation

### System Statistics
```http
GET /api/system-stats
```

**Response:**
```json
{
  "totalMemory": "16.00",
  "freeMemory": "8.45",
  "usedMemory": "7.55",
  "memoryUsagePercentage": "47.2",
  "cpuUsage": [
    {"core": 0, "usage": "25.4%"},
    {"core": 1, "usage": "18.7%"}
  ],
  "cpuCount": 8,
  "platform": "darwin",
  "architecture": "arm64",
  "hostname": "MacBook-Pro",
  "uptime": 86400
}
```

### Memory Information
```http
GET /api/memory
```

### CPU Usage
```http
GET /api/cpu
```

### System Information
```http
GET /api/system-info
```

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:

```env
PORT=3000
NODE_ENV=development
REFRESH_INTERVAL=2000
```

### Customization Options

#### Update Refresh Interval
Modify the refresh interval in `views/monitor.ejs`:
```javascript
// Update every 5 seconds instead of 2
setInterval(updateSystemData, 5000);
```

#### Add More System Metrics
Extend the `getSystemStats()` function in `server.js`:
```javascript
const getSystemStats = () => {
  // Add network interfaces
  const networkInterfaces = os.networkInterfaces();
  
  // Add load average
  const loadAvg = os.loadavg();
  
  return {
    // ... existing stats
    networkInterfaces,
    loadAvg
  };
};
```

## 🎨 UI Customization

### Color Scheme
The dashboard uses a modern gradient color scheme. To customize colors, modify the Tailwind classes in `monitor.ejs`:

```html
<!-- Change background gradient -->
<body class="bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900">

<!-- Customize card colors -->
<div class="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
```

### Chart Customization
Modify chart colors and settings in the JavaScript section:
```javascript
// Customize CPU chart colors
borderColor: '#60A5FA',
backgroundColor: 'rgba(96, 165, 250, 0.1)',

// Customize memory chart colors
backgroundColor: ['#F97316', '#10B981']
```

## 🚀 Deployment

### Local Production
```bash
npm start
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```

### Heroku
```bash
heroku create your-app-name
git push heroku main
```

### PM2 (Process Manager)
```bash
npm install -g pm2
pm2 start server.js --name "system-monitor"
pm2 startup
pm2 save
```

## 🧪 Testing

### Manual Testing
1. Start the server: `npm start`
2. Open `http://localhost:3000`
3. Verify real-time updates are working
4. Test API endpoints: `curl http://localhost:3000/api/system-stats`
5. Check mobile responsiveness

### Load Testing
```bash
# Install artillery
npm install -g artillery

# Create test config
echo "config:
  target: 'http://localhost:3000'
  phases:
    - duration: 60
      arrivalRate: 10
scenarios:
  - name: 'Dashboard Load Test'
    requests:
      - get:
          url: '/'
      - get:
          url: '/api/system-stats'" > loadtest.yml

# Run test
artillery run loadtest.yml
```

## 📈 Performance Considerations

- **Memory Usage**: The app uses minimal memory (~50MB)
- **CPU Impact**: Low CPU usage (~1-2% on modern systems)
- **Network**: Efficient JSON API responses
- **Caching**: Static assets cached by browser
- **Updates**: Optimized 2-second polling interval

## 🔒 Security Considerations

- No authentication required (suitable for local monitoring)
- CORS headers can be added for cross-origin requests
- Rate limiting can be implemented for API endpoints
- Input validation for query parameters

## 🐛 Troubleshooting

### Common Issues

**Port already in use:**
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use different port
PORT=3001 npm start
```

**CPU calculation issues:**
- Ensure sufficient time between CPU snapshots
- Verify Node.js version compatibility

**Chart not displaying:**
- Check browser console for JavaScript errors
- Verify Chart.js CDN is accessible

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

### Development Guidelines
- Follow ESLint rules
- Add comments for complex logic
- Test on multiple platforms
- Update documentation

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Chart.js** - For beautiful data visualization
- **Tailwind CSS** - For rapid UI development
- **Express.js** - For robust web framework
- **Node.js OS Module** - For system information access

## 📞 Support

- 🐛 **Bug Reports**: [GitHub Issues](https://github.com/yourusername/system-monitor-dashboard/issues)
- 💡 **Feature Requests**: [GitHub Discussions](https://github.com/yourusername/system-monitor-dashboard/discussions)
- 📧 **Email**: your.email@example.com
- 💼 **LinkedIn**: [Your LinkedIn Profile](https://linkedin.com/in/yourprofile)

## 🎯 Roadmap

- [ ] **WebSocket Integration** - Real-time updates without polling
- [ ] **Historical Data** - Store and display historical system metrics
- [ ] **Alerts System** - Notifications for high resource usage
- [ ] **Multi-server Monitoring** - Monitor multiple systems from one dashboard
- [ ] **Docker Integration** - Container resource monitoring
- [ ] **Database Logging** - Store metrics in database
- [ ] **Export Features** - Download reports as PDF/CSV
- [ ] **User Authentication** - Secure access with login system

---

<div align="center">
  <p>Made with ❤️ by <strong>Your Name</strong></p>
  <p>
    <a href="https://github.com/yourusername">GitHub</a> •
    <a href="https://linkedin.com/in/yourprofile">LinkedIn</a> •
    <a href="https://twitter.com/yourusername">Twitter</a>
  </p>
</div>