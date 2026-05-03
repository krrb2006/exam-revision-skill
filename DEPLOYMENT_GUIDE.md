# 🚀 Exam Revision Assistant 部署指南

## 快速部署（5分钟）

### 方法一：Vercel 一键部署（推荐）

1. **Fork 仓库**
   - 访问 [exam-revision-skill](https://github.com/krrb2006/exam-revision-skill)
   - 点击右上角的 "Fork" 按钮
   - 选择你的 GitHub 账户

2. **Vercel 部署**
   - 访问 [vercel.com](https://vercel.com)
   - 使用 GitHub 账号登录
   - 点击 "Add New..." → "Project"
   - 选择你 fork 的 exam-revision-skill 仓库
   - 点击 "Deploy"

3. **等待部署完成**
   - Vercel 会自动检测 Flask 应用
   - 部署完成后会提供访问 URL
   - 🎉 部署完成！

### 方法二：Render 部署

1. **准备工作**
   ```bash
   # Fork 仓库到你的 GitHub
   git clone https://github.com/krrb2006/exam-revision-skill.git
   cd exam-revision-skill
   ```

2. **Render 配置**
   - 访问 [render.com](https://render.com)
   - 登录并点击 "New" → "Web Service"
   - 连接你的 GitHub 仓库
   - 配置如下：
     - **Name**: exam-revision-assistant
     - **Region**: 选择最近的地区
     - **Branch**: main
     - **Runtime**: Python 3
     - **Build Command**: `pip install -r requirements.txt`
     - **Start Command**: `gunicorn app:app`

3. **环境变量**（可选）
   ```
   FLASK_APP=app.py
   FLASK_ENV=production
   PORT=8080
   ```

### 方法三：Railway 部署

1. **Railway 设置**
   - 访问 [railway.app](https://railway.app)
   - 使用 GitHub 登录
   - 点击 "New Project"
   - 选择 "Deploy from GitHub repo"
   - 选择你的 exam-revision-skill 仓库

2. **自动部署**
   - Railway 会自动检测 Python 项目
   - 会自动安装依赖并启动应用
   - 无需额外配置

## 详细配置

### 环境变量配置

#### 必需配置
```bash
FLASK_APP=app.py
FLASK_ENV=production
```

#### 可选配置
```bash
# AI API 配置
OPENAI_API_KEY=your-openai-key
CLAUDE_API_KEY=your-claude-key

# Flask 配置
SECRET_KEY=your-secret-key-here
PORT=5000
```

### 域名配置（可选）

1. **自定义域名**
   - 在部署平台设置中配置自定义域名
   - 添加 DNS 记录
   - 等待 SSL 证书生成

2. **HTTPS 重定向**
   ```python
   # 在 app.py 中添加
   from flask_talisman import Talisman
   Talisman(app)
   ```

## 部署后检查

### 功能测试

1. **访问首页**
   - 打开部署的 URL
   - 确认页面正常加载
   - 检查所有功能按钮

2. **测试核心功能**
   - 点击 "创建学习计划" 按钮
   - 点击 "AI答疑" 按钮
   - 点击 "生成练习题" 按钮
   - 确认演示内容正常显示

3. **检查响应速度**
   - 页面加载时间应在 3 秒内
   - 按钮点击响应应即时

### 常见问题解决

#### 1. 502 Bad Gateway
```bash
# 检查应用是否正确启动
# 确保端口配置正确
PORT=8080  # Railway 默认端口
gunicorn app:app -b 0.0.0.0:$PORT
```

#### 2. 依赖安装失败
```bash
# 检查 requirements.txt 格式
pip install --upgrade pip
pip install -r requirements.txt
```

#### 3. 静态文件加载失败
```bash
# 确保静态文件路径正确
# 检查 templates/ 和 static/ 目录结构
```

#### 4. 内存不足
```bash
# 优化部署配置
# 使用轻量级服务器
# 减少不必要的依赖
```

## 性能优化

### 1. 缓存配置
```python
# 在 Flask 应用中添加缓存
from flask_caching import Cache

cache = Cache(app, config={
    'CACHE_TYPE': 'simple'
})
```

### 2. 静态文件优化
```html
<!-- 使用 CDN 加载静态资源 -->
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.1.3/dist/css/bootstrap.min.css" rel="stylesheet">
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.1.3/dist/js/bootstrap.bundle.min.js"></script>
```

### 3. 数据库优化
```python
# 使用轻量级数据存储
import json

# 简单的 JSON 文件存储
def save_data(data, filename):
    with open(filename, 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
```

## 监控和维护

### 1. 日志监控
```python
import logging

# 配置日志
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s %(levelname)s %(message)s'
)
```

### 2. 健康检查
```python
@app.route('/health')
def health_check():
    return jsonify({
        'status': 'healthy',
        'timestamp': datetime.now().isoformat()
    })
```

### 3. 自动备份
```bash
# 创建定期备份脚本
#!/bin/bash
# backup.sh
git add .
git commit -m "自动备份: $(date)"
git push origin main
```

## 更新和升级

### 1. 代码更新
```bash
# 拉取最新代码
git pull origin main

# 重新部署（在部署平台触发重新部署）
```

### 2. 依赖更新
```bash
# 更新 requirements.txt
pip freeze > requirements.txt

# 提交更新
git add requirements.txt
git commit -m "更新依赖"
git push origin main
```

## 安全建议

### 1. API 密钥保护
```python
# 使用环境变量
import os
api_key = os.environ.get('OPENAI_API_KEY')
```

### 2. 输入验证
```python
# 验证用户输入
from flask import request

def validate_input(data):
    if not data or len(data) > 1000:
        return False
    return True
```

### 3. 访问限制
```python
# 添加速率限制
from flask_limiter import Limiter

limiter = Limiter(
    app,
    key_func=get_remote_address,
    default_limits=["200 per day", "50 per hour"]
)
```

## 联系和支持

### 遇到问题？

1. **查看文档**
   - README.md
   - API_CONFIGURATION.md
   - DEPLOYMENT_CHECKLIST.md

2. **检查日志**
   - 部署平台提供的日志信息
   - 应用运行日志

3. **寻求帮助**
   - 提交 GitHub Issue
   - 查看社区讨论
   - 联系项目维护者

---

🎓 **祝你部署成功！让 AI 助力学习，让技术改变教育！** ✨
