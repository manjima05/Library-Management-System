from django.urls import path, include
from rest_framework.routers import DefaultRouter

# Views import cheyyunnu
from .views import (
    CategoryViewSet,
    AuthorViewSet,
    BookViewSet,
    MemberViewSet,
    BorrowViewSet,
    RegisterView,
    ProfileView,
    LoginView
)

# JWT Token Refresh View import cheyyunnu
from rest_framework_simplejwt.views import TokenRefreshView


# Router create cheyyunnu
router = DefaultRouter()

# ViewSets register cheyyunnu
router.register('categories', CategoryViewSet)
router.register('authors', AuthorViewSet)
router.register('books', BookViewSet)
router.register('members', MemberViewSet)
router.register('borrows', BorrowViewSet, basename='borrows')


# URL patterns
urlpatterns = [

    # Router URLs
    path('', include(router.urls)),

    # User Registration
    path('register/', RegisterView.as_view()),

    # User Login
    path('login/', LoginView.as_view()),

    # JWT Token Refresh
    path('token/refresh/', TokenRefreshView.as_view()),

    # User Profile
    path('profile/', ProfileView.as_view()),

]