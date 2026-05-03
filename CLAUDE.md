# Exam Revision Assistant Skill - CLAUDE.md

## Project Overview

This is an OpenCode skill for exam revision assistance, providing AI-powered study planning and educational support for college students.

## Project Structure

```
exam-revision-skill/
├── .claude-plugin/           # OpenCode skill manifest
│   └── plugin.json          # Skill configuration and metadata
├── src/                     # Core Python source code
│   ├── skill.py             # Main skill logic and CLI interface
│   ├── web_app.py           # Flask web application
│   ├── ai_assistant.py      # AI integration layer (future)
│   └── study_planner.py     # Study plan algorithms (future)
├── templates/               # Flask HTML templates
│   ├── base.html           # Base template with navigation
│   ├── index.html          # Home/dashboard page
│   ├── create_plan.html    # Study plan creation form
│   ├── dashboard.html      # Study plans overview
│   ├── ask_question.html   # AI question interface
│   ├── generate_practice.html  # Practice question generation
│   ├── settings.html       # Configuration page
│   ├── 404.html           # Error pages
│   └── 500.html
├── static/                  # Static assets
│   ├── css/
│   │   └── style.css      # Custom styling
│   └── js/
│       └── main.js        # JavaScript functionality
├── app.py                  # Web application entry point
├── requirements.txt        # Python dependencies
├── README.md              # Project documentation
├── CLAUDE.md             # This file
└── .gitignore            # Git ignore rules
```

## Development Guidelines

### Code Style
- Follow PEP 8 Python style guide
- Use meaningful variable and function names
- Add docstrings to all functions and classes
- Keep functions focused and small
- Use type hints where appropriate

### Architecture
- **skill.py**: Core skill logic, stateless functions
- **web_app.py**: Flask routes and web interface
- **Templates**: Bootstrap 5 with custom styling
- **Static assets**: Modular CSS and JavaScript

### AI Integration
- Support both OpenAI and Anthropic Claude APIs
- Configurable via environment variables or web interface
- Fallback responses for demo purposes
- Error handling for API failures

### Data Management
- Store study plans in memory (can be extended to database)
- No persistent storage in current version
- Export/import functionality planned

## Key Features

1. **Study Plan Creation**
   - Personalized based on exam date, target score, daily hours
   - Three-phase approach: Foundation, Practice, Final Review
   - Adaptive scheduling based on time constraints

2. **AI Question Answering**
   - Subject-specific responses
   - Related topics and resources
   - Confidence scoring

3. **Practice Question Generation**
   - Customizable by subject and topic
   - Multiple difficulty levels
   - Various question types

4. **Web Interface**
   - Responsive Bootstrap 5 design
   - Mobile-friendly
   - Progressive enhancement with JavaScript

## OpenCode Integration

### Skill Commands
- `/create-study-plan subject exam_date target_score daily_hours`
- `/ask-study-question your_question [subject]`
- `/generate-practice subject topic [count]`

### API Endpoints
- `/api/cli/create-plan` - Create study plans
- `/api/cli/ask-question` - Ask AI questions
- `/api/cli/generate-practice` - Generate practice questions

### Plugin Manifest
Located in `.claude-plugin/plugin.json` with:
- Skill metadata and description
- Command definitions
- Author information
- Version tracking

## Deployment Options

### 1. OpenCode Skill
- Place in OpenCode skills directory
- Automatic detection via plugin.json
- Command-line interface access

### 2. Web Application
- Deploy as Flask app
- Access via web browser
- Full feature set with UI

### 3. Docker Container
- Containerized deployment
- Environment variable configuration
- Scalable web service

## Environment Variables

```bash
# Flask Configuration
FLASK_DEBUG=True/False
FLASK_ENV=development/production
SECRET_KEY=your-secret-key

# Server Configuration
HOST=0.0.0.0
PORT=5000

# AI Configuration
AI_API_KEY=your-api-key
AI_PROVIDER=openai/claude
AI_MODEL=gpt-3.5-turbo

# Database (future)
DATABASE_URL=sqlite:///app.db
```

## Development Setup

```bash
# Clone repository
git clone https://github.com/krrb2006/exam-revision-skill.git
cd exam-revision-skill

# Create virtual environment
python -m venv venv
source venv/bin/activate  # Linux/Mac
# or
venv\Scripts\activate     # Windows

# Install dependencies
pip install -r requirements.txt

# Run development server
python app.py

# Access web interface
open http://localhost:5000
```

## Testing

```bash
# Run skill commands directly
python src/skill.py create-study-plan Math 2024-06-15 85 3
python src/skill.py ask-question "How do I solve quadratic equations?" Math
python src/skill.py generate-practice Math Algebra 5

# Test web API
curl "http://localhost:5000/api/cli/create-plan?subject=Math&exam_date=2024-06-15&target_score=85&daily_hours=3"
```

## Future Enhancements

- Database integration for persistent storage
- User authentication and profiles
- Advanced AI model integration
- Mobile app companion
- Study group collaboration features
- Progress analytics and reporting
- Calendar integration
- Notification system

## Contributing

1. Fork the repository
2. Create feature branch: `git checkout -b feature/new-feature`
3. Commit changes: `git commit -am 'Add new feature'`
4. Push to branch: `git push origin feature/new-feature`
5. Submit pull request

## Version History

- v1.0.0: Initial release with core features
- Planned: v1.1.0 - Database integration
- Planned: v1.2.0 - Advanced AI features
- Planned: v2.0.0 - Mobile app integration

## Support

- GitHub Issues: https://github.com/krrb2006/exam-revision-skill/issues
- Documentation: README.md
- Code examples: See src/ directory

## License

MIT License - see LICENSE file for details