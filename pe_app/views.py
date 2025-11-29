from django.shortcuts import render, redirect

# Frontend-only rendering: keep views minimal and template-driven.

# Create your views here.

def homepage(request):
    """Render the homepage for Print Express"""
    return render(request, 'homepage.html')

def login_view(request):
    """Render the login page (frontend-only)"""
    return render(request, 'login.html')

def signup(request):
    """Render the signup page"""
    return render(request, 'signup.html')

def authenticate_user(request):
    """Placeholder endpoint (not used in frontend-only flow)."""
    return redirect('login')

def user_dashboard(request):
    """Render User dashboard (frontend-only with placeholder context)."""
    context = {
        'profile': {'user_type': 'user'},
        'recent_orders': [],
        'saved_stores': [],
    }
    return render(request, 'user_dashboard.html', context)

def shopkeeper_dashboard(request):
    """Render Shopkeeper dashboard (frontend-only with placeholder context)."""
    context = {
        'profile': {'user_type': 'shopkeeper'},
        'stores': [],
        'recent_orders': [],
        'templates': [],
    }
    return render(request, 'shopkeeper_dashboard.html', context)

def logout_view(request):
    """Frontend-only: just go back to homepage."""
    return redirect('homepage')
