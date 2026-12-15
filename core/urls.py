from django.contrib import admin
from django.urls import path
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from posts import api_views

urlpatterns = [
    path('admin/', admin.site.urls),

    # AUTENTICACIÓN JWT
    path('api/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),

    # API POSTS
    path('api/posts/', api_views.PostListView.as_view(), name='api_posts_list'),
    path('api/posts/saved/', api_views.SavedPostsListView.as_view(), name='api_saved_posts'),
    path('api/posts/<int:pk>/', api_views.PostDetailView.as_view(), name='api_post_detail'),
    path('api/search/', api_views.search_posts, name='api_search'),
    path('api/posts/<int:post_id>/like/', api_views.toggle_like, name='api_toggle_like'),
    path('api/posts/<int:post_id>/save/', api_views.toggle_guardado, name='api_toggle_guardado'),
    path('api/users/<int:user_id>/follow/', api_views.toggle_seguir, name='api_toggle_seguir'),
    path('api/categorias/', api_views.CategoriaListView.as_view(), name='api_categorias'),
    path('api/users/me/', api_views.get_current_user, name='api_current_user'),
    path('api/users/change-password/', api_views.change_password, name='api_change_password'),
    path('api/register/', api_views.RegisterView.as_view(), name='api_register'),
    path('api/users/<str:username>/', api_views.get_user_profile, name='api_user_profile'),
    path('api/sidebar/', api_views.sidebar_data, name='api_sidebar'),

]