// Exam Revision Assistant Skill - Main JavaScript

$(document).ready(function() {
    // Initialize tooltips
    $('[data-bs-toggle="tooltip"]').tooltip();

    // Initialize popovers
    $('[data-bs-toggle="popover"]').popover();

    // Smooth scrolling for anchor links
    $('a[href^="#"]').on('click', function(event) {
        const target = $(this.getAttribute('href'));
        if (target.length) {
            event.preventDefault();
            $('html, body').stop().animate({
                scrollTop: target.offset().top - 70
            }, 800);
        }
    });

    // Auto-hide alerts after 5 seconds
    setTimeout(function() {
        $('.alert').fadeOut('slow');
    }, 5000);

    // Form validation
    $('.needs-validation').on('submit', function(event) {
        if (!this.checkValidity()) {
            event.preventDefault();
            event.stopPropagation();
        }
        $(this).addClass('was-validated');
    });

    // Copy to clipboard functionality
    $('.copy-to-clipboard').on('click', function() {
        const text = $(this).data('copy') || $(this).text();
        navigator.clipboard.writeText(text).then(function() {
            const originalText = $(this).html();
            $(this).html('<i class="fas fa-check"></i> Copied!');
            setTimeout(() => {
                $(this).html(originalText);
            }, 2000);
        }.bind(this));
    });

    // Dark mode toggle (if implemented)
    const darkModeToggle = $('#darkModeToggle');
    if (darkModeToggle.length) {
        darkModeToggle.on('change', function() {
            $('body').toggleClass('dark-mode');
            localStorage.setItem('darkMode', $(this).is(':checked'));
        });

        // Check for saved preference
        if (localStorage.getItem('darkMode') === 'true') {
            darkModeToggle.prop('checked', true);
            $('body').addClass('dark-mode');
        }
    }

    // Animate numbers
    function animateNumbers() {
        $('.animate-number').each(function() {
            const $this = $(this);
            const target = parseInt($this.text());
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;

            const timer = setInterval(function() {
                current += step;
                if (current >= target) {
                    $this.text(target);
                    clearInterval(timer);
                } else {
                    $this.text(Math.floor(current));
                }
            }, 16);
        });
    }

    // Trigger animation when element is in viewport
    function isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }

    // Lazy loading for images
    const lazyImages = $('img[data-src]');
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver(function(entries, observer) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            });
        });

        lazyImages.each(function() {
            imageObserver.observe(this);
        });
    } else {
        // Fallback for older browsers
        lazyImages.each(function() {
            $(this).attr('src', $(this).data('src'));
        });
    }

    // Keyboard shortcuts
    $(document).on('keydown', function(e) {
        // Ctrl+Enter to submit forms
        if (e.ctrlKey && e.key === 'Enter') {
            const activeForm = $('form:focus');
            if (activeForm.length) {
                activeForm.submit();
            }
        }

        // Escape to close modals
        if (e.key === 'Escape') {
            $('.modal.show').modal('hide');
        }
    });

    // AJAX setup
    $.ajaxSetup({
        headers: {
            'X-Requested-With': 'XMLHttpRequest'
        }
    });

    // Handle AJAX errors globally
    $(document).ajaxError(function(event, xhr, settings, error) {
        console.error('AJAX Error:', error);

        if (xhr.status === 401) {
            // Handle unauthorized
            window.location.href = '/login';
        } else if (xhr.status === 500) {
            // Handle server error
            showToast('Server error occurred. Please try again.', 'error');
        }
    });

    // Toast notifications
    window.showToast = function(message, type = 'info', duration = 3000) {
        const toastContainer = $('#toastContainer');
        if (toastContainer.length === 0) {
            $('body').append('<div id="toastContainer" class="position-fixed bottom-0 end-0 p-3" style="z-index: 1000;"></div>');
        }

        const toastId = 'toast-' + Date.now();
        const toastHtml = `
            <div id="${toastId}" class="toast" role="alert" aria-live="assertive" aria-atomic="true">
                <div class="toast-header">
                    <i class="fas ${type === 'error' ? 'fa-exclamation-triangle text-danger' :
                                   type === 'success' ? 'fa-check-circle text-success' :
                                   'fa-info-circle text-info'} me-2"></i>
                    <strong class="me-auto">${type.charAt(0).toUpperCase() + type.slice(1)}</strong>
                    <button type="button" class="btn-close" data-bs-dismiss="toast" aria-label="Close"></button>
                </div>
                <div class="toast-body">
                    ${message}
                </div>
            </div>
        `;

        $('#toastContainer').append(toastHtml);
        const toast = new bootstrap.Toast(document.getElementById(toastId), {
            autohide: true,
            delay: duration
        });
        toast.show();

        // Remove toast element after it's hidden
        $(`#${toastId}`).on('hidden.bs.toast', function() {
            $(this).remove();
        });
    };

    // File upload preview
    $('.file-upload').on('change', function() {
        const file = this.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                $(this).siblings('.file-preview').html(
                    `<img src="${e.target.result}" class="img-fluid" alt="Preview">`
                );
            }.bind(this);
            reader.readAsDataURL(file);
        }
    });

    // Auto-resize textareas
    $('textarea[auto-resize]').on('input', function() {
        this.style.height = 'auto';
        this.style.height = (this.scrollHeight) + 'px';
    });

    // Initialize any auto-resize textareas
    $('textarea[auto-resize]').trigger('input');

    // Progress bar animation
    $('.progress-bar-animated').each(function() {
        const progressBar = $(this);
        const width = progressBar.data('width') || progressBar.css('width');
        progressBar.css('width', '0%');
        setTimeout(function() {
            progressBar.css('width', width);
        }, 100);
    });

    // Countdown timer
    function updateCountdown() {
        $('.countdown').each(function() {
            const endTime = new Date($(this).data('end-time')).getTime();
            const now = new Date().getTime();
            const distance = endTime - now;

            if (distance > 0) {
                const days = Math.floor(distance / (1000 * 60 * 60 * 24));
                const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
                const seconds = Math.floor((distance % (1000 * 60)) / 1000);

                $(this).text(`${days}d ${hours}h ${minutes}m ${seconds}s`);
            } else {
                $(this).text('EXPIRED');
                $(this).addClass('text-danger');
            }
        });
    }

    // Update countdown every second
    setInterval(updateCountdown, 1000);
    updateCountdown(); // Initial call

    // Export functionality
    $('.export-data').on('click', function() {
        const dataType = $(this).data('export-type') || 'json';
        const data = $(this).data('export-data');

        if (data) {
            let content, mimeType, filename;

            switch (dataType) {
                case 'json':
                    content = JSON.stringify(data, null, 2);
                    mimeType = 'application/json';
                    filename = 'export.json';
                    break;
                case 'csv':
                    content = convertToCSV(data);
                    mimeType = 'text/csv';
                    filename = 'export.csv';
                    break;
                default:
                    content = JSON.stringify(data, null, 2);
                    mimeType = 'application/json';
                    filename = 'export.json';
            }

            downloadFile(content, filename, mimeType);
        }
    });

    function convertToCSV(data) {
        // Simple CSV conversion for arrays of objects
        if (Array.isArray(data) && data.length > 0) {
            const headers = Object.keys(data[0]).join(',');
            const rows = data.map(row =>
                Object.values(row).map(value =>
                    typeof value === 'string' ? `"${value}"` : value
                ).join(',')
            );
            return headers + '\n' + rows.join('\n');
        }
        return '';
    }

    function downloadFile(content, filename, mimeType) {
        const blob = new Blob([content], { type: mimeType });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    // Accessibility improvements
    $('[role="button"]').on('keypress', function(e) {
        if (e.which === 13 || e.which === 32) {
            e.preventDefault();
            $(this).click();
        }
    });

    // Focus management for modals
    $('.modal').on('shown.bs.modal', function() {
        $(this).find('input, select, textarea').first().focus();
    });
});

// Global utility functions
window.formatDate = function(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
};

window.formatTime = function(dateString) {
    const options = { hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleTimeString(undefined, options);
};

window.formatDuration = function(minutes) {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
};

window.capitalizeFirst = function(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
};

// Performance monitoring
if ('performance' in window) {
    window.addEventListener('load', function() {
        setTimeout(function() {
            const perfData = performance.getEntriesByType('navigation')[0];
            console.log('Page load time:', perfData.loadEventEnd - perfData.loadEventStart, 'ms');
        }, 0);
    });
}