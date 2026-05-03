# ⚡ Exam Revision Assistant 快速开始指南

## 🎯 5分钟快速部署

### 方法一：Vercel 一键部署（最简单）

1. **点击部署按钮**
   
   [![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?s=https%3A%2F%2Fgithub.com%2Fkrrb2006%2Fexam-revision-skill)

2. **授权 GitHub**
   - 使用 GitHub 账户登录 Vercel
   - 授权访问你的仓库

3. **选择仓库**
   - 选择 exam-revision-skill 仓库
   - 点击 "Deploy"

4. **等待部署**
   - Vercel 会自动检测和部署
   - 完成后会显示你的应用 URL

### 方法二：Render 快速部署

1. **访问 Render**
   - 打开 [render.com](https://render.com)
   - 使用 GitHub 登录

2. **创建 Web Service**
   - 点击 "New" → "Web Service"
   - 选择 exam-revision-skill 仓库

3. **配置设置**
   ```
   Name: exam-revision-assistant
   Runtime: Python 3
   Build Command: pip install -r requirements.txt
   Start Command: gunicorn app:app
   ```

4. **部署**
   - 点击 "Create Web Service"
   - 等待部署完成

## 🚀 本地快速启动

### 前提条件
- Python 3.7+
- pip (Python 包管理器)

### 步骤

1. **克隆仓库**
   ```bash
   git clone https://github.com/krrb2006/exam-revision-skill.git
   cd exam-revision-skill
   ```

2. **安装依赖**
   ```bash
   pip install -r requirements.txt
   ```

3. **启动应用**
   ```bash
   python app.py
   ```

4. **访问应用**
   - 打开浏览器
   - 访问 http://localhost:5000

## 🎮 功能快速体验

### 1. 在线演示
- 点击 "创建学习计划" 查看演示
- 点击 "AI答疑" 查看智能答疑
- 点击 "生成练习题" 查看题目生成

### 2. OpenCode 技能
在 Claude Code 中使用命令：
```bash
/create-study-plan 数学 2026-06-15 85 3
/ask-study-question 如何解二次方程？
/generate-practice 数学 代数 5
```

## 📱 移动端使用

### 响应式设计
- 直接在手机浏览器中打开
- 支持触摸操作
- 自适应布局

### PWA 支持
- 添加到主屏幕
- 离线访问（静态内容）
- 快速加载

## 🔧 常见配置

### 环境变量
```bash
# 必需配置
FLASK_APP=app.py
FLASK_ENV=production

# 可选配置
PORT=5000
SECRET_KEY=your-secret-key
```

### AI API 配置
```bash
# OpenAI
OPENAI_API_KEY=sk-...

# Claude
CLAUDE_API_KEY=sk-ant-...
```

## 🎨 自定义修改

### 修改页面标题
```html
<!-- 编辑 index.html -->
<title>🎓 你的应用名称</title>
```

### 修改配色方案
```css
/* 编辑 CSS */
:root {
    --primary-color: #你的颜色;
}
```

### 添加新功能
```python
# 在 app.py 中添加路由
@app.route('/new-feature')
def new_feature():
    return render_template('new_feature.html')
```

## 🚨 常见问题

### Q: 部署失败怎么办？
A: 检查以下几点：
1. requirements.txt 是否完整
2. app.py 是否有语法错误
3. 端口配置是否正确

### Q: 如何更新应用？
A: 
```bash
# 拉取最新代码
git pull origin main

# 重新部署（在部署平台触发）
```

### Q: 如何添加 AI 功能？
A: 
1. 获取 OpenAI 或 Claude API 密钥
2. 在设置页面配置 API
3. 开始使用 AI 功能

## 📞 获取帮助

### 文档资源
- 📖 [README.md](README.md) - 完整项目说明
- 🚀 [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) - 详细部署指南
- ✅ [DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md) - 部署检查清单

### 社区支持
- 🐛 GitHub Issues - 报告问题
- 💬 GitHub Discussions - 社区讨论
- 📧 邮件支持 - 联系维护者

### 快速联系
- GitHub: [@krrb2006](https://github.com/krrb2006)
- Gitee: [krrb2006](https://gitee.com/krrb2006)

## 🌟 成功部署后的建议

### 1. 测试所有功能
- [ ] 页面正常加载
- [ ] 演示功能正常
- [ ] 响应式设计正常

### 2. 分享你的应用
- 在社交媒体分享
- 邀请朋友试用
- 收集反馈意见

### 3. 持续改进
- 监控应用性能
- 修复发现的问题
- 添加新功能

## 🎉 恭喜！

你已经成功部署了 Exam Revision Assistant！

现在你可以：
- 🎓 创建个性化学习计划
- 🤖 使用 AI 智能答疑
- 📝 生成练习题
- 🚀 分享给其他同学使用

---

**让AI助力学习，让技术改变教育！** ✨🎓

> 💡 **提示**: 如果遇到问题，请先查看文档，然后寻求社区帮助。我们很乐意协助你成功部署！
