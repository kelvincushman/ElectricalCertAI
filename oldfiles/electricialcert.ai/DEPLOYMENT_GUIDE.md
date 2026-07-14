# ElectricalCertAI Deployment Guide

## 🚀 Quick Start

### 1. Environment Setup
```bash
# Copy environment template
cp .env.example .env.local

# Edit .env.local with your API keys
nano .env.local
```

### 2. Required API Keys

#### Google Gemini AI
- Get your API key: https://makersuite.google.com/app/apikey
- Add to `.env.local`: `GEMINI_API_KEY=your_key_here`

#### Supabase
- Create project: https://supabase.com/dashboard
- Get URL and anon key from Settings > API
- Add to `.env.local`:
  ```
  SUPABASE_URL=https://your-project.supabase.co
  SUPABASE_ANON_KEY=your_anon_key_here
  ```

#### Google Maps (Optional)
- Enable Places API: https://console.cloud.google.com/apis/credentials
- Add to `.env.local`: `GOOGLE_MAPS_API_KEY=your_key_here`

### 3. Install & Run
```bash
npm install
npm run dev
```

## 🏗️ Production Deployment

### Netlify/Vercel
1. Connect your repository
2. Set environment variables in dashboard:
   - `GEMINI_API_KEY`
   - `SUPABASE_URL`
   - `SUPABASE_ANON_KEY`
   - `GOOGLE_MAPS_API_KEY`
3. Deploy with build command: `npm run build`

### Self-hosted
```bash
npm run build
# Serve the dist/ folder with your web server
```

## 🔒 Security Checklist

- [ ] All API keys set in environment variables
- [ ] `.env.local` never committed to git
- [ ] Supabase Row Level Security enabled
- [ ] API keys restricted to specific domains (production)
- [ ] Regular security audits scheduled

## 🛠️ Troubleshooting

### Build Errors
- Ensure all dependencies installed: `npm install`
- Check environment variables are set
- Verify API keys are valid

### Runtime Errors
- Check browser console for API key issues
- Verify Supabase connection
- Test API endpoints individually

## 📊 Monitoring

### Key Metrics to Monitor
- API usage (Gemini, Supabase, Google Maps)
- User authentication success rate
- Certificate generation completion rate
- Error rates and types

### Recommended Tools
- Supabase Dashboard for database monitoring
- Google Cloud Console for API usage
- Application performance monitoring (APM) tool

## 🔄 Updates & Maintenance

### Regular Tasks
- Update dependencies: `npm update`
- Review API usage and costs
- Monitor security advisories
- Backup Supabase data

### Version Control
- Tag releases: `git tag v1.0.0`
- Maintain changelog
- Test deployments in staging first
