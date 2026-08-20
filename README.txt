PÁGINA DE CUMPLEAÑOS PARA RIVERS
================================

ARCHIVOS
- index.html
- styles.css
- script.js

CÓMO ABRIRLA
1. Descomprime la carpeta.
2. Haz doble clic en index.html.
3. Para verla igual que en internet, necesitas conexión porque:
   - las fotos son enlaces externos,
   - los videos se reproducen desde TikTok,
   - las tipografías cargan desde Google Fonts.

CÓMO PUBLICARLA GRATIS
Puedes subir los 3 archivos juntos a Netlify Drop, GitHub Pages o Vercel.
No necesitas Node.js ni instalar paquetes.

IMPORTANTE SOBRE LAS FOTOS
Las imágenes están enlazadas desde sitios públicos de noticias y pueden dejar de cargar si esos sitios cambian sus URLs.
Si quieres que la página sea 100% estable, descarga fotos que tengas permiso de usar, guárdalas dentro de una carpeta /assets y cambia los src="https://..." por rutas como src="assets/rivers-1.jpg".

LOS TIKTOKS
La página usa el reproductor iframe oficial de TikTok con los IDs de los 6 videos compartidos.

PERSONALIZACIÓN RÁPIDA
- Texto principal: index.html
- Colores: al inicio de styles.css, dentro de :root
- Cuenta regresiva: script.js -> birthday

Diseño preparado para escritorio y celular.

ACTUALIZACIÓN - IMÁGENES PERSONALIZABLES
-----------------------------------------
1. Imagen principal de Rivers:
   - Ruta por defecto en index.html: images/rivers-principal.jpg
   - Puedes colocar tu foto con ese mismo nombre o cambiar el atributo src.
   - Si la imagen no existe, se mostrará automáticamente placeholder-principal.svg.

2. Sección "La Elegida":
   - Ruta por defecto en index.html: images/la-elegida.png
   - Coloca ahí la captura/portada del juego o cambia el atributo src.
   - Si no existe, se mostrará automáticamente placeholder-la-elegida.svg.

Las dos rutas están marcadas con comentarios visibles dentro de index.html.
