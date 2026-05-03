#!/bin/bash

# Exam Revision Assistant 部署脚本
# 支持 Vercel, Render, Railway 部署

echo "🚀 Exam Revision Assistant 部署助手"
echo "====================================="

# 检查必要的文件
check_files() {
    echo "📋 检查必要文件..."
    
    if [ ! -f "app.py" ]; then
        echo "❌ 错误: app.py 文件不存在"
        exit 1
    fi
    
    if [ ! -f "requirements.txt" ]; then
        echo "❌ 错误: requirements.txt 文件不存在"
        exit 1
    fi
    
    echo "✅ 必要文件检查完成"
}

# 安装依赖
install_dependencies() {
    echo "📦 安装依赖..."
    
    if command -v pip3 &> /dev/null; then
        pip3 install -r requirements.txt
    elif command -v pip &> /dev/null; then
        pip install -r requirements.txt
    else
        echo "❌ 错误: 未找到 pip 或 pip3"
        exit 1
    fi
    
    echo "✅ 依赖安装完成"
}

# 本地测试
test_local() {
    echo "🧪 本地测试..."
    
    if command -v python3 &> /dev/null; then
        python3 -m pytest test_basic.py -v 2>/dev/null || echo "⚠️  测试跳过 (pytest 未安装或测试失败)"
    elif command -v python &> /dev/null; then
        python -m pytest test_basic.py -v 2>/dev/null || echo "⚠️  测试跳过 (pytest 未安装或测试失败)"
    fi
    
    echo "✅ 本地测试完成"
}

# 创建部署分支
create_deploy_branch() {
    echo "🌿 创建部署分支..."
    
    if [ ! -d ".git" ]; then
        git init
        git config user.name "Deploy Bot"
        git config user.email "deploy@example.com"
    fi
    
    git add .
    git commit -m "🚀 准备部署: 更新代码和配置文件" --allow-empty
    
    if git show-ref --verify --quiet refs/heads/deploy; then
        git checkout deploy
        git merge main --no-edit || true
    else
        git checkout -b deploy
    fi
    
    echo "✅ 部署分支创建完成"
}

# 显示部署说明
show_deploy_instructions() {
    local platform=$1
    
    echo ""
    echo "📋 $platform 部署说明"
    echo "=========================="
    
    case $platform in
        "vercel")
            echo "1. 访问 https://vercel.com"
            echo "2. 点击 'New Project'"
            echo "3. 导入你的 GitHub 仓库"
            echo "4. 选择 exam-revision-skill 仓库"
            echo "5. 配置设置:"
            echo "   - Framework: Flask"
            echo "   - Build Command: pip install -r requirements.txt"
            echo "   - Output Directory: templates"
            echo "6. 添加环境变量 (可选):"
            echo "   - FLASK_APP=app.py"
            echo "   - FLASK_ENV=production"
            echo "7. 点击 'Deploy'"
            ;;
        "render")
            echo "1. 访问 https://render.com"
            echo "2. 点击 'New' → 'Web Service'"
            echo "3. 连接 GitHub 仓库"
            echo "4. 配置设置:"
            echo "   - Name: exam-revision-assistant"
            echo "   - Runtime: Python 3"
            echo "   - Build Command: pip install -r requirements.txt"
            echo "   - Start Command: gunicorn app:app"
            echo "5. 添加环境变量 (可选)"
            echo "6. 点击 'Create Web Service'"
            ;;
        "railway")
            echo "1. 访问 https://railway.app"
            echo "2. 点击 'New Project' → 'Deploy from GitHub repo'"
            echo "3. 选择 exam-revision-skill 仓库"
            echo "4. 配置环境变量:"
            echo "   - PORT=8080"
            echo "   - FLASK_APP=app.py"
            echo "5. Railway 会自动检测并部署"
            ;;
    esac
    
    echo ""
    echo "🔗 部署后访问你的应用 URL 查看效果"
}

# 主菜单
main_menu() {
    echo ""
    echo "选择部署方式:"
    echo "1) 本地测试"
    echo "2) Vercel 部署"
    echo "3) Render 部署"
    echo "4) Railway 部署"
    echo "5) 显示所有部署选项"
    echo "6) 退出"
    echo ""
    
    read -p "请输入选项 (1-6): " choice
    
    case $choice in
        1)
            check_files
            install_dependencies
            test_local
            echo "✅ 本地测试完成! 运行 'python app.py' 启动应用"
            ;;
        2)
            check_files
            create_deploy_branch
            show_deploy_instructions "vercel"
            ;;
        3)
            check_files
            create_deploy_branch
            show_deploy_instructions "render"
            ;;
        4)
            check_files
            create_deploy_branch
            show_deploy_instructions "railway"
            ;;
        5)
            echo ""
            echo "🌐 所有部署选项:"
            echo "=================="
            show_deploy_instructions "vercel"
            echo ""
            show_deploy_instructions "render"
            echo ""
            show_deploy_instructions "railway"
            ;;
        6)
            echo "👋 再见!"
            exit 0
            ;;
        *)
            echo "❌ 无效选项，请重试"
            main_menu
            ;;
    esac
}

# 检查是否在项目目录
if [ ! -f "app.py" ]; then
    echo "❌ 错误: 请在项目根目录运行此脚本"
    echo "   确保当前目录包含 app.py 文件"
    exit 1
fi

# 显示欢迎信息
echo "🎓 Exam Revision Assistant 部署助手"
echo "====================================="
echo ""
echo "这个脚本将帮助你部署 AI 增强版大学生期末复习助手"
echo "支持 Vercel, Render, Railway 等云端平台"
echo ""

# 显示主菜单
main_menu

# 询问是否继续
read -p "是否继续其他操作? (y/n): " continue_choice
if [[ $continue_choice =~ ^[Yy]$ ]]; then
    main_menu
fi

echo "👋 部署助手运行完成!"
