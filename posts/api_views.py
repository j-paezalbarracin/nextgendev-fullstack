from rest_framework import generics, permissions, status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, IsAuthenticatedOrReadOnly
from django.shortcuts import get_object_or_404
from django.db.models import Q
from django.contrib.auth.models import User
from .models import Post, Categoria, Like, Guardado, Seguir, Comentario, Notificacion
from .serializers import PostSerializer, CategoriaSerializer, ComentarioSerializer, UserSerializer


# 1. LISTA DE POSTS (Feed)
class PostListView(generics.ListCreateAPIView):
    serializer_class = PostSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]
    
    def get_queryset(self):
        return Post.objects.select_related('autor', 'categoria') \
                        .prefetch_related('comentarios') \
                        .order_by('-fecha_publicacion')

    def perform_create(self, serializer):
        serializer.save(autor=self.request.user)


# 2. DETALLE DE POST (con comentarios)
class IsAuthorOrReadOnly(permissions.BasePermission):
    def has_object_permission(self, request, view, obj):
        # Permitir lectura (GET, HEAD, OPTIONS) a cualquiera
        if request.method in permissions.SAFE_METHODS:
            return True
        # Permitir escritura (PUT, DELETE) solo si es el autor
        return obj.autor == request.user
    
class PostDetailView(generics.RetrieveUpdateDestroyAPIView): # <-- Cambia RetrieveAPIView por RetrieveUpdateDestroyAPIView
    queryset = Post.objects.all()
    serializer_class = PostSerializer
    permission_classes = [IsAuthenticatedOrReadOnly, IsAuthorOrReadOnly] # <-- Agregamos el permiso

    # Mantenemos tu método retrieve para devolver los comentarios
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


# 4. TOGGLE LIKE (Crear/Eliminar)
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

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_current_user(request):
    serializer = UserSerializer(request.user)
    return Response(serializer.data)

# 7. LISTA DE POSTS GUARDADOS POR EL USUARIO
class SavedPostsListView(generics.ListAPIView):
    serializer_class = PostSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        # Usamos 'guardados' (el related_name de tu modelo)
        # y ordenamos por 'creado' (el campo de fecha real)
        return Post.objects.filter(guardados__user=self.request.user).order_by('-guardados__creado')