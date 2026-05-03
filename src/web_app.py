#!/usr/bin/env python3
"""
Web Application for Exam Revision Assistant Skill
Flask-based web interface for the study planning skill
"""

from flask import Flask, render_template, request, jsonify, redirect, url_for
from datetime import datetime
import json
import os
from skill import ExamRevisionSkill

app = Flask(__name__)
app.secret_key = os.environ.get('SECRET_KEY', 'exam-revision-secret-key')

# Initialize the skill
skill = ExamRevisionSkill()

@app.route('/')
def index():
    """Main dashboard page"""
    return render_template('index.html')

@app.route('/create-plan', methods=['GET', 'POST'])
def create_plan():
    """Create study plan page"""
    if request.method == 'POST':
        try:
            subject = request.form.get('subject')
            exam_date = request.form.get('exam_date')
            target_score = int(request.form.get('target_score', 80))
            daily_hours = float(request.form.get('daily_hours', 2))

            result = skill.create_study_plan(subject, exam_date, target_score, daily_hours)

            if result.get('success'):
                return jsonify({
                    'success': True,
                    'plan': result['plan'],
                    'message': f'Study plan created for {subject}!'
                })
            else:
                return jsonify({
                    'success': False,
                    'error': result.get('error', 'Failed to create study plan')
                })

        except Exception as e:
            return jsonify({
                'success': False,
                'error': str(e)
            })

    return render_template('create_plan.html')

@app.route('/ask-question', methods=['GET', 'POST'])
def ask_question():
    """AI question answering page"""
    if request.method == 'POST':
        try:
            question = request.form.get('question')
            subject = request.form.get('subject')

            result = skill.ask_study_question(question, subject)

            if result.get('success'):
                return jsonify({
                    'success': True,
                    'response': result['response']
                })
            else:
                return jsonify({
                    'success': False,
                    'error': result.get('error', 'Failed to process question')
                })

        except Exception as e:
            return jsonify({
                'success': False,
                'error': str(e)
            })

    return render_template('ask_question.html')

@app.route('/generate-practice', methods=['GET', 'POST'])
def generate_practice():
    """Practice question generation page"""
    if request.method == 'POST':
        try:
            subject = request.form.get('subject')
            topic = request.form.get('topic')
            count = int(request.form.get('count', 5))

            result = skill.generate_practice_questions(subject, topic, count)

            if result.get('success'):
                return jsonify({
                    'success': True,
                    'questions': result['questions'],
                    'total': result['total']
                })
            else:
                return jsonify({
                    'success': False,
                    'error': result.get('error', 'Failed to generate questions')
                })

        except Exception as e:
            return jsonify({
                'success': False,
                'error': str(e)
            })

    return render_template('generate_practice.html')

@app.route('/api/plan/<subject>')
def get_plan(subject):
    """API endpoint to get study plan"""
    if subject in skill.study_plans:
        return jsonify({
            'success': True,
            'plan': skill.study_plans[subject]
        })
    else:
        return jsonify({
            'success': False,
            'error': 'Study plan not found'
        })

@app.route('/api/plans')
def get_all_plans():
    """API endpoint to get all study plans"""
    return jsonify({
        'success': True,
        'plans': skill.study_plans,
        'count': len(skill.study_plans)
    })

@app.route('/dashboard')
def dashboard():
    """Study dashboard with all plans"""
    return render_template('dashboard.html', plans=skill.study_plans)

@app.route('/settings')
def settings():
    """Settings page for AI configuration"""
    return render_template('settings.html', config=skill.ai_config)

@app.route('/api/settings', methods=['POST'])
def update_settings():
    """Update AI settings"""
    try:
        data = request.get_json()
        skill.ai_config.update(data)
        return jsonify({'success': True, 'config': skill.ai_config})
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)})

# CLI commands for OpenCode integration
@app.route('/api/cli/create-plan')
def cli_create_plan():
    """CLI endpoint for creating study plans"""
    subject = request.args.get('subject')
    exam_date = request.args.get('exam_date')
    target_score = request.args.get('target_score', 80, type=int)
    daily_hours = request.args.get('daily_hours', 2, type=float)

    if not all([subject, exam_date]):
        return jsonify({
            'success': False,
            'error': 'Missing required parameters: subject, exam_date'
        })

    result = skill.create_study_plan(subject, exam_date, target_score, daily_hours)
    return jsonify(result)

@app.route('/api/cli/ask-question')
def cli_ask_question():
    """CLI endpoint for asking questions"""
    question = request.args.get('q')
    subject = request.args.get('subject')

    if not question:
        return jsonify({
            'success': False,
            'error': 'Missing required parameter: q (question)'
        })

    result = skill.ask_study_question(question, subject)
    return jsonify(result)

@app.route('/api/cli/generate-practice')
def cli_generate_practice():
    """CLI endpoint for generating practice questions"""
    subject = request.args.get('subject')
    topic = request.args.get('topic')
    count = request.args.get('count', 5, type=int)

    if not all([subject, topic]):
        return jsonify({
            'success': False,
            'error': 'Missing required parameters: subject, topic'
        })

    result = skill.generate_practice_questions(subject, topic, count)
    return jsonify(result)

@app.errorhandler(404)
def not_found(error):
    """Handle 404 errors"""
    return render_template('404.html'), 404

@app.errorhandler(500)
def internal_error(error):
    """Handle 500 errors"""
    return render_template('500.html'), 500

if __name__ == '__main__':
    # Create templates directory if it doesn't exist
    os.makedirs('templates', exist_ok=True)

    # Create static directory if it doesn't exist
    os.makedirs('static', exist_ok=True)

    # Run the app
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port, debug=True)