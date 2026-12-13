import os
from django.core.asgi import get_asgi_application

# 1. Configuramos el entorno PRIMERO
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'core.settings')

# 2. Inicializamos Django (esto carga las apps)
django_asgi_app = get_asgi_application()

# 3. AHORA SÍ podemos importar Channels, rutas y middleware
from channels.routing import ProtocolTypeRouter, URLRouter
import posts.routing
from core.middleware import JWTAuthMiddleware

application = ProtocolTypeRouter({
    "http": django_asgi_app,
    "websocket": JWTAuthMiddleware(
        URLRouter(
            posts.routing.websocket_urlpatterns
        )
    ),
})