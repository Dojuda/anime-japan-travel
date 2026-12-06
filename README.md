# Anime Japan Travel

Sitio web bilingüe (español / inglés) de turismo por Japón inspirado en la cultura del anime.
Proyecto del curso **Programación Web (213025)** de la Universidad Nacional Abierta y a Distancia (UNAD), Fase 5: publicación del sitio web en un repositorio en línea.

**Sitio publicado (Netlify):** https://anime-japan-travel.netlify.app/

## Páginas

| Archivo | Contenido |
|---|---|
| `index.html` | Inicio: mensaje de bienvenida personalizado y slider «Postales de la ruta» |
| `destinos.html` | Destinos: Akihabara, Kanda Myojin, Odaiba, Kamakura y Enoshima |
| `planifica.html` | Planificación del viaje: itinerario por días y mapa |

## Funcionalidades

- Menú desplegable con ratón (`mouseover` / `mouseout`), toque y teclado.
- Slider de imágenes con cambio automático (`setInterval`) y navegación manual.
- Mensaje de bienvenida según la hora del día y el idioma del navegador.
- Traducción completa español / inglés de las tres páginas (textos, menús, botones, textos alternativos, etiquetas accesibles, títulos y descripciones), con selector ES / EN que recuerda la preferencia del visitante y detección del idioma del navegador.
- Diseño adaptable a teléfonos, tabletas y escritorio.

## Estructura

```
index.html  destinos.html  planifica.html
css/styles.css      estilos y diseño adaptable
js/main.js          menú desplegable, slider, mensajes dinámicos y traducción ES / EN
images/             fotografías, mapa y favicon
```

Es un sitio estático hecho con HTML, CSS y JavaScript nativo: no usa frameworks, dependencias ni proceso de compilación. Todas las rutas son relativas, por lo que funciona igual abierto en local que publicado.

## Publicación

El código se aloja en este repositorio de GitHub y el sitio se publica con Netlify, conectado al repositorio. Configuración del despliegue:

| Opción de Netlify | Valor |
|---|---|
| Branch to deploy | `main` |
| Base directory | *(vacío)* |
| Build command | *(vacío: no se necesita compilación)* |
| Publish directory | *(vacío: la raíz del repositorio, donde está `index.html`)* |

Cada `git push` a la rama `main` vuelve a publicar el sitio automáticamente.

## Ver en local

Abra `index.html` en un navegador actualizado.
