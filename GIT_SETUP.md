# 🚀 Repository Setup Guide

This guide will help you set up the Exam Revision Assistant Skill on Gitee and GitHub.

## 📋 Prerequisites

- Git installed on your system
- Gitee account: https://gitee.com/krrb2006
- GitHub account: https://github.com/krrb2006
- SSH keys configured (recommended)

## 🔧 Step 1: Initialize Local Repository

```bash
# Navigate to your project directory
cd exam-revision-skill

# Initialize git repository
git init

# Add all files
git add .

# Create initial commit
git commit -m "🎉 Initial commit: Exam Revision Assistant Skill"
```

## 🌏 Step 2: Setup Gitee Repository

### Option A: Create New Repository on Gitee

1. Go to https://gitee.com/krrb2006
2. Click "+" → "New Repository"
3. Fill in repository details:
   - Repository name: `exam-revision-skill`
   - Description: `AI-powered exam revision planning and study assistance tool for college students`
   - Visibility: Public or Private (your choice)
   - Initialize with README: No
   - Add .gitignore: No
   - License: MIT License
4. Click "Create"

### Option B: Push to Existing Repository

```bash
# Add Gitee remote
git remote add origin https://gitee.com/krrb2006/exam-revision-skill.git

# Push to Gitee
git push -u origin master
# or if you're on main branch:
git push -u origin main
```

## 🐙 Step 3: Setup GitHub Repository

### Option A: Create New Repository on GitHub

1. Go to https://github.com/krrb2006
2. Click "+" → "New repository"
3. Fill in repository details:
   - Repository name: `exam-revision-skill`
   - Description: `AI-powered exam revision planning and study assistance tool for college students`
   - Visibility: Public or Private
   - Initialize with README: No
   - Add .gitignore: No
   - License: MIT License
4. Click "Create repository"

### Option B: Push to Existing Repository

```bash
# Add GitHub remote
git remote add github https://github.com/krrb2006/exam-revision-skill.git

# Push to GitHub
git push -u github master
# or if you're on main branch:
git push -u github main
```

## 🔄 Step 4: Synchronize Between Gitee and GitHub

### Method 1: Manual Sync (Simple)

```bash
# Pull latest changes from Gitee
git pull origin master

# Push to GitHub
git push github master
```

### Method 2: Automatic Sync with Git Hooks

Create a post-commit hook to automatically sync:

```bash
# Create post-commit hook
cat > .git/hooks/post-commit << 'EOF'
#!/bin/bash

echo "🔄 Syncing to GitHub..."
git push github master 2>/dev/null || echo "⚠️ GitHub sync failed"
EOF

# Make it executable
chmod +x .git/hooks/post-commit
```

### Method 3: Using GitHub Actions (Advanced)

Create `.github/workflows/sync-to-github.yml`:

```yaml
name: Sync to GitHub

on:
  push:
    branches: [ master, main ]

jobs:
  sync:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v3
      with:
        fetch-depth: 0

    - name: Sync to GitHub
      run: |
        git remote add github https://${{ secrets.GITHUB_TOKEN }}@github.com/krrb2006/exam-revision-skill.git
        git push github HEAD:master
```

## 🔐 Step 5: Configure Authentication

### SSH Keys (Recommended)

```bash
# Generate SSH key (if you don't have one)
ssh-keygen -t ed25519 -C "your_email@example.com"

# Add to Gitee:
# 1. Copy public key: cat ~/.ssh/id_ed25519.pub
# 2. Go to Gitee Settings → SSH Public Keys
# 3. Add new key

# Add to GitHub:
# 1. Copy public key: cat ~/.ssh/id_ed25519.pub
# 2. Go to GitHub Settings → SSH and GPG keys
# 3. Add new SSH key

# Update remotes to use SSH
git remote set-url origin git@gitee.com:krrb2006/exam-revision-skill.git
git remote set-url github git@github.com:krrb2006/exam-revision-skill.git
```

### Personal Access Tokens (Alternative)

```bash
# Gitee Personal Access Token
# 1. Go to Gitee Settings → Personal Access Tokens
# 2. Create new token with repo permissions
# 3. Use in URL: https://<token>@gitee.com/krrb2006/exam-revision-skill.git

# GitHub Personal Access Token
# 1. Go to GitHub Settings → Developer settings → Personal access tokens
# 2. Create new token with repo permissions
# 3. Use in URL: https://<token>@github.com/krrb2006/exam-revision-skill.git
```

## 📝 Step 6: Update Repository Information

### Update README.md

Edit the README.md to include your repository URLs:

```markdown
## 🔗 Repository Links

- **Gitee**: https://gitee.com/krrb2006/exam-revision-skill
- **GitHub**: https://github.com/krrb2006/exam-revision-skill

## 🚀 Quick Start

### From Gitee:
git clone https://gitee.com/krrb2006/exam-revision-skill.git

### From GitHub:
git clone https://github.com/krrb2006/exam-revision-skill.git
```

## 🛠️ Step 7: Development Workflow

### Daily Development

```bash
# Start your work
git checkout -b feature/new-feature

# Make changes and commit
git add .
git commit -m "✨ Add new feature"

# Push to Gitee (primary)
git push origin feature/new-feature

# Sync to GitHub (if using manual sync)
git push github feature/new-feature

# Create Pull Request on Gitee
# After review and merge:
git checkout master
git pull origin master
git push github master  # Sync to GitHub
```

### Release Management

```bash
# Create release branch
git checkout -b release/v1.0.0

# Update version numbers, changelog, etc.
git add .
git commit -m "📦 Prepare v1.0.0 release"

# Merge to master
git checkout master
git merge release/v1.0.0

# Create tag
git tag -a v1.0.0 -m "🎉 Version 1.0.0 release"

# Push to both repositories
git push origin master --tags
git push github master --tags
```

## 🔄 Step 8: Automated Synchronization Script

Create `sync-repos.sh`:

```bash
#!/bin/bash

# Sync script for Gitee ↔ GitHub synchronization

echo "🔄 Syncing repositories..."

# Fetch from Gitee
git fetch origin

# Push to GitHub
git push github master
git push github --tags

# If on a feature branch
CURRENT_BRANCH=$(git branch --show-current)
if [ "$CURRENT_BRANCH" != "master" ] && [ "$CURRENT_BRANCH" != "main" ]; then
    git push github "$CURRENT_BRANCH"
fi

echo "✅ Sync completed"
```

Make it executable:
```bash
chmod +x sync-repos.sh
```

## 📊 Step 9: Repository Statistics

### Check Repository Status

```bash
# Show all remotes
git remote -v

# Show branch status
git status

# Show recent commits
git log --oneline -10

# Compare with remotes
git diff origin/master
```

### Monitor Sync Status

```bash
# Check if local is ahead/behind remotes
git status -sb

# Detailed comparison
git rev-list --left-right --count origin/master...github/master
```

## 🚨 Troubleshooting

### Common Issues

1. **Authentication Failed**
   ```bash
   # Check SSH connection
   ssh -T git@gitee.com
   ssh -T git@github.com
   ```

2. **Merge Conflicts**
   ```bash
   # Resolve conflicts manually
   git status  # See conflicted files
   # Edit files to resolve conflicts
   git add .
   git commit -m "🔧 Resolve merge conflicts"
   ```

3. **Detached HEAD**
   ```bash
   git checkout master
   ```

4. **Large Files**
   ```bash
   # Check large files
   git rev-list --objects --all | git cat-file --batch-check='%(objecttype) %(objectname) %(objectsize) %(rest)' | awk '/^blob/ {print substr($0,length($1))}' | sort --numeric-sort --key=2 | tail -n 10
   ```

## 📚 Additional Resources

- [Gitee Documentation](https://gitee.com/help)
- [GitHub Documentation](https://docs.github.com)
- [Git Documentation](https://git-scm.com/doc)
- [OpenCode Skill Development](https://docs.anthropic.com/claude-code)

## 🎉 You're All Set!

Your Exam Revision Assistant Skill is now properly configured with:
- ✅ Local Git repository
- ✅ Gitee remote repository
- ✅ GitHub remote repository
- ✅ Synchronization setup
- ✅ Development workflow

Happy coding! 🎓✨