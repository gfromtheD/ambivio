# Landing pública de Ambivio

La ruta `/` presenta la landing pública. El proxy existente mantiene la redirección de usuarios autenticados a `/properties`; el login, registro y servicios internos conservan sus rutas y contratos.

## Componentes

- `components/ui/liquid-glass-navbar.tsx`: Nimbus Waterline, recurso de 21st.dev proporcionado por el propietario (autor indicado en la fuente: guglielmogiannattasio.it). Conserva el shader y navegación líquida; adapta tono, fuente y accesibilidad al producto.
- `components/ui/squishy-card-component.tsx`: tarjeta animada facilitada por el propietario, con Framer Motion; parametrizada por paquete y adaptada a la paleta monocromática.
- `components/ui/connoisseur-stack-interactor.tsx`: selector fotográfico facilitado por el propietario, con GSAP; adapta contenido, máscaras, teclado y movimiento reducido. El revelado se detiene con la imagen visible para permitir su lectura.
- `components/landing/landing-interactions.tsx`: composición cliente. La galería se carga por separado; el contenido principal se genera en servidor.

## Contenido y conexiones

Se reutilizan `CREDIT_PACKAGES` de `lib/stripe.ts` como única fuente de precios (pago único, no suscripción mensual). Los CTA enlazan con `/register`; los enlaces de acceso con `/login`. No se inicia checkout desde la landing ni se altera facturación.

La generación comercial con proveedor real sigue en validación. No se anuncian resultados de IA a partir de fotografías de archivo.

## Fotografías

Archivos alojados en `public/images`, descargados de Unsplash para esta landing. No son resultados generados ni una comparación antes/después:

- `salon.jpg`: identificador CDN `photo-1600210492486-724fe5c67fb0`.
- `dormitorio.jpg`: identificador CDN `photo-1611892440504-42a792e24d32`.
- `comedor.jpg`: identificador CDN `photo-1617806118233-18e1de247200`.

Las URL CDN de origen son `https://images.unsplash.com/{identificador}?auto=format&fit=crop&w=1800&q=85`. Sustituir esta colección por ejemplos reales validados cuando estén disponibles.

## Identidad

Se aplica `docs/AMBIVIO_SISTEMA_MAESTRO_IDENTIDAD.md`: Satoshi y Chillax locales, sistema monocromático y wordmark reutilizado. Las interacciones respetan movimiento reducido. No se incorporan familias de iconos nuevas.


## Ajuste editorial posterior

Hero reducido a titular y fotografía a gran escala. CTA único en cabecera: «Descubrir Ambivio» hacia el login existente (que ofrece acceso al registro). Se eliminan etiquetas introductorias, explicaciones pequeñas y el bloque Organiza/Explora/Revisa. FAQ en columna centrada. Cada paquete tiene una composición geométrica y respuesta propia, con texto y dibujo separados. Las tres máscaras fotográficas terminan revelando el encuadre completo, sin huecos; movimiento reducido presenta directamente la imagen completa.


## Convergencia geométrica de la galería

Las tres máscaras comparten la entrada de 0,8 s con expo.out y stagger de 0,4 s, seguida de 0,65 s con sine.inOut y stagger central de 0,2 s. En dormitorio y comedor se interpolan también posición, tamaño y radios de las piezas hasta una retícula que cubre el encuadre completo, con solape de 1 unidad para evitar costuras. La máscara permanece aplicada: se elimina el temporizador de 1900 ms y no se sustituye por una imagen sin máscara. Hover, foco y clic activan la selección; una selección nueva revierte la animación anterior. Movimiento reducido aplica directamente la geometría final.

## Sustitución de precios por Pricing Section 3

Se elimina `squishy-card-component.tsx` y se sustituye toda la sección por `pricing-section-3.tsx`, adaptado del recurso proporcionado. Reutiliza Card del producto y Framer Motion existente; añade NumberFlow, TimelineContent y VerticalCutReveal. No instala una segunda familia de iconos ni duplica Motion. Mantiene el panel oscuro destacado y la composición de tres columnas del recurso. Los paquetes se reciben de CREDIT_PACKAGES desde servidor. No se muestra un selector mensual/anual ni descuentos ficticios: los paquetes actuales son pagos únicos. Los botones enlazan al registro.

## Cristal líquido y cálculo por periodo

Los CTA Empezar reutilizan LiquidNavbar con un único enlace y etiqueta accesible por paquete: mismo shader, ondas y fallback que la navegación. Se añade selector Mensual/Anual con indicador animado y NumberFlow. Es un presupuesto ilustrativo calculado con 1 paquete al mes o 12 al año: precios 19/49/89 frente a 228/588/1068 EUR; créditos 10/50/100 frente a 120/600/1200. Una nota visible distingue la estimación de la compra real de packs individuales. No hay descuentos inventados ni cambios en checkout, Stripe o contratos de cobro.

## Beneficios desplegables

La galería se convierte en «Del espacio a la propuesta», con Organiza, Explora y Revisa. Cada título conserva la imagen y máscara que ocupaba su posición. La opción activa despliega dos frases mediante una transición de altura de 280 ms, desplazamiento de 8 px y entrada de opacidad; la opción anterior se cierra. La selección funciona con hover, foco y clic, y mantiene un solo texto abierto. Los controles exponen aria-expanded/aria-controls y los paneles inactivos quedan fuera del árbol accesible. Movimiento reducido elimina los desplazamientos. La navegación pasa de Inspiración a Cómo funciona conservando su ancla.

## Ritmo y continuidad de la landing

Se unifican anchos y márgenes con landing-container y tokens de sección (64–112 px) e interior (32–56 px), eliminando paddings acumulados de galería, precios y FAQ. Precios entra con stagger de 60 ms en lugar de 400 ms. Las animaciones de imágenes y el revelado progresivo de beneficios se conservan. Los CTA generales comparten altura y contorno de píldora; los CTA de precios mantienen cristal líquido con altura equivalente. El cierre y footer comparten superficie oscura, retícula y un único divisor. El footer ocupa todo el ancho y adapta sus columnas a móvil. Navegación en el mismo orden que las secciones.

## Portada de vídeo
El componente components/ui/stone-house-scroll-hero.tsx sustituye la fotografía de portada. La posición de scroll controla el vídeo local de public/videos a 24 fotogramas por segundo. El montaje incorpora fotogramas extra en las escaleras y en el ventanal. Se mantienen los enlaces #producto e #inspiracion. La escena no incluye sonido, botones propios ni una sección de residencia. Con movimiento reducido se muestra el fotograma final. El vídeo es ilustrativo.

## Presentación editorial

Después del hero, EditorialColumnShowcase presenta enfoque, tecnología, historia y diseño en #inspiracion. La galería anterior cede sus máscaras de rectángulos a RectangleReveal, que muestra una imagen por pregunta en LandingFaq. En móvil aparece dentro de la respuesta abierta.
