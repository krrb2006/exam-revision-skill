# 🚀 Quick Start - Exam Revision Assistant Skill

## 🎯 For Your Specific Setup

Since you mentioned using Gitee first and then syncing to GitHub, here's your personalized setup guide.

### 📋 Prerequisites Check

```bash
# Check if you have the necessary tools
python --version          # Should show Python 3.7+
pip --version             # Should show pip version
git --version             # Should show git version
```

### 🔧 Step 1: Setup Your Environment

```bash
# Navigate to your project
cd exam-revision-skill

# Make deploy script executable (if on Linux/Mac)
chmod +x deploy.sh

# Setup development environment
./deploy.sh setup
```

### 🌏 Step 2: Initialize Gitee Repository

1. **Create Repository on Gitee**
   - Go to: https://gitee.com/krrb2006
   - Click "+" → "New Repository"
   - Name: `exam-revision-skill`
   - Description: `AI-powered exam revision planning and study assistance tool`
   - Choose: Public or Private
   - Don't initialize with README
   - License: MIT
   - Click "Create"

2. **Push Your Code to Gitee**
   ```bash
   # Initialize git (if not already done)
   git init

   # Add all files
   git add .

   # Create initial commit
   git commit -m "🎉 Initial commit: Exam Revision Assistant Skill"

   # Add Gitee as remote
   git remote add origin https://gitee.com/krrb2006/exam-revision-skill.git

   # Push to Gitee
   git push -u origin master
   # If you get an error about branch name, try:
   # git push -u origin main
   ```

### 🐙 Step 3: Setup GitHub Repository

1. **Create Repository on GitHub**
   - Go to: https://github.com/krrb2006
   - Click "+" → "New repository"
   - Name: `exam-revision-skill`
   - Description: `AI-powered exam revision planning and study assistance tool`
   - Choose: Public or Private
   - Don't initialize with README
   - License: MIT
   - Click "Create repository"

2. **Add GitHub as Second Remote**
   ```bash
   # Add GitHub remote (using 'github' as name to distinguish from 'origin')
   git remote add github https://github.com/krrb2006/exam-revision-skill.git

   # Push to GitHub
   git push -u github master
   # If you get an error about branch name, try:
   # git push -u github main
   ```

### 🔄 Step 4: Setup Synchronization

```bash
# Create sync script
cat > sync-to-github.sh << 'EOF'
#!/bin/bash

echo "🔄 Syncing to GitHub..."
git push github master 2>/dev/null || echo "⚠️ GitHub sync failed"
echo "✅ Sync completed"
EOF

# Make it executable
chmod +x sync-to-github.sh

# Test the sync
./sync-to-github.sh
```

### 🚀 Step 5: Test Your Setup

```bash
# Test the skill locally
./deploy.sh dev

# In another terminal, test the CLI
python src/skill.py create-study-plan Math 2024-12-31 85 3
python src/skill.py ask-question "How do I solve quadratic equations?" Math
python src/skill.py generate-practice Math Algebra 5
```

### 🌐 Step 6: Access Your Web Application

1. **Start the web server**
   ```bash
   python app.py
   ```

2. **Open in browser**
   - Go to: http://localhost:5000
   - You should see the Exam Revision Assistant interface

3. **Test features**
   - Create a study plan
   - Ask AI questions
   - Generate practice questions

### 📱 Step 7: OpenCode Integration

```bash
# Copy skill to OpenCode plugins directory
# (Assuming default OpenCode installation)
cp -r .claude-plugin/* ~/.claude/plugins/

# Restart Claude Code if running
# Test the skill commands:
# /create-study-plan Mathematics 2024-12-31 85 3
# /ask-study-question How do I solve quadratic equations?
# /generate-practice Mathematics Algebra
```

### 🔄 Step 8: Daily Development Workflow

```bash
# 1. Start your work session
cd exam-revision-skill
git pull origin master  # Get latest from Gitee

# 2. Create feature branch
git checkout -b feature/your-feature-name

# 3. Make changes and test
./deploy.sh dev  # Test locally

# 4. Commit changes
git add .
git commit -m "✨ Add your feature"

# 5. Push to Gitee
git push origin feature/your-feature-name

# 6. Sync to GitHub (optional, can be automated)
./sync-to-github.sh

# 7. Create Pull Request on Gitee
# Go to: https://gitee.com/krrb2006/exam-revision-skill/pulls

# 8. After merge, update both remotes
git checkout master
git pull origin master
./sync-to-github.sh
```

### 🎯 Step 9: Deployment Options

#### Option A: Local Development
```bash
./deploy.sh dev
```

#### Option B: Production Server
```bash
# Setup production environment
./deploy.sh prod

# Run with Gunicorn (production server)
gunicorn --bind 0.0.0.0:5000 --workers 4 'src.web_app:app'
```

#### Option C: Docker (if available)
```bash
# Build Docker image
docker build -t exam-revision-skill .

# Run container
docker run -p 5000:5000 exam-revision-skill
```

### 📊 Step 10: Monitor Your Repositories

Check status:
```bash
# Show all remotes
git remote -v

# Check sync status
git status

# Compare branches
git log --oneline origin/master..github/master
```

### 🔧 Common Issues & Solutions

**Issue 1: Authentication Failed**
```bash
# Check your git credentials
git config --list | grep credential

# Update remote URLs if needed
git remote set-url origin https://gitee.com/krrb2006/exam-revision-skill.git
git remote set-url github https://github.com/krrb2006/exam-revision-skill.git
```

**Issue 2: Branch Name Mismatch**
```bash
# If you get branch name errors, check current branch
git branch

# Rename if needed
git branch -m master main  # or vice versa
```

**Issue 3: Large File Issues**
```bash
# Check for large files
git ls-files | xargs wc -l | sort -nr | head -10

# Remove large files if accidentally committed
git filter-branch --tree-filter 'rm -f large-file.zip' HEAD
```

### 🎉 You're Ready!

Your Exam Revision Assistant Skill is now:
- ✅ Set up on Gitee (primary)
- ✅ Synced to GitHub (secondary)
- ✅ Ready for local development
- ✅ Configured for OpenCode integration
- ✅ Deployed as web application

**Next Steps:**
1. 🎯 Test all features locally
2. 🌐 Deploy to a cloud service (optional)
3. 📱 Share with students who need study assistance
4. 🔧 Add more AI features and integrations

**Need Help?**
- Check GIT_SETUP.md for detailed instructions
- Review CLAUDE.md for development guidelines
- Open an issue on Gitee: https://gitee.com/krrb2006/exam-revision-skill/issues

Happy coding and good luck with your exam revision assistant! 🎓✨