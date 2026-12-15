from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Post, Categoria, Comentario, Like, Perfil, Guardado, Seguir, Notificacion


# SERIALIZER: PERFIL
class PerfilSerializer(serializers.ModelSerializer):
    class Meta:
        model = Perfil
        fields = [
            'id', 'bio', 'avatar', 'sitio_web', 'ubicacion',
            'fecha_nacimiento', 'total_posts', 'total_seguidores', 'total_siguiendo'
        ]


# SERIALIZER: USUARIO
class UserSerializer(serializers.ModelSerializer):
    perfil = PerfilSerializer(read_only=True)

    class Meta:
        model = User
        fields = [
            'id', 'username', 'email', 'first_name', 'last_name',
            'is_staff', 'perfil', 'date_joined'
        ]


# SERIALIZER: CATEGORÍA
class CategoriaSerializer(serializers.ModelSerializer):
    posts_count = serializers.SerializerMethodField()

    class Meta:
        model = Categoria
        fields = ['id', 'nombre', 'slug', 'posts_count']

    def get_posts_count(self, obj):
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
    categoria_id = serializers.PrimaryKeyRelatedField(
        queryset=Categoria.objects.all(),
        source='categoria',
        write_only=True
    )

    likes_count = serializers.IntegerField(source='likes.count', read_only=True)
    comentarios_count = serializers.IntegerField(source='comentarios.count', read_only=True)
    is_liked = serializers.SerializerMethodField()
    is_saved = serializers.SerializerMethodField()

    class Meta:
        model = Post
        fields = [
            'id', 'titulo', 'contenido', 'fecha_publicacion',
            'autor', 'categoria', 'categoria_id',
            'imagen',
            'likes_count', 'comentarios_count',
            'is_liked', 'is_saved'
        ]
        read_only_fields = ['autor', 'fecha_publicacion']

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


# SERIALIZER: REGISTRO
class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=8)

    class Meta:
        model = User
        fields = ['username', 'email', 'password']

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=validated_data['password']
        )
        return user