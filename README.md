# 🎓 Exam Revision Assistant Skill

An OpenCode skill that provides AI-powered exam revision planning and study assistance for college students.

## 🚀 Features

- 📚 **Smart Study Planning** - Generate personalized revision schedules
- 🤖 **AI Study Assistant** - Get help with questions and concepts
- 📝 **Practice Generation** - Create custom practice questions
- 📊 **Progress Tracking** - Monitor study progress

## 📦 Installation

### For OpenCode:
```bash
# Clone this repository
git clone https://github.com/krrb2006/exam-revision-skill.git

# Install in OpenCode
# The skill will be automatically detected if placed in your skills directory
```

### For GitHub Web App:
```bash
# The skill can also be deployed as a standalone web application
cd exam-revision-skill
pip install -r requirements.txt
python app.py
```

## 🎯 Usage

### In OpenCode:
- `/create-study-plan Mathematics 2024-06-15 85 3`
- `/ask-study-question How do I solve quadratic equations?`
- `/generate-practice Physics thermodynamics`

### Web Interface:
Access `http://localhost:5000` for the full web experience with:
- Interactive study plan creation
- AI chat interface
- Progress visualization
- Mobile-responsive design

## 🏗️ Architecture

```
exam-revision-skill/
├── .claude-plugin/           # OpenCode skill manifest
│   └── plugin.json          # Skill configuration
├── src/                     # Core functionality
│   ├── skill.py             # OpenCode skill implementation
│   ├── web_app.py           # Flask web application
│   ├── ai_assistant.py      # AI integration
│   └── study_planner.py     # Study plan generation
├── static/                  # Web assets
├── templates/               # HTML templates
├── requirements.txt         # Python dependencies
└── README.md               # This file
```

## 🔧 Configuration

The skill supports multiple AI providers:
- OpenAI GPT models
- Anthropic Claude models

Configure via environment variables or the web interface.

## 🌟 Key Capabilities

1. **Intelligent Planning**: Analyzes exam dates, target scores, and available time
2. **Adaptive Scheduling**: Adjusts plans based on progress and performance
3. **AI-Powered Assistance**: Provides contextual help and explanations
4. **Practice Generation**: Creates relevant practice questions and exercises
5. **Progress Analytics**: Tracks study time and effectiveness

## 📄 License

MIT License - see LICENSE file

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

---

**🎓 Empowering students to achieve academic success through AI-enhanced study planning!**