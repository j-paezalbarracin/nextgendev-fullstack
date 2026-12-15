from rest_framework import generics, permissions, status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, IsAuthenticatedOrReadOnly, AllowAny
from django.shortcuts import get_object_or_404
from django.db.models import Q, Count
from django.contrib.auth.models import User
from .models import Post, Categoria, Like, Guardado, Seguir, Comentario, Notificacion, Perfil
from .serializers import (
    PostSerializer, CategoriaSerializer, ComentarioSerializer,
    UserSerializer, RegisterSerializer
)
from rest_framework_simplejwt.tokens import RefreshToken


# 1. LISTA DE POSTS (Feed)
class PostListView(generics.ListCreateAPIView):
    serializer_class = PostSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]

    def get_queryset(self):
        queryset = Post.objects.select_related('autor', 'categoria') \
                        .prefetch_related('comentarios') \
                        .order_by('-fecha_publicacion')
        
        categoria_id = self.request.query_params.get('categoria')
        if categoria_id:
            queryset = queryset.filter(categoria_id=categoria_id)
        
        return queryset

    def perform_create(self, serializer):
        serializer.save(autor=self.request.user)


# 2. DETALLE DE POST (con comentarios)
class IsAuthorOrReadOnly(permissions.BasePermission):
    def has_object_permission(self, request, view, obj):
        if request.method in permissions.SAFE_METHODS:
            return True
        return obj.autor == request.user


class PostDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Post.objects.all()
    serializer_class = PostSerializer
    permission_classes = [IsAuthenticatedOrReadOnly, IsAuthorOrReadOnly]

    def retrieve(self, request, *args, **kwargs):
        instance = self.get_object()
        serializer = self.get_serializer(instance)
        comments = Comentario.objects.filter(post=instance).order_by('-fecha')
        comment_serializer = ComentarioSerializer(comments, many=True)
        return Response({
            'post': serializer.data,
            'comments': comment_serializer.data
        })


class CategoriaListView(generics.ListAPIView):
    queryset = Categoria.objects.all()
    serializer_class = CategoriaSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]


# 3. BUSCADOR POR TÍTULO
@api_view(['GET'])
@permission_classes([IsAuthenticatedOrReadOnly])
def search_posts(request):
    query = request.GET.get('q', '')
    if not query or len(query) < 2:
        return Response({'results': [], 'query': query})

    posts = Post.objects.filter(
        Q(titulo__icontains=query) | Q(contenido__icontains=query)
    )[:10]

    serializer = PostSerializer(posts, many=True, context={'request': request})
    return Response({
        'results': serializer.data,
        'query': query
    })


# 4. TOGGLE LIKE
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def toggle_like(request, post_id):
    post = get_object_or_404(Post, id=post_id)
    user = request.user
    like = Like.objects.filter(post=post, user=user).first()

    if like:
        like.delete()
        liked = False
        mensaje = 'Like eliminado'
    else:
        Like.objects.create(post=post, user=user)
        liked = True
        mensaje = 'Like agregado'

    return Response({
        'success': True,
        'liked': liked,
        'likes_count': post.likes.count(),
        'mensaje': mensaje
    })


# 5. TOGGLE GUARDADO
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def toggle_guardado(request, post_id):
    post = get_object_or_404(Post, id=post_id)
    user = request.user
    guardado = Guardado.objects.filter(post=post, user=user).first()

    if guardado:
        guardado.delete()
        saved = False
        mensaje = 'Post eliminado de guardados'
    else:
        Guardado.objects.create(post=post, user=user)
        saved = True
        mensaje = 'Post guardado'

    return Response({
        'success': True,
        'saved': saved,
        'mensaje': mensaje
    })


# 6. TOGGLE SEGUIR
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def toggle_seguir(request, user_id):
    usuario_a_seguir = get_object_or_404(User, id=user_id)

    if request.user == usuario_a_seguir:
        return Response({
            'success': False,
            'error': 'No puedes seguirte a ti mismo'
        }, status=status.HTTP_400_BAD_REQUEST)

    seguir = Seguir.objects.filter(seguidor=request.user, seguido=usuario_a_seguir).first()

    if seguir:
        seguir.delete()
        siguiendo = False
    else:
        Seguir.objects.create(seguidor=request.user, seguido=usuario_a_seguir)
        siguiendo = True

    return Response({
        'success': True,
        'siguiendo': siguiendo,
        'total_seguidores': usuario_a_seguir.seguidores.count()
    })


# 7. USUARIO ACTUAL (GET y PUT)
@api_view(['GET', 'PUT'])
@permission_classes([IsAuthenticated])
def get_current_user(request):
    user = request.user

    if request.method == 'GET':
        return Response(UserSerializer(user).data)

    if request.method == 'PUT':
        # 1. Actualizar campos de User
        user.first_name = request.data.get('first_name', user.first_name)
        user.last_name = request.data.get('last_name', user.last_name)
        user.email = request.data.get('email', user.email)
        user.save()

        # 2. Actualizar o crear Perfil
        perfil, _ = Perfil.objects.get_or_create(user=user)
        perfil.bio = request.data.get('bio', perfil.bio)
        perfil.ubicacion = request.data.get('ubicacion', perfil.ubicacion)
        perfil.sitio_web = request.data.get('sitio_web', perfil.sitio_web)

        fecha = request.data.get('fecha_nacimiento')
        if fecha:
            perfil.fecha_nacimiento = fecha
        else:
            perfil.fecha_nacimiento = None

        if 'avatar' in request.FILES:
            perfil.avatar = request.FILES['avatar']
        
            print("ARCHIVOS RECIBIDOS:", request.FILES)
            print("DATOS RECIBIDOS:", request.data)

        perfil.save()

        return Response(UserSerializer(user).data)


# 8. LISTA DE POSTS GUARDADOS POR EL USUARIO
class SavedPostsListView(generics.ListAPIView):
    serializer_class = PostSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Post.objects.filter(guardados__user=self.request.user).order_by('-guardados__creado')


# 9. REGISTRO
class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    permission_classes = [AllowAny]
    serializer_class = RegisterSerializer

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()

        refresh = RefreshToken.for_user(user)
        return Response({
            'user': UserSerializer(user).data,
            'access': str(refresh.access_token),
            'refresh': str(refresh),
        }, status=status.HTTP_201_CREATED)


# 10. PERFIL PÚBLICO POR USERNAME
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_user_profile(request, username):
    user = get_object_or_404(User, username=username)
    posts = Post.objects.filter(autor=user).order_by('-fecha_publicacion')
    posts_serializer = PostSerializer(posts, many=True, context={'request': request})
    user_serializer = UserSerializer(user, context={'request': request})
    return Response({
        'user': user_serializer.data,
        'posts': posts_serializer.data
    })


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def change_password(request):
    user = request.user
    old_password = request.data.get('old_password')
    new_password = request.data.get('new_password')

    if not user.check_password(old_password):
        return Response({'error': 'La contraseña actual es incorrecta.'}, status=400)

    if len(new_password) < 8:
        return Response({'error': 'La nueva contraseña debe tener al menos 8 caracteres.'}, status=400)

    user.set_password(new_password)
    user.save()
    return Response({'success': True, 'message': 'Contraseña actualizada correctamente.'})

@api_view(['GET'])
@permission_classes([AllowAny])
def sidebar_data(request):
    # 1. Estadísticas generales
    total_posts = Post.objects.count()
    total_usuarios = User.objects.count()
    total_comentarios = Comentario.objects.count()

    # 2. Top 5 posts con más likes
    posts_populares = Post.objects.annotate(
        likes_count=Count('likes')
    ).order_by('-likes_count')[:5]

    posts_data = [
        {
            'id': p.id,
            'titulo': p.titulo,
            'likes_count': p.likes_count,
        }
        for p in posts_populares
    ]

    # 3. Top 5 autores con más posts
    autores_destacados = User.objects.annotate(
        posts_count=Count('post')
    ).order_by('-posts_count')[:5]

    autores_data = [
        {
            'id': u.id,
            'username': u.username,
            'posts_count': u.posts_count,
            'avatar': u.perfil.avatar.url if hasattr(u, 'perfil') and u.perfil.avatar else None,
        }
        for u in autores_destacados
    ]

    return Response({
        'estadisticas': {
            'posts': total_posts,
            'usuarios': total_usuarios,
            'comentarios': total_comentarios,
        },
        'posts_populares': posts_data,
        'autores_destacados': autores_data,
    })