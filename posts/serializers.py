from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Post, Categoria, Comentario, Like, Perfil, Guardado, Seguir, Notificacion


# SERIALIZER: USUARIO
class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'first_name', 'last_name', 'email', 'is_staff']


# SERIALIZER: PERFIL
class PerfilSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)
    
    class Meta:
        model = Perfil
        fields = [
            'id', 'user', 'bio', 'avatar', 'sitio_web', 
            'ubicacion', 'fecha_nacimiento', 'total_posts', 
            'total_seguidores', 'total_siguiendo'
        ]


# SERIALIZER: CATEGORÍA
class CategoriaSerializer(serializers.ModelSerializer):
    posts_count = serializers.SerializerMethodField()

    class Meta:
        model = Categoria
        fields = ['id', 'nombre', 'slug', 'posts_count']
    
    def get_posts_count(self, obj):
        # Cuenta los posts asociados a esta categoría
        return obj.post_set.count() 


# SERIALIZER: COMENTARIO
class ComentarioSerializer(serializers.ModelSerializer):
    autor = UserSerializer(read_only=True)
    
    class Meta:
        model = Comentario
        fields = ['id', 'post', 'autor', 'texto', 'fecha']
        read_only_fields = ['post', 'autor', 'fecha']


# SERIALIZER: POST
class PostSerializer(serializers.ModelSerializer):
    autor = UserSerializer(read_only=True)
    categoria = CategoriaSerializer(read_only=True)
    
    # Campos calculados
    likes_count = serializers.IntegerField(source='likes.count', read_only=True)
    comentarios_count = serializers.IntegerField(source='comentarios.count', read_only=True)
    is_liked = serializers.SerializerMethodField()
    is_saved = serializers.SerializerMethodField()
    
    class Meta:
        model = Post
        fields = [
            'id', 'titulo', 'contenido', 'fecha_publicacion', 
            'autor', 'categoria', 'imagen', 
            'likes_count', 'comentarios_count', 
            'is_liked', 'is_saved'
        ]
    
    def get_is_liked(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            return obj.likes.filter(user=request.user).exists()
        return False
    
    def get_is_saved(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            return obj.guardados.filter(user=request.user).exists()
        return False