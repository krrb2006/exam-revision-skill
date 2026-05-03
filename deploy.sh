#!/bin/bash

# Exam Revision Assistant Skill - Deployment Script
# This script helps deploy the skill to various platforms

set -e  # Exit on any error

echo "🎓 Exam Revision Assistant Skill - Deployment"
echo "=" "$(seq 1 50 | tr '\n' '=')"

# Configuration
PROJECT_NAME="exam-revision-skill"
VENV_NAME="exam_revision_venv"
DEFAULT_PORT=5000

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Helper functions
print_info() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if command exists
check_command() {
    if ! command -v $1 &> /dev/null; then
        print_error "$1 is not installed or not in PATH"
        return 1
    fi
    return 0
}

# Setup virtual environment
setup_venv() {
    print_info "Setting up virtual environment..."

    if [ ! -d "$VENV_NAME" ]; then
        python -m venv $VENV_NAME
        print_success "Virtual environment created"
    else
        print_warning "Virtual environment already exists"
    fi

    # Activate virtual environment
    if [ -f "$VENV_NAME/bin/activate" ]; then
        source $VENV_NAME/bin/activate
    elif [ -f "$VENV_NAME/Scripts/activate" ]; then
        source $VENV_NAME/Scripts/activate
    else
        print_error "Could not find virtual environment activation script"
        exit 1
    fi

    print_success "Virtual environment activated"
}

# Install dependencies
install_dependencies() {
    print_info "Installing Python dependencies..."

    if [ -f "requirements.txt" ]; then
        pip install --upgrade pip
        pip install -r requirements.txt
        print_success "Dependencies installed successfully"
    else
        print_error "requirements.txt not found"
        exit 1
    fi
}

# Run tests
run_tests() {
    print_info "Running basic tests..."

    # Test Python syntax
    python -m py_compile src/skill.py src/web_app.py
    print_success "Python syntax check passed"

    # Test imports
    python -c "import sys; sys.path.insert(0, 'src'); import skill; import web_app; print('✅ All imports successful')"

    # Test CLI functionality
    python src/skill.py create-study-plan Test 2024-12-31 80 2 > /dev/null 2>&1
    if [ $? -eq 0 ]; then
        print_success "CLI functionality test passed"
    else
        print_warning "CLI test failed, but continuing..."
    fi
}

# Start development server
start_dev_server() {
    print_info "Starting development server..."
    print_info "Press Ctrl+C to stop"
    print_info "Access the application at: http://localhost:$DEFAULT_PORT"

    python app.py
}

# Deploy to production
deploy_production() {
    print_info "Preparing for production deployment..."

    # Check for required files
    if [ ! -f "app.py" ]; then
        print_error "app.py not found"
        exit 1
    fi

    # Check for environment variables
    if [ ! -f ".env" ]; then
        print_warning "No .env file found. Creating example..."
        cat > .env << EOF
# Flask Configuration
FLASK_ENV=production
FLASK_DEBUG=False
SECRET_KEY=your-secret-key-here

# Server Configuration
HOST=0.0.0.0
PORT=5000

# AI Configuration (optional)
AI_PROVIDER=openai
AI_MODEL=gpt-3.5-turbo
# AI_API_KEY=your-api-key-here
EOF
        print_info "Created .env.example file. Please edit with your settings."
    fi

    print_success "Production deployment ready"
    print_info "To deploy with Gunicorn:"
    echo "gunicorn --bind 0.0.0.0:5000 --workers 4 'src.web_app:app'"
}

# Create distribution package
create_package() {
    print_info "Creating distribution package..."

    # Create package directory
    PACKAGE_DIR="${PROJECT_NAME}-package"
    rm -rf $PACKAGE_DIR
    mkdir -p $PACKAGE_DIR

    # Copy essential files
    cp -r src $PACKAGE_DIR/
    cp -r templates $PACKAGE_DIR/
    cp -r static $PACKAGE_DIR/
    cp -r .claude-plugin $PACKAGE_DIR/
    cp app.py requirements.txt README.md CLAUDE.md $PACKAGE_DIR/

    # Create package info
    cat > $PACKAGE_DIR/PACKAGE_INFO << EOF
Exam Revision Assistant Skill - Package
Version: 1.0.0
Created: $(date)

Contents:
- src/: Python source code
- templates/: HTML templates
- static/: CSS and JavaScript
- .claude-plugin/: OpenCode skill manifest
- app.py: Web application entry point
- requirements.txt: Python dependencies

To install:
1. Extract this package
2. Run: pip install -r requirements.txt
3. Run: python app.py

For OpenCode integration:
Place the .claude-plugin directory in your OpenCode skills folder.
EOF

    # Create zip archive
    zip -r "${PROJECT_NAME}-v1.0.0.zip" $PACKAGE_DIR
    rm -rf $PACKAGE_DIR

    print_success "Package created: ${PROJECT_NAME}-v1.0.0.zip"
}

# Show help
show_help() {
    cat << EOF
🎓 Exam Revision Assistant Skill - Deployment Script

Usage: $0 [command]

Commands:
    setup       Setup development environment
    install     Install dependencies only
    test        Run tests
    dev         Start development server
    prod        Prepare for production deployment
    package     Create distribution package
    help        Show this help message

Examples:
    $0 setup     # Setup development environment
    $0 dev       # Start development server
    $0 package   # Create deployment package

Environment Variables:
    PORT        Port to run the server on (default: 5000)
    FLASK_DEBUG Enable debug mode (default: False)
EOF
}

# Main script execution
main() {
    COMMAND=${1:-help}

    case $COMMAND in
        setup)
            setup_venv
            install_dependencies
            run_tests
            print_success "Development environment ready!"
            print_info "Run './deploy.sh dev' to start the server"
            ;;

        install)
            setup_venv
            install_dependencies
            ;;

        test)
            setup_venv
            run_tests
            ;;

        dev)
            setup_venv
            start_dev_server
            ;;

        prod)
            deploy_production
            ;;

        package)
            create_package
            ;;

        help|*)
            show_help
            ;;
    esac
}

# Run main function with all arguments
main "$@"