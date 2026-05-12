# Rishant Prep AI

A modern AI-powered government exam preparation platform for Banking, SSC, Railways, CAT, UPSC foundation, and other competitive exams.

## 🎯 Features

- **Dashboard**: Personalized study overview and quick access to all modules
- **Subject Learning**: Structured learning with topics and concepts
- **MCQ Practice**: Practice questions with detailed explanations
- **PYQ System**: Previous Year Questions organized by exam and subject
- **Mock Test Engine**: Full-length mock tests with real exam experience
- **AI Doubt Solver**: AI-powered doubt resolution powered by Google Generative AI
- **Current Affairs**: Latest current affairs relevant to competitive exams
- **Study Planner**: Smart study schedule based on your exam date
- **Revision System**: Spaced repetition based revision for retention
- **Notes Vault**: Create and manage study notes
- **Analytics Dashboard**: Track your preparation progress in real-time
- **Gamification**: Earn XP, badges, and maintain study streaks
- **Community**: Connect with other aspirants and share resources
- **Pomodoro Timer**: Built-in productivity timer for focused study sessions

## 🛠 Tech Stack

- **Frontend**: React 18.2.0 with Vite
- **Routing**: React Router DOM 6.20.0
- **UI Components**: Lucide React Icons
- **Charts**: Recharts 2.10.0
- **AI Integration**: Google Generative AI
- **Styling**: Custom CSS with CSS Grid & Flexbox
- **State Management**: React Context API

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Setup

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/rishant-prep-ai.git
cd rishant-prep-ai
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**
```bash
cp .env.example .env
```
Edit `.env` with your configuration:
- Add your Google Generative AI API key for the AI Doubt Solver
- Configure API endpoints if using a backend

4. **Start development server**
```bash
npm run dev
```

The app will open at `http://localhost:3000`

## 🚀 Usage

### Development
```bash
npm run dev       # Start development server with hot reload
npm run build     # Build for production
npm run preview   # Preview production build locally
```

### Project Structure
```
src/
├── components/       # Reusable UI components
│   ├── Layout.jsx
│   ├── Sidebar.jsx
│   └── BottomNav.jsx
├── pages/           # Page components for each route
│   ├── Login.jsx
│   ├── Dashboard.jsx
│   ├── Subjects.jsx
│   ├── Practice.jsx
│   ├── MockTests.jsx
│   ├── TestEngine.jsx
│   ├── PYQ.jsx
│   ├── AIDoubt.jsx
│   ├── CurrentAffairs.jsx
│   ├── StudyPlanner.jsx
│   ├── Revision.jsx
│   ├── Notes.jsx
│   ├── Analytics.jsx
│   ├── Gamification.jsx
│   ├── Community.jsx
│   ├── Profile.jsx
│   └── Pomodoro.jsx
├── store/           # State management with Context API
│   └── AppContext.jsx
├── data/            # Mock data and constants
│   └── mockData.js
├── App.jsx          # Main app component with routing
├── main.jsx         # React entry point
└── index.css        # Global styles
```

## 🎨 Styling

The app uses a custom CSS styling system with:
- CSS Grid for layouts
- Flexbox for component layouts
- Custom color schemes and gradients
- Responsive design for all screen sizes
- Dark/Light theme support

### Key CSS Files
- `src/index.css` - Global styles and CSS variables
- `src/pages/Pages.css` - Generic page component styles
- `src/pages/Dashboard.css` - Dashboard specific styles
- `src/pages/Login.css` - Authentication styles
- `src/components/Layout.css` - Main layout styles
- `src/components/Sidebar.css` - Sidebar component styles
- `src/components/BottomNav.css` - Bottom navigation styles

## 🔐 Authentication

The app supports multiple authentication methods:
- Email/Password login
- Google OAuth
- Phone OTP (when backend is integrated)
- Guest mode for exploration

Current demo uses mock authentication. To integrate with a real backend:
1. Update the API endpoints in `.env`
2. Modify `src/store/AppContext.jsx` to call your authentication API
3. Implement proper token management and refresh logic

## 🤖 AI Integration

The AI Doubt Solver feature uses Google Generative AI. To enable:
1. Get an API key from [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Add it to `.env` as `VITE_GOOGLE_AI_API_KEY`
3. The AI solver will provide instant answers to student doubts

## 📊 Features in Detail

### Mock Tests
- Full-length mock exams
- Real-time timer
- Instant results and analysis
- Performance tracking

### Study Planner
- AI-recommended study schedule
- Adaptive learning paths
- Topic-wise time allocation

### Analytics
- Subject-wise strength analysis
- Accuracy tracking
- Time management metrics
- Weekly/Monthly progress reports

### Gamification
- Earn XP for completing questions
- Maintain daily streaks
- Achievement badges
- Leaderboard ranking

## 🐛 Troubleshooting

### Port 3000 already in use
```bash
# On Windows PowerShell
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# On Mac/Linux
lsof -ti:3000 | xargs kill -9
```

### Dependencies not installing
```bash
# Clear npm cache and reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Hot reload not working
- Restart the dev server: `npm run dev`
- Check if Vite configuration is correct in `vite.config.js`

## 🤝 Contributing

Contributions are welcome! Please follow these steps:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support

For support, email support@rishantprepai.com or open an issue on GitHub.

## 🎓 Target Users

- SSC aspirants
- Banking aspirants
- Railway exam aspirants
- CAT aspirants
- State government exam students
- Coaching institutes and teachers

## 🚀 Future Enhancements

- [ ] Offline mode with service workers
- [ ] OCR scanner for quick note scanning
- [ ] Live classes and webinar integration
- [ ] Teacher/Mentor panel
- [ ] Admin analytics dashboard
- [ ] Mobile app (React Native)
- [ ] Advanced video tutorials
- [ ] One-on-one doubt sessions with experts

## 📈 Performance

The app is optimized for performance with:
- Code splitting for faster load times
- Lazy loading of routes
- Optimized images and assets
- Efficient state management
- Progressive Web App ready

---

**Made with ❤️ for exam aspirants worldwide**
