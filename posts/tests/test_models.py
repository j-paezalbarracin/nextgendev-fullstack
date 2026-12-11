from django.test import TestCase
from django.contrib.auth.models import User
from posts.models import (
    Categoria, Post, Comentario, Like, Perfil, Guardado, Seguir, Notificacion
)


# ============================================
# CATEGORÍA
# ============================================
class CategoriaModelTest(TestCase):
    def setUp(self):
        self.categoria = Categoria.objects.create(nombre='Tech', slug='tech')

    def test_crear_categoria(self):
        self.assertEqual(self.categoria.nombre, 'Tech')
        self.assertEqual(self.categoria.slug, 'tech')

    def test_str_categoria(self):
        self.assertEqual(str(self.categoria), 'Tech')


# ============================================
# POST
# ============================================
class PostModelTest(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(username='juan', password='test1234')
        self.categoria = Categoria.objects.create(nombre='Tech', slug='tech')

    def test_crear_post(self):
        post = Post.objects.create(
            titulo='mi post',
            contenido='contenido',
            autor=self.user,
            categoria=self.categoria
        )
        self.assertEqual(post.autor, self.user)
        self.assertEqual(post.categoria, self.categoria)

    def test_titulo_se_capitaliza(self):
        post = Post.objects.create(
            titulo='mi post de prueba',
            contenido='contenido',
            autor=self.user,
            categoria=self.categoria
        )
        # El save() debe convertir a Title Case
        self.assertEqual(post.titulo, 'Mi Post De Prueba')

    def test_str_post(self):
        post = Post.objects.create(
            titulo='mi post',
            contenido='contenido',
            autor=self.user,
            categoria=self.categoria
        )
        self.assertEqual(str(post), 'Mi Post')


# ============================================
# COMENTARIO
# ============================================
class ComentarioModelTest(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(username='juan', password='test1234')
        self.categoria = Categoria.objects.create(nombre='Tech', slug='tech')
        self.post = Post.objects.create(
            titulo='Post',
            contenido='Contenido',
            autor=self.user,
            categoria=self.categoria
        )

    def test_crear_comentario(self):
        comentario = Comentario.objects.create(
            post=self.post,
            autor=self.user,
            texto='Buen post'
        )
        self.assertEqual(comentario.post, self.post)
        self.assertEqual(comentario.autor, self.user)
        self.assertEqual(comentario.texto, 'Buen post')

    def test_str_comentario(self):
        comentario = Comentario.objects.create(
            post=self.post,
            autor=self.user,
            texto='Buen post'
        )
        self.assertIn('juan', str(comentario))


# ============================================
# LIKE
# ============================================
class LikeModelTest(TestCase):
    def setUp(self):
        self.user1 = User.objects.create_user(username='juan', password='test1234')
        self.user2 = User.objects.create_user(username='maria', password='test1234')
        self.categoria = Categoria.objects.create(nombre='Tech', slug='tech')
        self.post = Post.objects.create(
            titulo='Post',
            contenido='Contenido',
            autor=self.user1,
            categoria=self.categoria
        )

    def test_crear_like(self):
        like = Like.objects.create(post=self.post, user=self.user2)
        self.assertEqual(like.post, self.post)
        self.assertEqual(like.user, self.user2)

    def test_no_se_puede_dar_like_dos_veces(self):
        Like.objects.create(post=self.post, user=self.user2)
        with self.assertRaises(Exception):
            Like.objects.create(post=self.post, user=self.user2)


# ============================================
# PERFIL
# ============================================
class PerfilModelTest(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(username='juan', password='test1234')

    def test_perfil_se_crea_automaticamente(self):
        self.assertTrue(hasattr(self.user, 'perfil'))
        self.assertEqual(self.user.perfil.user, self.user)

    def test_str_perfil(self):
        self.assertEqual(str(self.user.perfil), 'Perfil de juan')

    def test_total_posts(self):
        categoria = Categoria.objects.create(nombre='Tech', slug='tech')
        Post.objects.create(titulo='Post 1', contenido='x', autor=self.user, categoria=categoria)
        Post.objects.create(titulo='Post 2', contenido='x', autor=self.user, categoria=categoria)
        self.assertEqual(self.user.perfil.total_posts, 2)


# ============================================
# GUARDADO
# ============================================
class GuardadoModelTest(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(username='juan', password='test1234')
        self.categoria = Categoria.objects.create(nombre='Tech', slug='tech')
        self.post = Post.objects.create(
            titulo='Post',
            contenido='Contenido',
            autor=self.user,
            categoria=self.categoria
        )

    def test_guardar_post(self):
        guardado = Guardado.objects.create(user=self.user, post=self.post)
        self.assertEqual(guardado.user, self.user)
        self.assertEqual(guardado.post, self.post)

    def test_no_guardar_dos_veces(self):
        Guardado.objects.create(user=self.user, post=self.post)
        with self.assertRaises(Exception):
            Guardado.objects.create(user=self.user, post=self.post)


# ============================================
# SEGUIR
# ============================================
class SeguirModelTest(TestCase):
    def setUp(self):
        self.user1 = User.objects.create_user(username='juan', password='test1234')
        self.user2 = User.objects.create_user(username='maria', password='test1234')

    def test_seguir_usuario(self):
        seguir = Seguir.objects.create(seguidor=self.user1, seguido=self.user2)
        self.assertEqual(seguir.seguidor, self.user1)
        self.assertEqual(seguir.seguido, self.user2)

    def test_no_seguir_dos_veces(self):
        Seguir.objects.create(seguidor=self.user1, seguido=self.user2)
        with self.assertRaises(Exception):
            Seguir.objects.create(seguidor=self.user1, seguido=self.user2)

    def test_contar_seguidores(self):
        Seguir.objects.create(seguidor=self.user1, seguido=self.user2)
        self.assertEqual(self.user2.seguidores.count(), 1)


# ============================================
# NOTIFICACIÓN
# ============================================
class NotificacionModelTest(TestCase):
    def setUp(self):
        self.user1 = User.objects.create_user(username='juan', password='test1234')
        self.user2 = User.objects.create_user(username='maria', password='test1234')
        self.categoria = Categoria.objects.create(nombre='Tech', slug='tech')
        self.post = Post.objects.create(
            titulo='Post',
            contenido='Contenido',
            autor=self.user1,
            categoria=self.categoria
        )

    def test_crear_notificacion_like(self):
        notif = Notificacion.objects.create(
            usuario=self.user1,
            tipo='like',
            actor=self.user2,
            post=self.post
        )
        self.assertEqual(notif.usuario, self.user1)
        self.assertEqual(notif.tipo, 'like')
        self.assertEqual(notif.actor, self.user2)

    def test_leida_por_defecto_es_false(self):
        notif = Notificacion.objects.create(
            usuario=self.user1,
            tipo='like',
            actor=self.user2,
            post=self.post
        )
        self.assertFalse(notif.leida)