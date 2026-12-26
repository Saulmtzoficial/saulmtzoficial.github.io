# Saúl Martínez — Portfolio V4.0

Portafolio estático bilingüe, sin frameworks ni dependencias externas. Abre index.html en tu navegador o sirve la carpeta con un servidor HTTP estático. Para actualizar tu página alojada, sube todo el contenido de portfolio-v4 al directorio de publicación conservando las rutas relativas.

## Estructura
- index.html: presentación, cuatro proyectos, competencias, perfil, formación y contacto.
- motryx.html: sistema robótico de seis ejes y gemelo digital, identidad visual y evidencias.
- sentinel.html: visión artificial industrial, identidad visual y resultados reportados.
- shinkai.html: preparación del equipo para el Reto Bushido SMC 2027.
- automation.html: prácticas de automatización, TIA Portal, PLC y HMI.
- styles.css: identidad visual, fondo técnico y diseño responsive. Las variables de color controlan ambos temas.
- app.js: cambio de idioma y tema, render MOTRYX localizado, navegación móvil y ampliación de imágenes.
- assets/: logotipos y escudo proporcionados, renders conceptuales de proyectos y competencias técnicas, capturas reales de MOTRYX y favicon. Los renders están optimizados en WebP.

## Actualizar contenido
El inglés aparece dentro de cada elemento HTML. Su traducción está en data-es; para imágenes, alt y data-alt-es; cuando hay una variante en español, data-src-es cambia también la imagen. Edita ambos textos para conservar la coherencia. Duplica una ficha de proyecto para añadir otra y crea un enlace relativo desde index.html.

## Antes de publicar
- Actualiza cualquier dato de desempeño contra sus resultados originales y verifica enlaces externos de contacto y GitHub.
- Los renders son ilustraciones conceptuales, no fotografías de prototipos terminados ni capturas de TIA Portal. Las capturas originales de MOTRYX se conservan en su galería.
- SHINKAI se describe como equipo en preparación, sin afirmar clasificación ni resultado en la edición 2027; se debe confirmar la convocatoria oficial.
- MOTRYX se describe como proyecto en desarrollo; The Sentinel como prototipo terminado. No se incluyen resultados físicos no verificados. El render de The Sentinel incluye funciones propuestas de HMI y trazabilidad QR, no una prueba de su implementación.
