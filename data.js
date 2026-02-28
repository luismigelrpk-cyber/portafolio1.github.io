window.APP_DATA = {
    exercises: [
        {
            id: 'html-1',
            type: 'exercise',
            category: 'HTML',
            title: 'Títulos y Párrafos',
            description: 'Usa etiquetas <code>&lt;h1&gt;</code> para el título principal y <code>&lt;p&gt;</code> para el texto descriptivo.',
            exampleCode: '<h1>Mi Título</h1>\n<p>Este es un párrafo de ejemplo.</p>',
            projectContext: '<b>Proyecto Real:</b> Estás creando la sección "Sobre mí" de un portafolio profesional para un cliente freelance.',
            initialCode: {
                html: '<!-- Crea un h1 y un párrafo aquí -->\n',
                css: 'body { font-family: sans-serif; padding: 20px; }',
                js: ''
            }
        },
        {
            id: 'html-2',
            type: 'exercise',
            category: 'HTML',
            title: 'Listas y Enlaces',
            description: 'Crea una lista desordenada (<code>&lt;ul&gt;</code>) con 3 elementos y un enlace (<code>&lt;a&gt;</code>) que lleve a Google.',
            exampleCode: '<ul>\n  <li>Elemento 1</li>\n</ul>\n<a href="https://google.com">Link</a>',
            projectContext: '<b>Proyecto Real:</b> Creando el menú de navegación y links de contacto para una página de servicios de plomería.',
            initialCode: {
                html: '<!-- Agrega tu lista y enlace aquí -->\n',
                css: 'body { padding: 20px; }',
                js: ''
            }
        },
        {
            id: 'html-3',
            type: 'exercise',
            category: 'HTML',
            title: 'Imágenes y Atributo Alt',
            description: 'Inserta una imagen usando la etiqueta <code>&lt;img&gt;</code> con los atributos <code>src</code> y <code>alt</code>.',
            exampleCode: '<img src="https://via.placeholder.com/150" alt="Imagen de ejemplo">',
            projectContext: '<b>Proyecto Real:</b> Agregando el logo de la empresa en el encabezado de un sitio corporativo.',
            initialCode: {
                html: '<!-- Inserta una imagen aquí -->\n',
                css: 'img { border-radius: 8px; }',
                js: ''
            }
        },
        {
            id: 'html-4',
            type: 'exercise',
            category: 'HTML',
            title: 'Tablas de Datos',
            description: 'Crea una tabla con 2 filas y 2 columnas usando <code>&lt;table&gt;</code>, <code>&lt;tr&gt;</code>, <code>&lt;th&gt;</code> y <code>&lt;td&gt;</code>.',
            exampleCode: '<table>\n  <tr><th>Nombre</th><th>Edad</th></tr>\n  <tr><td>Juan</td><td>25</td></tr>\n</table>',
            projectContext: '<b>Proyecto Real:</b> Mostrando una tabla de precios para diferentes planes de suscripción.',
            initialCode: {
                html: '<!-- Agrega tu tabla aquí -->\n',
                css: 'table, th, td { border: 1px solid black; border-collapse: collapse; padding: 8px; }',
                js: ''
            }
        },
        {
            id: 'html-5',
            type: 'exercise',
            category: 'HTML',
            title: 'Formularios: Inputs de Texto',
            description: 'Crea un formulario con un campo de texto (<code>&lt;input type="text"&gt;</code>) y una etiqueta (<code>&lt;label&gt;</code>).',
            exampleCode: '<label for="nombre">Nombre:</label>\n<input type="text" id="nombre">',
            projectContext: '<b>Proyecto Real:</b> Creando el campo de nombre en un formulario de registro de usuario.',
            initialCode: {
                html: '<!-- Crea un label e input aquí -->\n',
                css: 'input { margin: 10px; padding: 5px; }',
                js: ''
            }
        },
        {
            id: 'html-6',
            type: 'exercise',
            category: 'HTML',
            title: 'Botones de Envío',
            description: 'Agrega un botón de envío (<code>&lt;button type="submit"&gt;</code>) a un formulario.',
            exampleCode: '<button type="submit">Enviar</button>',
            projectContext: '<b>Proyecto Real:</b> Finalizando un formulario de contacto para que el usuario pueda enviar su mensaje.',
            initialCode: {
                html: '<form>\n  <input type="text">\n  <!-- Agrega el botón aquí -->\n</form>',
                css: 'button { background-color: blue; color: white; padding: 10px; border: none; }',
                js: ''
            }
        },
        {
            id: 'html-7',
            type: 'exercise',
            category: 'HTML',
            title: 'Secciones Semánticas: Header',
            description: 'Usa la etiqueta semántica <code>&lt;header&gt;</code> para envolver el título de tu página.',
            exampleCode: '<header>\n  <h1>Bienvenido</h1>\n</header>',
            projectContext: '<b>Proyecto Real:</b> Estructurando el encabezado principal de un blog de noticias.',
            initialCode: {
                html: '<!-- Envuelve el h1 en un header -->\n<h1>Mi Blog</h1>',
                css: 'header { background: #eee; padding: 10px; }',
                js: ''
            }
        },
        {
            id: 'html-8',
            type: 'exercise',
            category: 'HTML',
            title: 'Navegación Semántica: Nav',
            description: 'Usa la etiqueta <code>&lt;nav&gt;</code> para definir una sección con enlaces de navegación.',
            exampleCode: '<nav>\n  <a href="#inicio">Inicio</a>\n  <a href="#contacto">Contacto</a>\n</nav>',
            projectContext: '<b>Proyecto Real:</b> Creando el menú principal de una aplicación web profesional.',
            initialCode: {
                html: '<!-- Agrega una sección nav con al menos dos enlaces -->\n',
                css: 'nav a { margin-right: 15px; text-decoration: none; color: green; }',
                js: ''
            }
        },
        {
            id: 'html-9',
            type: 'exercise',
            category: 'HTML',
            title: 'Checkboxes y Radios',
            description: 'Crea un checkbox y un radio button con sus respectivas etiquetas.',
            exampleCode: '<input type="checkbox" id="acepto"> <label for="acepto">Acepto</label>',
            projectContext: '<b>Proyecto Real:</b> Añadiendo opciones de preferencias en el perfil de un usuario.',
            initialCode: {
                html: '<!-- Agrega un checkbox y un radio button aquí -->\n',
                css: 'label { font-size: 14px; }',
                js: ''
            }
        },
        {
            id: 'html-10',
            type: 'exercise',
            category: 'HTML',
            title: 'Atributos de Texto: Negrita y Cursiva',
            description: 'Usa <code>&lt;strong&gt;</code> y <code>&lt;em&gt;</code> para dar énfasis al texto.',
            exampleCode: 'Este texto es <strong>muy importante</strong> y este es <em>enfatizado</em>.',
            projectContext: '<b>Proyecto Real:</b> Mejorando la legibilidad de una descripción de producto en una tienda online.',
            initialCode: {
                html: '<p>Este es un texto normal que necesita énfasis.</p>',
                css: '',
                js: ''
            }
        },
        { id: 'html-11', type: 'exercise', category: 'HTML', title: 'Comentarios', description: 'Agrega un comentario en el código HTML.', exampleCode: '<!-- Esto es un comentario -->', projectContext: '<b>Proyecto Real:</b> Documentando secciones de código para otros desarrolladores.', initialCode: { html: '<h1>Contenido</h1>\n', css: '', js: '' } },
        { id: 'html-12', type: 'exercise', category: 'HTML', title: 'Salto de Línea', description: 'Usa la etiqueta <code>&lt;br&gt;</code> para crear un salto de línea.', exampleCode: 'Línea 1<br>Línea 2', projectContext: '<b>Proyecto Real:</b> Formateando una dirección en la página de contacto.', initialCode: { html: '<p>C/ Mayor 5, Madrid</p>', css: '', js: '' } },
        { id: 'html-13', type: 'exercise', category: 'HTML', title: 'Línea Horizontal', description: 'Usa <code>&lt;hr&gt;</code> para separar secciones visualmente.', exampleCode: '<hr>', projectContext: '<b>Proyecto Real:</b> Separando artículos en el feed de un blog.', initialCode: { html: '<h3>Artículo 1</h3><p>Contenido...</p>\n<h3>Artículo 2</h3>', css: '', js: '' } },
        { id: 'html-14', type: 'exercise', category: 'HTML', title: 'Atributo Title', description: 'Agrega el atributo <code>title</code> a un elemento para mostrar un tooltip.', exampleCode: '<p title="Más información">Pasa el mouse</p>', projectContext: '<b>Proyecto Real:</b> Añadiendo ayudas contextuales en una interfaz compleja.', initialCode: { html: '<button>Eliminar</button>', css: '', js: '' } },
        { id: 'html-15', type: 'exercise', category: 'HTML', title: 'Inputs de Contraseña', description: 'Usa <code>&lt;input type="password"&gt;</code> para campos sensibles.', exampleCode: '<input type="password">', projectContext: '<b>Proyecto Real:</b> Implementando el campo de password en el login.', initialCode: { html: '<label>Contraseña:</label>\n', css: '', js: '' } },
        { id: 'html-16', type: 'exercise', category: 'HTML', title: 'Inputs Numéricos', description: 'Usa <code>type="number"</code> con atributos <code>min</code> y <code>max</code>.', exampleCode: '<input type="number" min="1" max="10">', projectContext: '<b>Proyecto Real:</b> Selector de cantidad en un carrito de compras.', initialCode: { html: '<label>Cantidad:</label>\n', css: '', js: '' } },
        { id: 'html-17', type: 'exercise', category: 'HTML', title: 'Listas Ordenadas', description: 'Usa <code>&lt;ol&gt;</code> para crear listas numeradas.', exampleCode: '<ol><li>Paso 1</li></ol>', projectContext: '<b>Proyecto Real:</b> Mostrando los pasos para seguir una receta.', initialCode: { html: '<!-- Crea una lista ordenada aquí -->\n', css: '', js: '' } },
        { id: 'html-18', type: 'exercise', category: 'HTML', title: 'Atributo Target Blank', description: 'Abre un enlace en una nueva pestaña usando <code>target="_blank"</code>.', exampleCode: '<a href="#" target="_blank">Abrir fuera</a>', projectContext: '<b>Proyecto Real:</b> Enlazando a redes sociales externas.', initialCode: { html: '<a href="https://twitter.com">Twitter</a>', css: '', js: '' } },
        { id: 'html-19', type: 'exercise', category: 'HTML', title: 'Iframe básico', description: 'Inserta una página externa usando <code>&lt;iframe&gt;</code>.', exampleCode: '<iframe src="https://example.com"></iframe>', projectContext: '<b>Proyecto Real:</b> Embebiendo un video o un mapa en la web.', initialCode: { html: '<!-- Inserta un iframe aquí -->\n', css: 'iframe { width: 100%; height: 200px; }', js: '' } },
        { id: 'html-20', type: 'exercise', category: 'HTML', title: 'Select y Options', description: 'Crea una lista desplegable usando <code>&lt;select&gt;</code>.', exampleCode: '<select><option>Opción 1</option></select>', projectContext: '<b>Proyecto Real:</b> Selector de país en un formulario de registro.', initialCode: { html: '<label>Elige:</label>\n', css: '', js: '' } },
        { id: 'html-21', type: 'exercise', category: 'HTML', title: 'Textarea para comentarios', description: 'Usa <code>&lt;textarea&gt;</code> para textos largos.', exampleCode: '<textarea rows="4"></textarea>', projectContext: '<b>Proyecto Real:</b> Sección de comentarios o mensajes de contacto.', initialCode: { html: '<!-- Agrega un textarea -->\n', css: '', js: '' } },
        { id: 'html-22', type: 'exercise', category: 'HTML', title: 'Etiqueta Main', description: 'Usa <code>&lt;main&gt;</code> para el contenido principal.', exampleCode: '<main>...</main>', projectContext: '<b>Proyecto Real:</b> Estructurando el cuerpo principal de una página.', initialCode: { html: '<h1>Título</h1><p>Contenido</p>', css: '', js: '' } },
        { id: 'html-23', type: 'exercise', category: 'HTML', title: 'Etiqueta Footer', description: 'Usa <code>&lt;footer&gt;</code> para el pie de página.', exampleCode: '<footer>Derechos reservados</footer>', projectContext: '<b>Proyecto Real:</b> Creando el copyright y links del footer.', initialCode: { html: '<!-- Agrega un footer al final -->\n', css: 'footer { border-top: 1px solid #ccc; }', js: '' } },
        { id: 'html-24', type: 'exercise', category: 'HTML', title: 'Atributo Required', description: 'Haz que un input sea obligatorio usando <code>required</code>.', exampleCode: '<input type="text" required>', projectContext: '<b>Proyecto Real:</b> Validando campos básicos de un formulario.', initialCode: { html: '<form><input type="text"><button>Enviar</button></form>', css: '', js: '' } },
        { id: 'html-25', type: 'exercise', category: 'HTML', title: 'Input de Fecha', description: 'Usa <code>type="date"</code> para elegir fechas.', exampleCode: '<input type="date">', projectContext: '<b>Proyecto Real:</b> Selector de fecha de nacimiento o cita.', initialCode: { html: '<label>Fecha:</label>\n', css: '', js: '' } },
        { id: 'html-26', type: 'exercise', category: 'HTML', title: 'Input de Color', description: 'Usa <code>type="color"</code> para elegir un color.', exampleCode: '<input type="color">', projectContext: '<b>Proyecto Real:</b> Herramienta de personalización de perfil.', initialCode: { html: '<label>Elige tu color:</label>\n', css: '', js: '' } },
        { id: 'html-27', type: 'exercise', category: 'HTML', title: 'Input Range', description: 'Usa <code>type="range"</code> para un slider numérico.', exampleCode: '<input type="range" min="0" max="100">', projectContext: '<b>Proyecto Real:</b> Control de volumen o filtro de precio.', initialCode: { html: '<label>Volumen:</label>\n', css: '', js: '' } },
        { id: 'html-28', type: 'exercise', category: 'HTML', title: 'Etiqueta Article', description: 'Usa <code>&lt;article&gt;</code> para contenido independiente.', exampleCode: '<article><h2>Noticia</h2></article>', projectContext: '<b>Proyecto Real:</b> Estructurando posts individuales en un blog.', initialCode: { html: '<!-- Crea un article aquí -->\n', css: '', js: '' } },
        { id: 'html-29', type: 'exercise', category: 'HTML', title: 'Etiqueta Section', description: 'Usa <code>&lt;section&gt;</code> para agrupar temáticamente.', exampleCode: '<section>...</section>', projectContext: '<b>Proyecto Real:</b> Dividiendo una landing page en heros, servicios, etc.', initialCode: { html: '<!-- Divide el contenido en secciones -->\n', css: '', js: '' } },
        { id: 'html-30', type: 'exercise', category: 'HTML', title: 'Etiqueta Aside', description: 'Usa <code>&lt;aside&gt;</code> para contenido tangencial (sidebar).', exampleCode: '<aside>Links de interés</aside>', projectContext: '<b>Proyecto Real:</b> Creando la barra lateral con widgets.', initialCode: { html: '<!-- Agrega un aside -->\n', css: '', js: '' } },
        { id: 'html-31', type: 'exercise', category: 'HTML', title: 'Details y Summary', description: 'Crea un widget de acordeón nativo.', exampleCode: '<details><summary>Ver más</summary>Contenido oculto</details>', projectContext: '<b>Proyecto Real:</b> Sección de preguntas frecuentes (FAQ).', initialCode: { html: '<!-- Crea un details aquí -->\n', css: '', js: '' } },
        { id: 'html-32', type: 'exercise', category: 'HTML', title: 'Etiqueta Code', description: 'Muestra fragmentos de código con <code>&lt;code&gt;</code>.', exampleCode: 'Utiliza el comando <code>console.log()</code>.', projectContext: '<b>Proyecto Real:</b> Documentación técnica para desarrolladores.', initialCode: { html: '<p>Instala el paquete con npm install.</p>', css: '', js: '' } },
        { id: 'html-33', type: 'exercise', category: 'HTML', title: 'Etiqueta Mark', description: 'Resalta texto clave con <code>&lt;mark&gt;</code>.', exampleCode: 'Texto <mark>resaltado</mark>.', projectContext: '<b>Proyecto Real:</b> Buscador que resalta los términos encontrados.', initialCode: { html: '<p>El precio final es de 50€ con descuento.</p>', css: '', js: '' } },
        { id: 'html-34', type: 'exercise', category: 'HTML', title: 'Atributo Download', description: 'Crea un link que descarga un archivo.', exampleCode: '<a href="file.pdf" download>Descargar</a>', projectContext: '<b>Proyecto Real:</b> Botón de descarga de CV en un portafolio.', initialCode: { html: '<a href="#">Mi PDF</a>', css: '', js: '' } },
        { id: 'html-35', type: 'exercise', category: 'HTML', title: 'Input File', description: 'Permite subir archivos con <code>type="file"</code>.', exampleCode: '<input type="file">', projectContext: '<b>Proyecto Real:</b> Subida de foto de perfil.', initialCode: { html: '<label>Sube tu foto:</label>\n', css: '', js: '' } },
        { id: 'html-36', type: 'exercise', category: 'HTML', title: 'Data List', description: 'Crea sugerencias de autocompletado nativas.', exampleCode: '<input list="colors"><datalist id="colors"><option value="Rojo"></datalist>', projectContext: '<b>Proyecto Real:</b> Formulario de búsqueda con sugerencias rápidas.', initialCode: { html: '<!-- Crea un input con datalist -->\n', css: '', js: '' } },
        { id: 'html-37', type: 'exercise', category: 'HTML', title: 'Etiqueta Progress', description: 'Muestra el progreso de una tarea.', exampleCode: '<progress value="70" max="100"></progress>', projectContext: '<b>Proyecto Real:</b> Barra de carga de un perfil completado.', initialCode: { html: '<label>Progreso:</label>\n', css: '', js: '' } },
        { id: 'html-38', type: 'exercise', category: 'HTML', title: 'Etiqueta Meter', description: 'Muestra una medida en un rango.', exampleCode: '<meter value="0.6">60%</meter>', projectContext: '<b>Proyecto Real:</b> Indicador de fuerza de contraseña.', initialCode: { html: '<label>Memoria:</label>\n', css: '', js: '' } },
        { id: 'html-39', type: 'exercise', category: 'HTML', title: 'Atributo Spellcheck', description: 'Controla la corrección ortográfica.', exampleCode: '<textarea spellcheck="true"></textarea>', projectContext: '<b>Proyecto Real:</b> Editor de texto con corrector dinámico.', initialCode: { html: '<textarea placeholder="Escribe aquí..."></textarea>', css: '', js: '' } },
        { id: 'html-40', type: 'exercise', category: 'HTML', title: 'Etiqueta Figure y Figcaption', description: 'Agrupa imágenes con sus leyendas.', exampleCode: '<figure><img src="#"><figcaption>Leyenda</figcaption></figure>', projectContext: '<b>Proyecto Real:</b> Ilustraciones en un post informativo con descripción.', initialCode: { html: '<!-- Agrupa imagen y texto -->\n', css: 'img { width: 100%; }', js: '' } },
        { id: 'css-1', type: 'exercise', category: 'CSS', title: 'Colores de Fondo', description: 'Cambia el fondo del body a <code>#f0f2f5</code>.', exampleCode: 'body { background-color: #f0f2f5; }', projectContext: '<b>Proyecto Real:</b> Definiendo el color base de una red social.', initialCode: { html: '<h1>Contenido</h1>', css: 'body {\n  /* Tu código */\n}', js: '' } },
        { id: 'css-2', type: 'exercise', category: 'CSS', title: 'Color de Texto', description: 'Cambia el color del h1 a <code>tomato</code>.', exampleCode: 'h1 { color: tomato; }', projectContext: '<b>Proyecto Real:</b> Dando estilo a los títulos de un blog de cocina.', initialCode: { html: '<h1>Receta de Pasta</h1>', css: '', js: '' } },
        { id: 'css-3', type: 'exercise', category: 'CSS', title: 'Tamaño de Fuente', description: 'Cambia el tamaño del párrafo a <code>18px</code>.', exampleCode: 'p { font-size: 18px; }', projectContext: '<b>Proyecto Real:</b> Mejorando la legibilidad del texto de un eBook.', initialCode: { html: '<p>Este es un texto para leer.</p>', css: '', js: '' } },
        { id: 'css-4', type: 'exercise', category: 'CSS', title: 'Alineación de Texto', description: 'Centra el texto del h1 usando <code>text-align: center</code>.', exampleCode: 'h1 { text-align: center; }', projectContext: '<b>Proyecto Real:</b> Centrando el título en la cabecera de la web.', initialCode: { html: '<h1>Título Centrado</h1>', css: '', js: '' } },
        { id: 'css-5', type: 'exercise', category: 'CSS', title: 'Fuentes Personalizadas', description: 'Cambia la fuente a <code>sans-serif</code>.', exampleCode: 'body { font-family: sans-serif; }', projectContext: '<b>Proyecto Real:</b> Aplicando la identidad visual de una marca.', initialCode: { html: '<p>Texto con nueva fuente</p>', css: '', js: '' } },
        { id: 'css-6', type: 'exercise', category: 'CSS', title: 'Box Model: Padding', description: 'Agrega un relleno de <code>20px</code> a un div.', exampleCode: 'div { padding: 20px; }', projectContext: '<b>Proyecto Real:</b> Creando espacio interno en una tarjeta de producto.', initialCode: { html: '<div style="background: lightblue;">Contenido con Padding</div>', css: '', js: '' } },
        { id: 'css-7', type: 'exercise', category: 'CSS', title: 'Box Model: Margin', description: 'Agrega un margen externo de <code>30px</code>.', exampleCode: 'div { margin: 30px; }', projectContext: '<b>Proyecto Real:</b> Separando elementos en una lista de artículos.', initialCode: { html: '<div style="background: lightgreen;">Caja con Margen</div>', css: '', js: '' } },
        { id: 'css-8', type: 'exercise', category: 'CSS', title: 'Bordes', description: 'Agrega un borde sólido de <code>2px</code> negro.', exampleCode: 'div { border: 2px solid black; }', projectContext: '<b>Proyecto Real:</b> Enmarcando fotos en una galería de arte.', initialCode: { html: '<div>Caja con borde</div>', css: '', js: '' } },
        { id: 'css-9', type: 'exercise', category: 'CSS', title: 'Border Radius', description: 'Redondea las esquinas un <code>10px</code>.', exampleCode: 'div { border-radius: 10px; }', projectContext: '<b>Proyecto Real:</b> Creando botones modernos con bordes curvos.', initialCode: { html: '<div style="background: gold; padding: 20px;">Caja Redondeada</div>', css: '', js: '' } },
        { id: 'css-10', type: 'exercise', category: 'CSS', title: 'Sombras (Box Shadow)', description: 'Agrega una sombra suave a la caja.', exampleCode: 'div { box-shadow: 0 4px 8px rgba(0,0,0,0.2); }', projectContext: '<b>Proyecto Real:</b> Dando profundidad a los elementos de la interfaz.', initialCode: { html: '<div style="width: 100px; height: 100px; background: white; border: 1px solid #ddd;">Sombra</div>', css: '', js: '' } },
        { id: 'css-11', type: 'exercise', category: 'CSS', title: 'Ancho y Alto', description: 'Define un ancho de <code>200px</code> y alto de <code>100px</code>.', exampleCode: 'div { width: 200px; height: 100px; }', projectContext: '<b>Proyecto Real:</b> Dimensionando banners publicitarios.', initialCode: { html: '<div style="background: red;">Caja Medida</div>', css: '', js: '' } },
        { id: 'css-12', type: 'exercise', category: 'CSS', title: 'Display Block vs Inline', description: 'Cambia un span a <code>display: block</code>.', exampleCode: 'span { display: block; }', projectContext: '<b>Proyecto Real:</b> Estructurando enlaces en una lista vertical.', initialCode: { html: '<span>Línea 1</span><span>Línea 2</span>', css: '', js: '' } },
        { id: 'css-13', type: 'exercise', category: 'CSS', title: 'Flexbox: Container', description: 'Usa <code>display: flex</code> para alinear hijos.', exampleCode: '.parent { display: flex; }', projectContext: '<b>Proyecto Real:</b> Creando una fila de iconos de redes sociales.', initialCode: { html: '<div class="parent"><div>1</div><div>2</div></div>', css: '', js: '' } },
        { id: 'css-14', type: 'exercise', category: 'CSS', title: 'Flexbox: Centralizado', description: 'Centra contenido con <code>justify-content: center</code>.', exampleCode: '.parent { display: flex; justify-content: center; }', projectContext: '<b>Proyecto Real:</b> Centrando el logo en el navbar.', initialCode: { html: '<div class="parent" style="background: #eee;"><div>Logo</div></div>', css: '', js: '' } },
        { id: 'css-15', type: 'exercise', category: 'CSS', title: 'Grid: Columnas', description: 'Crea 3 columnas iguales con <code>grid-template-columns: repeat(3, 1fr)</code>.', exampleCode: '.grid { display: grid; grid-template-columns: 1fr 1fr 1fr; }', projectContext: '<b>Proyecto Real:</b> Maquetando una cuadrícula de productos.', initialCode: { html: '<div class="grid"><div>A</div><div>B</div><div>C</div></div>', css: '', js: '' } },
        { id: 'css-16', type: 'exercise', category: 'CSS', title: 'Opacidad', description: 'Cambia la opacidad a <code>0.5</code>.', exampleCode: 'div { opacity: 0.5; }', projectContext: '<b>Proyecto Real:</b> Efecto de desactivado para botones o overlays.', initialCode: { html: '<div style="background: blue; color: white;">Transparente</div>', css: '', js: '' } },
        { id: 'css-17', type: 'exercise', category: 'CSS', title: 'Z-Index', description: 'Controla el orden de capas con <code>z-index</code>.', exampleCode: 'div { z-index: 10; }', projectContext: '<b>Proyecto Real:</b> Superponiendo modales o menús desplegables.', initialCode: { html: '<div style="position: absolute; background: red;">A</div><div style="position: absolute; background: blue; left: 20px;">B</div>', css: 'div { width: 50px; height: 50px; }', js: '' } },
        { id: 'css-18', type: 'exercise', category: 'CSS', title: 'Pseudoclase Hover', description: 'Cambia el color al pasar el mouse.', exampleCode: 'button:hover { background: skyblue; }', projectContext: '<b>Proyecto Real:</b> Feedback visual interactivo en botones.', initialCode: { html: '<button>Pasa el mouse</button>', css: '', js: '' } },
        { id: 'css-19', type: 'exercise', category: 'CSS', title: 'Pseudoclase Active', description: 'Estilo cuando se hace clic.', exampleCode: 'button:active { transform: scale(0.95); }', projectContext: '<b>Proyecto Real:</b> Animación de pulsación en botones de app móvil.', initialCode: { html: '<button>Haz clic aquí</button>', css: '', js: '' } },
        { id: 'css-20', type: 'exercise', category: 'CSS', title: 'Transiciones', description: 'Suaviza cambios con <code>transition: all 0.3s</code>.', exampleCode: 'div { transition: background 0.5s; }', projectContext: '<b>Proyecto Real:</b> Transiciones suaves de color en el menú.', initialCode: { html: '<div id="box" style="width: 100px; height: 100px; background: red;">Hover suave</div>', css: '#box:hover { background: blue; }', js: '' } },
        { id: 'css-21', type: 'exercise', category: 'CSS', title: 'Uso de Variables', description: 'Define y usa una variable CSS.', exampleCode: ':root { --main-color: red; } div { color: var(--main-color); }', projectContext: '<b>Proyecto Real:</b> Gestionando temas globales de la aplicación.', initialCode: { html: '<div>Texto con variable</div>', css: '', js: '' } },
        { id: 'css-22', type: 'exercise', category: 'CSS', title: 'Degradados (Gradients)', description: 'Crea un fondo degradado.', exampleCode: 'div { background: linear-gradient(to right, red, yellow); }', projectContext: '<b>Proyecto Real:</b> Fondos premium para banners de héroe.', initialCode: { html: '<div style="height: 100px;">Degradado</div>', css: '', js: '' } },
        { id: 'css-23', type: 'exercise', category: 'CSS', title: 'Object Fit', description: 'Ajusta una imagen sin deformarla con <code>object-fit: cover</code>.', exampleCode: 'img { object-fit: cover; }', projectContext: '<b>Proyecto Real:</b> Galería de fotos con tamaños uniformes.', initialCode: { html: '<img src="https://via.placeholder.com/300" style="width: 100px; height: 100px;">', css: '', js: '' } },
        { id: 'css-24', type: 'exercise', category: 'CSS', title: 'Position Absolute', description: 'Posiciona un elemento relativo a su padre.', exampleCode: 'div { position: absolute; top: 10px; right: 10px; }', projectContext: '<b>Proyecto Real:</b> Colocando un badge de "Nuevo" sobre una imagen.', initialCode: { html: '<div style="position: relative; width: 200px; height: 200px; background: #eee;">Padre<div class="child" style="background: red;">Hijo</div></div>', css: '', js: '' } },
        { id: 'css-25', type: 'exercise', category: 'CSS', title: 'Position Fixed', description: 'Mantén un elemento fijo al scroll.', exampleCode: 'nav { position: fixed; top: 0; width: 100%; }', projectContext: '<b>Proyecto Real:</b> Barra de navegación que siempre es visible.', initialCode: { html: '<nav style="background: black; color: white;">Nav Fijo</nav><div style="height: 2000px;">Scroll down...</div>', css: '', js: '' } },
        { id: 'css-26', type: 'exercise', category: 'CSS', title: 'Cursor Pointer', description: 'Cambia el cursor al pasar por un elemento.', exampleCode: 'div { cursor: pointer; }', projectContext: '<b>Proyecto Real:</b> Indicando que un área es cliqueable.', initialCode: { html: '<div style="padding: 20px; background: #ddd;">Pasa el mouse</div>', css: '', js: '' } },
        { id: 'css-27', type: 'exercise', category: 'CSS', title: 'Overflow Hidden', description: 'Oculta el contenido que sobresale.', exampleCode: 'div { overflow: hidden; }', projectContext: '<b>Proyecto Real:</b> Recortando bordes en sliders de imágenes.', initialCode: { html: '<div style="width: 50px; height: 50px; background: red;">Este texto es muy largo para la caja</div>', css: '', js: '' } },
        { id: 'css-28', type: 'exercise', category: 'CSS', title: 'Transform Scale', description: 'Aumenta el tamaño con <code>transform: scale(1.2)</code>.', exampleCode: 'img:hover { transform: scale(1.1); }', projectContext: '<b>Proyecto Real:</b> Animación de zoom al ver productos.', initialCode: { html: '<div style="width: 100px; height: 100px; background: orange;">Escala</div>', css: '', js: '' } },
        { id: 'css-29', type: 'exercise', category: 'CSS', title: 'Transform Rotate', description: 'Rota un elemento <code>45deg</code>.', exampleCode: 'div { transform: rotate(45deg); }', projectContext: '<b>Proyecto Real:</b> Creando diseños diagonales o rombos.', initialCode: { html: '<div style="width: 100px; height: 100px; background: pink;">Rota</div>', css: '', js: '' } },
        { id: 'css-30', type: 'exercise', category: 'CSS', title: 'Media Queries Básicas', description: 'Cambia el fondo en pantallas menores a 600px.', exampleCode: '@media (max-width: 600px) { body { background: black; } }', projectContext: '<b>Proyecto Real:</b> Ajustando el diseño para teléfonos móviles.', initialCode: { html: '<h1>Responsivo</h1>', css: '', js: '' } },
        { id: 'css-31', type: 'exercise', category: 'CSS', title: 'Visibility Hidden', description: 'Oculta sin quitar el espacio.', exampleCode: 'div { visibility: hidden; }', projectContext: '<b>Proyecto Real:</b> Ocultando elementos temporalmente sin romper el layout.', initialCode: { html: '<div>Visible</div><div id="target">Invisible</div><div>Visible 2</div>', css: '', js: '' } },
        { id: 'css-32', type: 'exercise', category: 'CSS', title: 'Inherit (Herencia)', description: 'Fuerza a heredar el color del padre.', exampleCode: 'a { color: inherit; }', projectContext: '<b>Proyecto Real:</b> Manteniendo los links con el color del texto base.', initialCode: { html: '<div style="color: red;"><a href="#">Link rojo</a></div>', css: '', js: '' } },
        { id: 'css-33', type: 'exercise', category: 'CSS', title: 'Box Sizing', description: 'Usa <code>border-box</code> para incluir padding en el ancho.', exampleCode: '* { box-sizing: border-box; }', projectContext: '<b>Proyecto Real:</b> Evitando que el padding rompa tus medidas calculadas.', initialCode: { html: '<div style="width: 100px; padding: 20px; background: blue;">Caja segura</div>', css: '', js: '' } },
        { id: 'css-34', type: 'exercise', category: 'CSS', title: 'Pointer Events None', description: 'Haz que un elemento ignore los clics.', exampleCode: 'div { pointer-events: none; }', projectContext: '<b>Proyecto Real:</b> Creando overlays decorativos que no bloqueen los botones debajo.', initialCode: { html: '<div style="position: absolute; width: 100%; height: 100%; background: rgba(0,0,0,0.1);">Capa</div><button onclick="alert(\'ok\')">Boton</button>', css: '', js: '' } },
        { id: 'css-35', type: 'exercise', category: 'CSS', title: 'List Style Type', description: 'Quita los puntos de la lista.', exampleCode: 'ul { list-style: none; }', projectContext: '<b>Proyecto Real:</b> Limpiando listas para menús de navegación.', initialCode: { html: '<ul><li>Uno</li><li>Dos</li></ul>', css: '', js: '' } },
        { id: 'css-36', type: 'exercise', category: 'CSS', title: 'Text Decoration', description: 'Quita el subrayado de los enlaces.', exampleCode: 'a { text-decoration: none; }', projectContext: '<b>Proyecto Real:</b> Estilizando links en el pie de página.', initialCode: { html: '<a href="#">Link sin raya</a>', css: '', js: '' } },
        { id: 'css-37', type: 'exercise', category: 'CSS', title: 'Text Transform', description: 'Convierte el texto a MAYÚSCULAS.', exampleCode: 'h2 { text-transform: uppercase; }', projectContext: '<b>Proyecto Real:</b> Dando importancia a los títulos de secciones.', initialCode: { html: '<h2>Título pequeño</h2>', css: '', js: '' } },
        { id: 'css-38', type: 'exercise', category: 'CSS', title: 'Letter Spacing', description: 'Aumenta el espacio entre letras.', exampleCode: 'p { letter-spacing: 2px; }', projectContext: '<b>Proyecto Real:</b> Logotipos basados en texto minimalista.', initialCode: { html: '<p>Spacing</p>', css: '', js: '' } },
        { id: 'css-39', type: 'exercise', category: 'CSS', title: 'Line Height', description: 'Aumenta el espacio entre líneas.', exampleCode: 'p { line-height: 1.6; }', projectContext: '<b>Proyecto Real:</b> Mejorando la lectura de artículos largos.', initialCode: { html: '<p>Línea 1<br>Línea 2<br>Línea 3</p>', css: '', js: '' } },
        { id: 'css-40', type: 'exercise', category: 'CSS', title: 'Keyframes Animation', description: 'Crea una animación sencilla de parpadeo.', exampleCode: '@keyframes blink { 0% { opacity: 1; } 50% { opacity: 0; } 100% { opacity: 1; } } .box { animation: blink 1s infinite; }', projectContext: '<b>Proyecto Real:</b> Indicando que un sistema está grabando o activo.', initialCode: { html: '<div class="box" style="width: 20px; height: 20px; background: red; border-radius: 50%;"></div>', css: '', js: '' } },
        { id: 'js-1', type: 'exercise', category: 'JS', title: 'Variables y Constante', description: 'Declara una <code>const</code> llamada <code>PI</code> con valor <code>3.14</code>.', exampleCode: 'const PI = 3.14;', projectContext: '<b>Proyecto Real:</b> Configurando constantes matemáticas para un motor de físicas.', initialCode: { html: '', css: '', js: '// Declara PI aquí\n' } },
        { id: 'js-2', type: 'exercise', category: 'JS', title: 'Operaciones Aritméticas', description: 'Suma dos números y guárdalos en una variable <code>resultado</code>.', exampleCode: 'let resultado = 5 + 10;', projectContext: '<b>Proyecto Real:</b> Calculando el total de una factura en un e-commerce.', initialCode: { html: '', css: '', js: 'let a = 10; let b = 20;\n// Tu código aquí\n' } },
        { id: 'js-3', type: 'exercise', category: 'JS', title: 'Concatenación de Strings', description: 'Une "Hola" y "Mundo" en una variable.', exampleCode: 'let saludo = "Hola" + " Mundo";', projectContext: '<b>Proyecto Real:</b> Generando mensajes de bienvenida personalizados.', initialCode: { html: '', css: '', js: 'let nombre = "Juan";\n// Crea el mensaje "Bienvenido Juan"\n' } },
        { id: 'js-4', type: 'exercise', category: 'JS', title: 'Funciones Básicas', description: 'Crea una función llamada <code>saludar</code> que devuelva "Hola".', exampleCode: 'function saludar() { return "Hola"; }', projectContext: '<b>Proyecto Real:</b> Modularizando el código para reutilizar lógica de saludo.', initialCode: { html: '', css: '', js: '' } },
        { id: 'js-5', type: 'exercise', category: 'JS', title: 'Funciones de Flecha', description: 'Convierte una función normal a flecha <code>() => {}</code>.', exampleCode: 'const saludar = () => "Hola";', projectContext: '<b>Proyecto Real:</b> Usando sintaxis moderna de ES6.', initialCode: { html: '', css: '', js: 'function doble(x) { return x * 2; }\n// Conviértela a flecha\n' } },
        { id: 'js-6', type: 'exercise', category: 'JS', title: 'Condicional If', description: 'Si la <code>edad</code> es mayor a 18, muestra "Mayor".', exampleCode: 'if (edad > 18) { console.log("Mayor"); }', projectContext: '<b>Proyecto Real:</b> Validando acceso a contenido restringido por edad.', initialCode: { html: '', css: '', js: 'let edad = 20;\n// Tu código aquí\n' } },
        { id: 'js-7', type: 'exercise', category: 'JS', title: 'Bucles: For', description: 'Haz un bucle que imprima números del 1 al 5.', exampleCode: 'for (let i=1; i<=5; i++) { console.log(i); }', projectContext: '<b>Proyecto Real:</b> Listando elementos de una base de datos.', initialCode: { html: '', css: '', js: '' } },
        { id: 'js-8', type: 'exercise', category: 'JS', title: 'Arrays Básicos', description: 'Crea un array con tres nombres.', exampleCode: 'let nombres = ["Ana", "Luis", "Pepe"];', projectContext: '<b>Proyecto Real:</b> Almacenando una lista de tareas pendientes.', initialCode: { html: '', css: '', js: '' } },
        { id: 'js-9', type: 'exercise', category: 'JS', title: 'Array: Push', description: 'Agrega "David" al final del array.', exampleCode: 'lista.push("David");', projectContext: '<b>Proyecto Real:</b> Añadiendo nuevos usuarios a una lista activa.', initialCode: { html: '', css: '', js: 'let lista = ["Ana", "Pedro"];\n// Agrega aquí\n' } },
        { id: 'js-10', type: 'exercise', category: 'JS', title: 'Objetos Simples', description: 'Crea un objeto <code>persona</code> con <code>nombre</code> y <code>edad</code>.', exampleCode: 'const persona = { nombre: "Juan", edad: 30 };', projectContext: '<b>Proyecto Real:</b> Representando datos de un perfil de usuario.', initialCode: { html: '', css: '', js: '' } },
        { id: 'js-11', type: 'exercise', category: 'JS', title: 'Acceso a Objetos', description: 'Muestra el nombre del objeto en consola.', exampleCode: 'console.log(persona.nombre);', projectContext: '<b>Proyecto Real:</b> Extrayendo información de una API.', initialCode: { html: '', css: '', js: 'const coche = { marca: "Tesla", modelo: "S" };\n// Loguea la marca\n' } },
        { id: 'js-12', type: 'exercise', category: 'JS', title: 'DOM: GetElementById', description: 'Selecciona el elemento con id <code>"btn"</code>.', exampleCode: 'const btn = document.getElementById("btn");', projectContext: '<b>Proyecto Real:</b> Capturando elementos de la interfaz para interactuar.', initialCode: { html: '<button id="btn">Boton</button>', css: '', js: '' } },
        { id: 'js-13', type: 'exercise', category: 'JS', title: 'DOM: InnerHTML', description: 'Cambia el texto de un div.', exampleCode: 'div.innerHTML = "Hola";', projectContext: '<b>Proyecto Real:</b> Actualizando el estado de un mensaje dinámicamente.', initialCode: { html: '<div id="msg">Original</div>', css: '', js: 'const msg = document.getElementById("msg");\n// Cambia el texto\n' } },
        { id: 'js-14', type: 'exercise', category: 'JS', title: 'DOM: Style', description: 'Cambia el color de un div a rojo vía JS.', exampleCode: 'div.style.color = "red";', projectContext: '<b>Proyecto Real:</b> Resaltando campos con errores de validación.', initialCode: { html: '<div id="caja">Texto</div>', css: '', js: 'const caja = document.getElementById("caja");\n// Ponlo rojo\n' } },
        { id: 'js-15', type: 'exercise', category: 'JS', title: 'Eventos: Click', description: 'Muestra un alert al hacer clic.', exampleCode: 'btn.onclick = () => alert("ok");', projectContext: '<b>Proyecto Real:</b> Ejecutando acciones del usuario.', initialCode: { html: '<button id="btn">Click me</button>', css: '', js: 'const btn = document.getElementById("btn");\n' } },
        { id: 'js-16', type: 'exercise', category: 'JS', title: 'Template Literals', description: 'Usa backticks (`) para crear un string con variables.', exampleCode: '`Hola ${nombre}`', projectContext: '<b>Proyecto Real:</b> Construyendo HTML dinámico más limpio.', initialCode: { html: '', css: '', js: 'let user = "Admin";\n// Crea "Hola Admin" con backticks\n' } },
        { id: 'js-17', type: 'exercise', category: 'JS', title: 'Matemáticas: Random', description: 'Genera un número decimal aleatorio.', exampleCode: 'Math.random();', projectContext: '<b>Proyecto Real:</b> Seleccionando un ganador al azar en un sorteo.', initialCode: { html: '', css: '', js: '' } },
        { id: 'js-18', type: 'exercise', category: 'JS', title: 'Matemáticas: Round', description: 'Redondea el número <code>3.7</code>.', exampleCode: 'Math.round(3.7);', projectContext: '<b>Proyecto Real:</b> Ajustando precios finales para que no tengan decimales largos.', initialCode: { html: '', css: '', js: '' } },
        { id: 'js-19', type: 'exercise', category: 'JS', title: 'Array: Filter', description: 'Filtra números mayores a 10.', exampleCode: 'nums.filter(n => n > 10);', projectContext: '<b>Proyecto Real:</b> Buscando productos que entren en un rango de precio.', initialCode: { html: '', css: '', js: 'let nums = [5, 12, 8, 20];\n// Filtra aquí\n' } },
        { id: 'js-20', type: 'exercise', category: 'JS', title: 'Array: Map', description: 'Multiplica cada número por 2.', exampleCode: 'nums.map(n => n * 2);', projectContext: '<b>Proyecto Real:</b> Transformando datos para mostrarlos en la UI.', initialCode: { html: '', css: '', js: 'let nums = [1, 2, 3];\n// Mapea aquí\n' } },
        { id: 'js-21', type: 'exercise', category: 'JS', title: 'Eventos: Mouseover', description: 'Detecta cuando el mouse entra en un área.', exampleCode: 'div.onmouseover = () => { ... }', projectContext: '<b>Proyecto Real:</b> Mostrando tooltips flotantes.', initialCode: { html: '<div id="area" style="width:100px; height:100px; background:gray;"></div>', css: '', js: '' } },
        { id: 'js-22', type: 'exercise', category: 'JS', title: 'SetTimeout', description: 'Ejecuta algo después de 2 segundos (2000ms).', exampleCode: 'setTimeout(() => { ... }, 2000);', projectContext: '<b>Proyecto Real:</b> Ocultando un mensaje de éxito tras unos segundos.', initialCode: { html: '', css: '', js: 'console.log("Inicio");\n// Haz que loguee "Fin" tras 2s\n' } },
        { id: 'js-23', type: 'exercise', category: 'JS', title: 'SetInterval', description: 'Ejecuta algo repetidamente.', exampleCode: 'setInterval(() => { ... }, 1000);', projectContext: '<b>Proyecto Real:</b> Creando un reloj digital en tiempo real.', initialCode: { html: '', css: '', js: '' } },
        { id: 'js-24', type: 'exercise', category: 'JS', title: 'JSON Parse', description: 'Convierte un string JSON a objeto.', exampleCode: 'JSON.parse(\'{"a":1}\');', projectContext: '<b>Proyecto Real:</b> Procesando datos recibidos de un servidor.', initialCode: { html: '', css: '', js: 'let json = \'{"name":"Pepe"}\';\n// Conviértelo\n' } },
        { id: 'js-25', type: 'exercise', category: 'JS', title: 'JSON Stringify', description: 'Convierte objeto a string JSON.', exampleCode: 'JSON.stringify(obj);', projectContext: '<b>Proyecto Real:</b> Guardando configuraciones en LocalStorage.', initialCode: { html: '', css: '', js: 'let u = { id: 1 };\n// Conviértelo a string\n' } },
        { id: 'js-26', type: 'exercise', category: 'JS', title: 'LocalStorage: Set', description: 'Guarda "dark" en la clave "theme".', exampleCode: 'localStorage.setItem("theme", "dark");', projectContext: '<b>Proyecto Real:</b> Recordando la preferencia de modo oscuro del usuario.', initialCode: { html: '', css: '', js: '' } },
        { id: 'js-27', type: 'exercise', category: 'JS', title: 'LocalStorage: Get', description: 'Recupera el valor de la clave "theme".', exampleCode: 'localStorage.getItem("theme");', projectContext: '<b>Proyecto Real:</b> Aplicando el tema guardado al cargar la página.', initialCode: { html: '', css: '', js: '' } },
        { id: 'js-28', type: 'exercise', category: 'JS', title: 'Fetch API Básica', description: 'Haz una petición GET a una URL.', exampleCode: 'fetch(url).then(r => r.json());', projectContext: '<b>Proyecto Real:</b> Cargando datos dinámicos desde una fuente externa.', initialCode: { html: '', css: '', js: 'const URL = "https://jsonplaceholder.typicode.com/todos/1";\n// Haz el fetch\n' } },
        { id: 'js-29', type: 'exercise', category: 'JS', title: 'Async / Await', description: 'Usa async/await para manejar promesas.', exampleCode: 'async function getData() { const res = await fetch(url); }', projectContext: '<b>Proyecto Real:</b> Escribiendo código asíncrono más legible.', initialCode: { html: '', css: '', js: '' } },
        { id: 'js-30', type: 'exercise', category: 'JS', title: 'Try / Catch', description: 'Maneja errores en tu código.', exampleCode: 'try { ... } catch (e) { console.error(e); }', projectContext: '<b>Proyecto Real:</b> Evitando que la app se rompa si falla una petición.', initialCode: { html: '', css: '', js: '' } },
        { id: 'js-31', type: 'exercise', category: 'JS', title: 'Destructuring Arrays', description: 'Extrae valores de un array en variables.', exampleCode: 'const [a, b] = [1, 2];', projectContext: '<b>Proyecto Real:</b> Simplificando la asignación de variables desde coordenadas.', initialCode: { html: '', css: '', js: 'let pos = [100, 200];\n// Extrae x e y\n' } },
        { id: 'js-32', type: 'exercise', category: 'JS', title: 'Destructuring Objects', description: 'Extrae propiedades de un objeto.', exampleCode: 'const { nombre } = persona;', projectContext: '<b>Proyecto Real:</b> Accediendo rápidamente a propiedades de un objeto de respuesta.', initialCode: { html: '', css: '', js: 'const user = { id: 5, name: "Ali" };\n// Extrae name\n' } },
        { id: 'js-33', type: 'exercise', category: 'JS', title: 'Spread Operator (...)', description: 'Copia un array usando el operador spread.', exampleCode: 'let copia = [...original];', projectContext: '<b>Proyecto Real:</b> Clonando estados en frameworks modernos como React.', initialCode: { html: '', css: '', js: 'let a = [1, 2];\n// Crea b como copia de a mas el 3\n' } },
        { id: 'js-34', type: 'exercise', category: 'JS', title: 'Clases Básicas', description: 'Crea una clase <code>Animal</code>.', exampleCode: 'class Animal { constructor(n) { this.n = n; } }', projectContext: '<b>Proyecto Real:</b> Usando Programación Orientada a Objetos para modelos complejos.', initialCode: { html: '', css: '', js: '' } },
        { id: 'js-35', type: 'exercise', category: 'JS', title: 'DOM: ClassList Add', description: 'Agrega una clase CSS a un elemento.', exampleCode: 'el.classList.add("activo");', projectContext: '<b>Proyecto Real:</b> Activando animaciones o estilos al interactuar.', initialCode: { html: '<div id="box">Caja</div>', css: '.active { border: 2px solid blue; }', js: 'const box = document.getElementById("box");\n' } },
        { id: 'js-36', type: 'exercise', category: 'JS', title: 'DOM: ClassList Toggle', description: 'Alterna una clase CSS.', exampleCode: 'el.classList.toggle("dark");', projectContext: '<b>Proyecto Real:</b> Implementando el interruptor de modo oscuro.', initialCode: { html: '<button id="btn">Toggle</button>', css: '.on { opacity: 0.5; }', js: '' } },
        { id: 'js-37', type: 'exercise', category: 'JS', title: 'Array: Find', description: 'Busca un elemento específico.', exampleCode: 'arr.find(x => x.id === 1);', projectContext: '<b>Proyecto Real:</b> Localizando un usuario específico en una lista larga.', initialCode: { html: '', css: '', js: 'let users = [{id:1, n:"A"}, {id:2, n:"B"}];\n// Encuentra el id 2\n' } },
        { id: 'js-38', type: 'exercise', category: 'JS', title: 'Array: Includes', description: 'Verifica si un valor existe en el array.', exampleCode: 'arr.includes("rojo");', projectContext: '<b>Proyecto Real:</b> Comprobando si un usuario tiene permisos específicos.', initialCode: { html: '', css: '', js: 'let roles = ["admin", "editor"];\n// ¿Incluye "admin"?\n' } },
        { id: 'js-39', type: 'exercise', category: 'JS', title: 'Eventos: Submit', description: 'Previene el envío por defecto de un form.', exampleCode: 'form.onsubmit = (e) => e.preventDefault();', projectContext: '<b>Proyecto Real:</b> Manejando formularios con JS sin recargar la página.', initialCode: { html: '<form id="f"><input><button>Submit</button></form>', css: '', js: '' } },
        { id: 'js-40', type: 'exercise', category: 'JS', title: 'Custom Events', description: 'Dispara un evento personalizado.', exampleCode: 'const ev = new CustomEvent("miEvento"); el.dispatchEvent(ev);', projectContext: '<b>Proyecto Real:</b> Comunicando componentes independientes en la app.', initialCode: { html: '', css: '', js: '' } },
    ],
    projects: [
        { id: 'proj-1', type: 'project', category: 'PROYECTO', title: 'Portafolio Personal', description: 'Crea tu propia web de presentación.', projectContext: '<b>Objetivo:</b> Presentar tus trabajos al mundo.', initialCode: { html: '<h1>Sobre mí</h1>', css: '', js: '' } },
        { id: 'proj-2', type: 'project', category: 'PROYECTO', title: 'Calculadora JS', description: 'Crea una calculadora funcional.', projectContext: '<b>Objetivo:</b> Practicar lógica matemática y DOM.', initialCode: { html: '<div id="calc"></div>', css: '', js: '' } },
        { id: 'proj-3', type: 'project', category: 'PROYECTO', title: 'Reloj Digital', description: 'Un reloj que se actualiza cada segundo.', projectContext: '<b>Objetivo:</b> Dominar setInterval y manejo de Dates.', initialCode: { html: '<h1 id="clock">00:00:00</h1>', css: '', js: '' } },
        { id: 'proj-4', type: 'project', category: 'PROYECTO', title: 'To-Do List', description: 'App para gestionar tareas pendientes.', projectContext: '<b>Objetivo:</b> Manejo de arrays y persistencia.', initialCode: { html: '<ul id="list"></ul>', css: '', js: '' } },
        { id: 'proj-5', type: 'project', category: 'PROYECTO', title: 'Clima App', description: 'Muestra el clima de una ciudad (Fetch).', projectContext: '<b>Objetivo:</b> Peticiones HTTP y manejo de JSON.', initialCode: { html: '<div id="weather"></div>', css: '', js: '' } },
        { id: 'proj-6', type: 'project', category: 'PROYECTO', title: 'Juego de Memoria', description: 'Encuentra las parejas de cartas.', projectContext: '<b>Objetivo:</b> Lógica de juego y estados.', initialCode: { html: '<div id="game"></div>', css: '', js: '' } },
        { id: 'proj-7', type: 'project', category: 'PROYECTO', title: 'Landing Page Producto', description: 'Página de venta para un gadget.', projectContext: '<b>Objetivo:</b> Diseño atractivo y responsivo.', initialCode: { html: '<section id="hero"></section>', css: '', js: '' } },
        { id: 'proj-8', type: 'project', category: 'PROYECTO', title: 'Conversor de Moneda', description: 'De USD a tu moneda local.', projectContext: '<b>Objetivo:</b> Lógica de conversión y formularios.', initialCode: { html: '<input id="val">', css: '', js: '' } },
        { id: 'proj-9', type: 'project', category: 'PROYECTO', title: 'Generador de Passwords', description: 'Crea claves aleatorias seguras.', projectContext: '<b>Objetivo:</b> Manipulación de strings y aleatoriedad.', initialCode: { html: '<div id="pass"></div>', css: '', js: '' } },
        { id: 'proj-10', type: 'project', category: 'PROYECTO', title: 'Blog de Recetas', description: 'Muestra recetas con filtros.', projectContext: '<b>Objetivo:</b> Filtrado de arrays y layout complejo.', initialCode: { html: '<div id="recipes"></div>', css: '', js: '' } },
        { id: 'proj-11', type: 'project', category: 'PROYECTO', title: 'Pokedex', description: 'Usa una API de Pokemon.', projectContext: '<b>Objetivo:</b> Mostrar colecciones de datos externos.', initialCode: { html: '<div id="pokemon"></div>', css: '', js: '' } },
        { id: 'proj-12', type: 'project', category: 'PROYECTO', title: 'Cronómetro', description: 'Con botones de Start, Stop, Reset.', projectContext: '<b>Objetivo:</b> Control fino del tiempo en JS.', initialCode: { html: '<div id="timer">00.00</div>', css: '', js: '' } },
        { id: 'proj-13', type: 'project', category: 'PROYECTO', title: 'Galería Lightbox', description: 'Fotos que se amplían al clic.', projectContext: '<b>Objetivo:</b> Manipulación de clases y overlays.', initialCode: { html: '<div class="gallery"></div>', css: '', js: '' } },
        { id: 'proj-14', type: 'project', category: 'PROYECTO', title: 'Formulario de Validación', description: 'Valida email y password en vivo.', projectContext: '<b>Objetivo:</b> Expresiones regulares y feedback.', initialCode: { html: '<form id="v"></form>', css: '', js: '' } },
        { id: 'proj-15', type: 'project', category: 'PROYECTO', title: 'Snake Game', description: 'El clásico juego de la serpiente.', projectContext: '<b>Objetivo:</b> Uso de Canvas y bucle de juego.', initialCode: { html: '<canvas id="s"></canvas>', css: '', js: '' } },
        { id: 'proj-16', type: 'project', category: 'PROYECTO', title: 'Reproductor de Música', description: 'Interfaz para escuchar MP3.', projectContext: '<b>Objetivo:</b> Manejo de la API de Audio HTML5.', initialCode: { html: '<audio id="player"></audio>', css: '', js: '' } },
        { id: 'proj-17', type: 'project', category: 'PROYECTO', title: 'E-commerce Checkout', description: 'Simula el pago de un carrito.', projectContext: '<b>Objetivo:</b> Gestión de total y estado complejo.', initialCode: { html: '<div id="cart"></div>', css: '', js: '' } },
        { id: 'proj-18', type: 'project', category: 'PROYECTO', title: 'Dashboard de Usuario', description: 'Panel con gráficas simples (CSS).', projectContext: '<b>Objetivo:</b> Diseño de interfaces de datos (UI).', initialCode: { html: '<div id="panel"></div>', css: '', js: '' } },
        { id: 'proj-19', type: 'project', category: 'PROYECTO', title: 'Cuestionario Quiz', description: 'Preguntas con puntuación final.', projectContext: '<b>Objetivo:</b> Lógica de aciertos/errores.', initialCode: { html: '<div id="quiz"></div>', css: '', js: '' } },
        { id: 'proj-20', type: 'project', category: 'PROYECTO', title: 'Acortador de URLs', description: 'Interfaz para links cortos.', projectContext: '<b>Objetivo:</b> Diseño de herramientas útiles.', initialCode: { html: '<input id="url">', css: '', js: '' } },
        { id: 'proj-21', type: 'project', category: 'PROYECTO', title: 'Web de Noticias', description: 'Maquetación tipo periódico.', projectContext: '<b>Objetivo:</b> Uso avanzado de CSS Grid.', initialCode: { html: '<grid-container></grid-container>', css: '', js: '' } },
        { id: 'proj-22', type: 'project', category: 'PROYECTO', title: 'Chat Interface', description: 'Solo frontend de una app de chat.', projectContext: '<b>Objetivo:</b> Scroll dinámico y burbujas de texto.', initialCode: { html: '<div id="chat"></div>', css: '', js: '' } },
        { id: 'proj-23', type: 'project', category: 'PROYECTO', title: 'Movie Finder', description: 'Buscador con API de películas.', projectContext: '<b>Objetivo:</b> Manejo de imágenes de alta calidad (API).', initialCode: { html: '<div id="movies"></div>', css: '', js: '' } },
        { id: 'proj-24', type: 'project', category: 'PROYECTO', title: 'Drawing App', description: 'Dibuja con el mouse en la web.', projectContext: '<b>Objetivo:</b> Coordenadas de mouse y Canvas.', initialCode: { html: '<canvas id="draw"></canvas>', css: '', js: '' } },
        { id: 'proj-25', type: 'project', category: 'PROYECTO', title: 'Flashcards para Estudiar', description: 'Tarjetas que giran con términos.', projectContext: '<b>Objetivo:</b> Animaciones 3D en CSS.', initialCode: { html: '<div class="card"></div>', css: '', js: '' } },
        { id: 'proj-26', type: 'project', category: 'PROYECTO', title: 'Expensas Tracker', description: 'Control de gastos mensuales.', projectContext: '<b>Objetivo:</b> Operaciones matemáticas y LocalStorage.', initialCode: { html: '<div id="expenses"></div>', css: '', js: '' } },
        { id: 'proj-27', type: 'project', category: 'PROYECTO', title: 'Calculadora de IMC', description: 'Índice de Masa Corporal.', projectContext: '<b>Objetivo:</b> Fórmulas y feedback de salud.', initialCode: { html: '<div id="imc"></div>', css: '', js: '' } },
        { id: 'proj-28', type: 'project', category: 'PROYECTO', title: 'Markdown Previewer', description: 'Escribe MD y velo en HTML.', projectContext: '<b>Objetivo:</b> Manipulación de texto en tiempo real.', initialCode: { html: '<textarea id="md"></textarea><div id="prev"></div>', css: '', js: '' } },
        { id: 'proj-29', type: 'project', category: 'PROYECTO', title: 'Anotador de Notas', description: 'Estilo Post-it con colores.', projectContext: '<b>Objetivo:</b> Creación dinámica de elementos.', initialCode: { html: '<div id="notes"></div>', css: '', js: '' } },
        { id: 'proj-30', type: 'project', category: 'PROYECTO', title: 'Lector de QR código', description: 'Generar códigos desde texto.', projectContext: '<b>Objetivo:</b> Integración de librerías (plan teórico).', initialCode: { html: '<div id="qr"></div>', css: '', js: '' } },
        { id: 'proj-31', type: 'project', category: 'PROYECTO', title: 'Agenda de Contactos', description: 'CRUD simple en LocalStorage.', projectContext: '<b>Objetivo:</b> Create, Read, Update, Delete.', initialCode: { html: '<div id="contacts"></div>', css: '', js: '' } },
        { id: 'proj-32', type: 'project', category: 'PROYECTO', title: 'Pomodoro Timer', description: 'Método de estudio 25/5.', projectContext: '<b>Objetivo:</b> Lógica de estados y timers.', initialCode: { html: '<div id="pomo"></div>', css: '', js: '' } },
        { id: 'proj-33', type: 'project', category: 'PROYECTO', title: 'Simulador de Dados', description: 'Dados en 3D/animados.', projectContext: '<b>Objetivo:</b> Aleatoriedad y diseño visual.', initialCode: { html: '<div id="dice"></div>', css: '', js: '' } },
        { id: 'proj-34', type: 'project', category: 'PROYECTO', title: 'Buscador de Repos GitHub', description: 'API de GitHub para buscar users.', projectContext: '<b>Objetivo:</b> Manejo avanzado de headers de API.', initialCode: { html: '<div id="repos"></div>', css: '', js: '' } },
        { id: 'proj-35', type: 'project', category: 'PROYECTO', title: 'Parrilla de Precios (Pricing)', description: 'Tablas de suscripción modernas.', projectContext: '<b>Objetivo:</b> UI de ventas y Hover effects.', initialCode: { html: '<section id="pricing"></section>', css: '', js: '' } },
        { id: 'proj-36', type: 'project', category: 'PROYECTO', title: 'Barra de Lectura (Scroll)', description: 'Barra que indica cuánto has leído.', projectContext: '<b>Objetivo:</b> Eventos de scroll y porcentajes.', initialCode: { html: '<div id="scroll-bar"></div>', css: '', js: '' } },
        { id: 'proj-37', type: 'project', category: 'PROYECTO', title: 'Generador de Paletas', description: 'Genera colores armónicos aleatorios.', projectContext: '<b>Objetivo:</b> Formatos hexadecimales y RGB.', initialCode: { html: '<div id="palette"></div>', css: '', js: '' } },
        { id: 'proj-38', type: 'project', category: 'PROYECTO', title: 'Piano con Teclado', description: 'Toca notas con las teclas del PC.', projectContext: '<b>Objetivo:</b> Eventos de teclado y audio.', initialCode: { html: '<div class="piano"></div>', css: '', js: '' } },
        { id: 'proj-39', type: 'project', category: 'PROYECTO', title: 'Typing Test App', description: 'Mide palabras por minuto.', projectContext: '<b>Objetivo:</b> Conteo de caracteres y precisión.', initialCode: { html: '<div id="typing"></div>', css: '', js: '' } },
        { id: 'proj-40', type: 'project', category: 'PROYECTO', title: 'Web App de Lista de Deseos', description: 'Guarda lo que quieres comprar.', projectContext: '<b>Objetivo:</b> Integrar todo: CRUD, CSS Flex/Grid y JS.', initialCode: { html: '<div id="wishlist"></div>', css: '', js: '' } },
    ],
    cheatsheet: [
        {
            category: 'HTML Essentials',
            items: [
                { name: 'Root', code: '<html>' },
                { name: 'Metadata', code: '<head>' },
                { name: 'Cuerpo', code: '<body>' },
                { name: 'Script', code: '<script src="">' },
                { name: 'Hoja Estilos', code: '<link rel="stylesheet">' },
                { name: 'Título Doc', code: '<title>' }
            ]
        },
        {
            category: 'HTML Semántico',
            items: [
                { name: 'Encabezado', code: '<header>' },
                { name: 'Navegación', code: '<nav>' },
                { name: 'Principal', code: '<main>' },
                { name: 'Artículo', code: '<article>' },
                { name: 'Sección', code: '<section>' },
                { name: 'Lateral', code: '<aside>' },
                { name: 'Pie Pagina', code: '<footer>' }
            ]
        },
        {
            category: 'HTML Text & Lists',
            items: [
                { name: 'Párrafo', code: '<p>' },
                { name: 'Span (Inline)', code: '<span>' },
                { name: 'Div (Block)', code: '<div>' },
                { name: 'Negrita', code: '<strong>' },
                { name: 'Cursiva', code: '<em>' },
                { name: 'Lista Desord', code: '<ul><li>' },
                { name: 'Lista Ord', code: '<ol><li>' }
            ]
        },
        {
            category: 'HTML Forms',
            items: [
                { name: 'Formulario', code: '<form>' },
                { name: 'Label', code: '<label for="">' },
                { name: 'Input Texto', code: '<input type="text">' },
                { name: 'Password', code: '<input type="password">' },
                { name: 'Checkbox', code: '<input type="checkbox">' },
                { name: 'Submit', code: '<button type="submit">' },
                { name: 'Desplegable', code: '<select><option>' }
            ]
        },
        {
            category: 'HTML Multimedia',
            items: [
                { name: 'Imagen', code: '<img src="" alt="">' },
                { name: 'Enlace', code: '<a href="">' },
                { name: 'Iframe', code: '<iframe src="">' },
                { name: 'Video', code: '<video src="" controls>' },
                { name: 'Audio', code: '<audio src="" controls>' }
            ]
        },
        {
            category: 'CSS Box Model',
            items: [
                { name: 'Margen', code: 'margin: 10px;' },
                { name: 'Relleno', code: 'padding: 10px;' },
                { name: 'Borde', code: 'border: 1px solid;' },
                { name: 'Radio Borde', code: 'border-radius: 5px;' },
                { name: 'Sombra', code: 'box-shadow: 0 4px 6px;' }
            ]
        },
        {
            category: 'CSS Flex & Grid',
            items: [
                { name: 'Flex Cont.', code: 'display: flex;' },
                { name: 'Centrar', code: 'justify-content: center;' },
                { name: 'Grid Cont.', code: 'display: grid;' },
                { name: 'Columnas', code: 'grid-template-columns: 1fr;' },
                { name: 'Gap', code: 'gap: 1rem;' }
            ]
        },
        {
            category: 'JS Variables/Logic',
            items: [
                { name: 'Cte', code: 'const PI = 3.14;' },
                { name: 'Var', code: 'let x = 0;' },
                { name: 'Log', code: 'console.log();' },
                { name: 'If', code: 'if (cond) { ... }' },
                { name: 'Flecha', code: '() => { ... }' }
            ]
        },
        {
            category: 'JS DOM & Events',
            items: [
                { name: 'Get ID', code: 'getElementById("id")' },
                { name: 'Query', code: 'querySelector(".clase")' },
                { name: 'Add Event', code: 'addEventListener("click")' },
                { name: 'Text', code: '.innerText = "hola"' },
                { name: 'Class', code: '.classList.add("act")' }
            ]
        },
        {
            category: 'JS Data/Async',
            items: [
                { name: 'Map', code: 'arr.map(x => x*2)' },
                { name: 'Fetch', code: 'fetch(url).then()' },
                { name: 'Await', code: 'await func();' },
                { name: 'JSON', code: 'JSON.parse(str)' }
            ]
        }
    ]
};
