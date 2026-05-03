// Exam Revision Assistant - Demo JavaScript

// Demo functionality for static website
document.addEventListener('DOMContentLoaded', function() {
    console.log('🎓 Exam Revision Assistant Demo Loaded');
    setupDemoButtons();
});

function setupDemoButtons() {
    console.log('Demo buttons configured');
}

// Demo functions
window.showDemo = function(type) {
    const demoContent = document.getElementById('demo-content');
    const demoText = document.getElementById('demo-text');

    let content = '';

    switch(type) {
        case 'plan':
            content = `
                <h4 class="text-primary">📚 智能学习计划演示</h4>
                <p><strong>输入：</strong> 科目=高等数学, 考试日期=2026-06-15, 目标分数=85, 每日时间=3小时</p>
                <p><strong>AI生成计划：</strong></p>
                <ul>
                    <li><strong>基础学习阶段</strong> (17天, 52.2小时): 核心概念学习、笔记整理、概念图制作</li>
                    <li><strong>强化练习阶段</strong> (8天, 26.1小时): 习题练习、历年试题、小组学习</li>
                    <li><strong>冲刺复习阶段</strong> (4天, 8.7小时): 快速复习、薄弱环节、模拟考试</li>
                </ul>
                <p class="text-success"><i class="fas fa-check-circle"></i> 计划已生成！包含每日具体学习安排。</p>
            `;
            break;

        case 'ai':
            content = `
                <h4 class="text-success">🤖 AI智能答疑演示</h4>
                <p><strong>问题：</strong> "如何解二次方程？"</p>
                <p><strong>AI回答：</strong></p>
                <div class="alert alert-info">
                    <p>解二次方程 ax² + bx + c = 0 的主要方法：</p>
                    <ol>
                        <li><strong>因式分解法</strong>：将方程分解为两个一次因式的乘积</li>
                        <li><strong>配方法</strong>：通过配方转化为完全平方形式</li>
                        <li><strong>公式法</strong>：使用求根公式 x = (-b ± √(b²-4ac)) / 2a</li>
                    </ol>
                    <p><strong>推荐练习</strong>：从简单的一元二次方程开始，逐步提高难度。</p>
                </div>
                <p><strong>相关主题：</strong> 代数基础、函数图像、韦达定理</p>
                <p><strong>置信度：</strong> 95%</p>
            `;
            break;

        case 'practice':
            content = `
                <h4 class="text-warning">📝 练习题生成演示</h4>
                <p><strong>参数：</strong> 科目=数学, 主题=代数, 数量=3</p>
                <p><strong>生成的练习题：</strong></p>
                <div class="row">
                    <div class="col-md-4">
                        <div class="card mb-2">
                            <div class="card-body">
                                <h6>题目 1 <span class="badge bg-success">简单</span></h6>
                                <p class="small">解方程：x² - 5x + 6 = 0</p>
                                <span class="badge bg-info">选择题</span>
                                <span class="badge bg-warning">5分</span>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="card mb-2">
                            <div class="card-body">
                                <h6>题目 2 <span class="badge bg-warning">中等</span></h6>
                                <p class="small">已知二次函数f(x)=ax²+bx+c，求参数关系</p>
                                <span class="badge bg-info">简答题</span>
                                <span class="badge bg-warning">10分</span>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="card mb-2">
                            <div class="card-body">
                                <h6>题目 3 <span class="badge bg-danger">困难</span></h6>
                                <p class="small">结合实际问题建立二次方程模型并求解</p>
                                <span class="badge bg-info">解答题</span>
                                <span class="badge bg-warning">15分</span>
                            </div>
                        </div>
                    </div>
                </div>
                <p class="text-success"><i class="fas fa-check-circle"></i> 题目已生成！包含详细解析和评分标准。</p>
            `;
            break;
    }

    demoText.innerHTML = content;
    demoContent.style.display = 'block';
    demoContent.scrollIntoView({ behavior: 'smooth', block: 'center' });
};

window.showDeployInfo = function(platform) {
    const guides = {
        'vercel': {
            title: '🚀 Vercel 部署',
            content: `
                <p><strong>Vercel 是最简单的部署方案：</strong></p>
                <ol>
                    <li>访问 <a href="https://vercel.com" target="_blank">vercel.com</a> 注册账号</li>
                    <li>点击 "New Project" 导入 GitHub 仓库</li>
                    <li>选择 exam-revision-skill 仓库</li>
                    <li>配置环境变量（可选）</li>
                    <li>点击 "Deploy" 完成部署</li>
                </ol>
                <p class="text-success">优势：最简单、免费额度足够、全球CDN</p>
            `
        },
        'render': {
            title: '☁️ Render 部署',
            content: `
                <p><strong>Render 提供完整的服务：</strong></p>
                <ol>
                    <li>访问 <a href="https://render.com" target="_blank">render.com</a> 注册账号</li>
                    <li>点击 "New" → "Web Service"</li>
                    <li>连接 GitHub 仓库</li>
                    <li>配置启动命令：gunicorn src.web_app:app</li>
                    <li>点击 "Create Web Service"</li>
                </ol>
                <p class="text-success">优势：功能完整、免费计划不错</p>
            `
        },
        'railway': {
            title: '🚄 Railway 部署',
            content: `
                <p><strong>Railway 提供现代化部署：</strong></p>
                <ol>
                    <li>访问 <a href="https://railway.app" target="_blank">railway.app</a> 注册账号</li>
                    <li>点击 "New Project"</li>
                    <li>选择 "Deploy from GitHub repo"</li>
                    <li>选择你的仓库</li>
                    <li>Railway 会自动检测并部署</li>
                </ol>
                <p class="text-success">优势：按使用付费、自动扩缩容、Docker支持</p>
            `
        }
    };

    const guide = guides[platform];
    if (!guide) return;

    // Create modal
    const modal = document.createElement('div');
    modal.className = 'modal fade show';
    modal.style.display = 'block';
    modal.innerHTML = `
        <div class="modal-dialog modal-lg">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title">${guide.title}</h5>
                    <button type="button" class="btn-close" onclick="this.closest('.modal').remove()"></button>
                </div>
                <div class="modal-body">
                    ${guide.content}
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" onclick="this.closest('.modal').remove()">关闭</button>
                </div>
            </div>
        </div>
        <div class="modal-backdrop fade show"></div>
    `;

    document.body.appendChild(modal);
};

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});