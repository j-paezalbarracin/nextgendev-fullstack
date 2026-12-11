from django.test import TestCase, Client
from django.contrib.auth.models import User
from django.urls import reverse
from posts.models import Post, Categoria, Like, Guardado, Seguir


# ============================================
# INICIO
# ============================================
class InicioViewTest(TestCase):
    def setUp(self):
        self.client = Client()
        self.user = User.objects.create_user(username='juan', password='test1234')
        self.categoria = Categoria.objects.create(nombre='Tech', slug='tech')
        self.post = Post.objects.create(
            titulo='Post de prueba',
            contenido='Contenido',
            autor=self.user,
            categoria=self.categoria
        )

    def test_inicio_responde_200(self):
        response = self.client.get(reverse('inicio'))
        self.assertEqual(response.status_code, 200)

    def test_inicio_muestra_posts(self):
        response = self.client.get(reverse('inicio'))
        self.assertContains(response, 'Post De Prueba')

    def test_inicio_muestra_categorias(self):
        response = self.client.get(reverse('inicio'))
        self.assertContains(response, 'Tech')


# ============================================
# DETALLE POST
# ============================================
class DetallePostViewTest(TestCase):
    def setUp(self):
        self.client = Client()
        self.user = User.objects.create_user(username='juan', password='test1234')
        self.categoria = Categoria.objects.create(nombre='Tech', slug='tech')
        self.post = Post.objects.create(
            titulo='Post de prueba',
            contenido='Contenido',
            autor=self.user,
            categoria=self.categoria
        )

    def test_detalle_responde_200(self):
        response = self.client.get(reverse('detalle_post', args=[self.post.pk]))
        self.assertEqual(response.status_code, 200)

    def test_detalle_muestra_titulo(self):
        response = self.client.get(reverse('detalle_post', args=[self.post.pk]))
        self.assertContains(response, 'Post De Prueba')

    def test_detalle_post_inexistente_da_404(self):
        response = self.client.get(reverse('detalle_post', args=[9999]))
        self.assertEqual(response.status_code, 404)


# ============================================
# PERFIL PÚBLICO
# ============================================
class PerfilPublicoViewTest(TestCase):
    def setUp(self):
        self.client = Client()
        self.user = User.objects.create_user(username='juan', password='test1234')

    def test_perfil_responde_200(self):
        response = self.client.get(reverse('perfil_publico', args=['juan']))
        self.assertEqual(response.status_code, 200)

    def test_perfil_usuario_inexistente_da_404(self):
        response = self.client.get(reverse('perfil_publico', args=['noexiste']))
        self.assertEqual(response.status_code, 404)


# ============================================
# API POSTS
# ============================================
class ApiPostsViewTest(TestCase):
    def setUp(self):
        self.client = Client()
        self.user = User.objects.create_user(username='juan', password='test1234')
        self.categoria = Categoria.objects.create(nombre='Tech', slug='tech')
        for i in range(6):
            Post.objects.create(
                titulo=f'Post {i}',
                contenido='Contenido',
                autor=self.user,
                categoria=self.categoria
            )

    def test_api_posts_devuelve_json(self):
        response = self.client.get(reverse('api_posts'))
        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertIn('posts', data)
        self.assertIn('has_next', data)

    def test_api_posts_devuelve_5(self):
        response = self.client.get(reverse('api_posts'))
        data = response.json()
        self.assertEqual(len(data['posts']), 5)

    def test_api_posts_has_next_true(self):
        response = self.client.get(reverse('api_posts'))
        data = response.json()
        self.assertTrue(data['has_next'])


# ============================================
# API SEARCH
# ============================================
class ApiSearchViewTest(TestCase):
    def setUp(self):
        self.client = Client()
        self.user = User.objects.create_user(username='juan', password='test1234')
        self.categoria = Categoria.objects.create(nombre='Tech', slug='tech')
        Post.objects.create(titulo='Django avanzado', contenido='x', autor=self.user, categoria=self.categoria)
        Post.objects.create(titulo='React básico', contenido='x', autor=self.user, categoria=self.categoria)

    def test_search_devuelve_json(self):
        response = self.client.get(reverse('api_search') + '?q=django')
        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertIn('results', data)

    def test_search_encuentra_post(self):
        response = self.client.get(reverse('api_search') + '?q=django')
        data = response.json()
        self.assertEqual(len(data['results']), 1)

    def test_search_sin_resultados(self):
        response = self.client.get(reverse('api_search') + '?q=noexiste')
        data = response.json()
        self.assertEqual(len(data['results']), 0)


# ============================================
# TOGGLE LIKE (requiere login)
# ============================================
class ToggleLikeViewTest(TestCase):
    def setUp(self):
        self.client = Client()
        self.user = User.objects.create_user(username='juan', password='test1234')
        self.categoria = Categoria.objects.create(nombre='Tech', slug='tech')
        self.post = Post.objects.create(
            titulo='Post',
            contenido='Contenido',
            autor=self.user,
            categoria=self.categoria
        )
        self.client.login(username='juan', password='test1234')

    def test_dar_like(self):
        response = self.client.post(reverse('toggle_like', args=[self.post.pk]))
        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertTrue(data['liked'])
        self.assertEqual(data['likes_count'], 1)

    def test_quitar_like(self):
        self.client.post(reverse('toggle_like', args=[self.post.pk]))
        response = self.client.post(reverse('toggle_like', args=[self.post.pk]))
        data = response.json()
        self.assertFalse(data['liked'])

    def test_like_sin_login_redirige(self):
        self.client.logout()
        response = self.client.post(reverse('toggle_like', args=[self.post.pk]))
        self.assertEqual(response.status_code, 302)


# ============================================
# REGISTRO
# ============================================
class RegistroViewTest(TestCase):
    def setUp(self):
        self.client = Client()

    def test_registro_get_responde_200(self):
        response = self.client.get(reverse('registro'))
        self.assertEqual(response.status_code, 200)

    def test_registro_post_crea_usuario(self):
        response = self.client.post(reverse('registro'), {
            'username': 'nuevo',
            'email': 'nuevo@test.com',
            'password1': 'UnaClaveSegura123!',
            'password2': 'UnaClaveSegura123!',
        })
        self.assertEqual(response.status_code, 302)
        self.assertTrue(User.objects.filter(username='nuevo').exists())


# ============================================
# LOGIN
# ============================================
class LoginViewTest(TestCase):
    def setUp(self):
        self.client = Client()
        self.user = User.objects.create_user(username='juan', password='test1234')

    def test_login_get_responde_200(self):
        response = self.client.get(reverse('login'))
        self.assertEqual(response.status_code, 200)

    def test_login_exitoso(self):
        response = self.client.post(reverse('login'), {
            'username': 'juan',
            'password': 'test1234',
        })
        self.assertEqual(response.status_code, 302)

    def test_login_fallido(self):
        response = self.client.post(reverse('login'), {
            'username': 'juan',
            'password': 'incorrecta',
        })
        self.assertEqual(response.status_code, 200)  # No redirige