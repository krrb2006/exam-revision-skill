# 🎓 Exam Revision Assistant - AI增强版大学生期末复习助手

智能学习计划制定 • AI答疑解惑 • 个性化练习题生成

## 🚀 快速开始

### 本地运行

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
打开浏览器访问: http://localhost:5000

### 云端部署

#### Vercel 部署（推荐）

1. Fork 此仓库到你的 GitHub 账户
2. 访问 [Vercel.com](https://vercel.com) 并注册账号
3. 点击 "New Project" → "Import Git Repository"
4. 选择你的 exam-revision-skill 仓库
5. 配置构建设置：
   - Framework Preset: Flask
   - Build Command: `pip install -r requirements.txt`
   - Output Directory: `templates`
   - Development Command: `python app.py`
6. 添加环境变量（可选）：
   - `FLASK_APP=app.py`
   - `FLASK_ENV=production`
7. 点击 "Deploy"

#### Render 部署

1. 访问 [Render.com](https://render.com) 并注册账号
2. 点击 "New" → "Web Service"
3. 连接你的 GitHub 仓库
4. 配置设置：
   - Name: exam-revision-assistant
   - Region: 选择最近的地区
   - Branch: main
   - Runtime: Python 3
   - Build Command: `pip install -r requirements.txt`
   - Start Command: `gunicorn app:app`
5. 添加环境变量（如果需要）
6. 点击 "Create Web Service"

#### Railway 部署

1. 访问 [Railway.app](https://railway.app) 并注册账号
2. 点击 "New Project" → "Deploy from GitHub repo"
3. 选择你的 exam-revision-skill 仓库
4. 配置环境变量：
   - `PORT=8080`
   - `FLASK_APP=app.py`
5. Railway 会自动检测 Python 项目并部署

## 📋 功能特色

### 📚 智能复习计划
- 根据考试时间、目标分数、可用时间自动生成个性化复习计划
- 科学分配学习阶段（基础学习、强化练习、冲刺复习）
- 智能难度调整，确保学习效率

### 🤖 AI智能助手
- 集成 OpenAI GPT 和 Claude AI
- 实时答疑解惑
- 个性化学习建议
- 多AI模型支持

### 📝 AI题目生成
- 智能题目生成
- 多难度分级（简单、中等、困难）
- 多种题型支持（选择题、简答题、解答题）
- 详细解析和评分标准

## 🛠️ 技术栈

- **前端**: HTML5, CSS3, Bootstrap 5, JavaScript
- **后端**: Python 3.11, Flask
- **AI集成**: OpenAI API, Anthropic Claude API
- **部署**: Vercel/Render/Railway

## 📁 项目结构

```
exam-revision-skill/
├── app.py                    # Flask应用主入口
├── exam_revision_assistant.py # 核心业务逻辑
├── ai_assistant.py           # AI助手模块
├── config_manager.py         # 配置管理
├── requirements.txt          # 依赖包
├── Dockerfile               # Docker配置
├── docker-compose.yml       # Docker编排
├── templates/               # Flask模板
│   ├── index.html          # 主页
│   ├── base.html           # 基础模板
│   ├── add_subject.html    # 添加科目页面
│   ├── ai_assistant.html   # AI助手页面
│   └── subject_detail.html  # 科目详情页面
├── static/                  # 静态文件
│   ├── css/                # 样式文件
│   ├── js/                 # JavaScript文件
│   └── images/             # 图片资源
├── revision_data/           # 复习数据存储
├── config/                  # 配置文件
└── ai_config/              # AI配置
```

## 🔧 配置说明

### AI API 配置

在设置页面配置你的 AI API 密钥：

1. **OpenAI API**
   - 获取 API Key: https://platform.openai.com/
   - 支持的模型: gpt-3.5-turbo, gpt-4

2. **Claude API**
   - 获取 API Key: https://console.anthropic.com/
   - 支持的模型: claude-3-haiku, claude-3-sonnet, claude-3-opus

### 环境变量

```bash
# Flask配置
FLASK_APP=app.py
FLASK_ENV=production
SECRET_KEY=your-secret-key

# AI配置（可选）
OPENAI_API_KEY=your-openai-api-key
CLAUDE_API_KEY=your-claude-api-key
```

## 🚀 OpenCode 技能使用

在 Claude Code 中直接使用命令：

```bash
# 创建学习计划
/create-study-plan 数学 2026-06-15 85 3

# AI答疑
/ask-study-question 如何解二次方程？

# 生成练习题
/generate-practice 数学 代数 5
```

## 📈 部署检查清单

- [ ] Fork 仓库到你的 GitHub
- [ ] 配置 AI API 密钥
- [ ] 选择合适的部署平台
- [ ] 配置环境变量
- [ ] 测试部署是否成功
- [ ] 配置自定义域名（可选）

## 🤝 贡献指南

1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 创建 Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情

## 🌟 支持项目

如果这个项目对你有帮助，请给个 ⭐ Star 支持！

## 📞 联系方式

- 作者: krrb2006
- GitHub: [@krrb2006](https://github.com/krrb2006)
- Gitee: [krrb2006](https://gitee.com/krrb2006)

---

让AI助力学习，让技术改变教育！🎓✨
