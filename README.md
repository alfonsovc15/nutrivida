# SOP - Landing Nutricionista NutriVida

Este proyecto contiene la estructura visual y funcional para una landing de captacion de prospectos de un programa de nutricion de 3 meses, conectada con GoHighLevel.

## 1. Objetivo

Captar leads interesados en un programa de transformacion nutricional, registrar su origen de campana mediante parametros URL, medir su compromiso con una encuesta y activar seguimiento automatizado segun su intencion de compra.

## 2. Estructura del proyecto

```text
Nutricionista/
├── index.html      # Pagina Registro / landing principal
├── gracias.html    # Pagina Gracias / post-registro
├── css/
│   └── style.css   # Estilos compartidos
└── js/
    └── script.js   # Menu mobile y comportamiento del header
```

## 3. GoHighLevel

### 3.1 Funnel

En GoHighLevel, el funnel se llama `Nutricionista` y contiene estas paginas:

| Pagina | URL publica | Archivo local de referencia |
| --- | --- | --- |
| Registro | `https://eligecrecer.com/nutrivida` | `index.html` |
| Gracias | `https://eligecrecer.com/nutrivida-gracias` | `gracias.html` |

En `Settings` del funnel, dentro de `Head tracking code`, se coloca el CSS y el JavaScript necesario para mantener la funcionalidad y el diseno de la pagina cuando se publique dentro de GHL.

### 3.2 Formulario

En `Forms` debe existir el formulario:

```text
Nutricionista_Registro
```

Campos visibles:

| Campo | Uso |
| --- | --- |
| Nombre | Identificar y personalizar el seguimiento |
| Email | Comunicacion por correo y automatizaciones |
| Telefono | Contacto directo por llamada, SMS o WhatsApp |

Campos ocultos:

| Campo oculto | Proposito |
| --- | --- |
| `utm_source` | Identifica la fuente del trafico, por ejemplo Facebook, Instagram, Google o email |
| `utm_medium` | Identifica el medio, por ejemplo paid_social, cpc, organic o referral |
| `utm_campaign` | Identifica la campana especifica |
| `utm_content` | Diferencia anuncios, creativos, copies o variantes dentro de una misma campana |
| `fbclid` | Identificador del click generado por Facebook/Meta Ads |

Los campos ocultos se obtienen desde los parametros agregados a la URL por las plataformas de campanas. Ejemplo:

```text
https://eligecrecer.com/nutrivida?utm_source=facebook&utm_medium=paid_social&utm_campaign=reto_3_meses&utm_content=video_01&fbclid=XYZ123
```

El parametro `fbclid` es importante para trafico de Facebook Ads porque identifica el click asociado al anuncio. Recopilarlo ayuda a mejorar la trazabilidad, atribucion y construccion de audiencias mas exactas para remarketing, optimizacion y analisis posterior.

## 4. Encuesta de compromiso

En `Surveys` debe existir la encuesta:

```text
Nutricionista Encuesta Compromiso
```

La encuesta busca identificar interes real de compra para un programa de 3 meses. Debe medir:

| Dimension | Que detecta |
| --- | --- |
| Dolor | Problema principal y nivel de frustracion |
| Urgencia | Que tan importante es resolverlo ahora |
| Compromiso | Disposicion real a sostener el proceso |
| Historial de intentos | Intentos previos y patrones de abandono |
| Capacidad de actuar | Posibilidad de iniciar y seguir instrucciones |
| Horizonte temporal | Momento probable de decision |

Estas respuestas sirven para lead scoring y analisis con IA.

### 4.1 Preguntas

1. Cual es tu objetivo principal para los proximos 3 meses?

Opciones:

- Bajar peso
- Reducir grasa corporal
- Mejorar energia
- Mejorar habitos
- Aumentar masa muscular
- Otro

Uso: segmenta intencion y objetivo principal.

2. Que tan importante es resolver esto hoy?

Escala: `1-10`

Lead score:

- `1-5`: bajo
- `6-8`: medio
- `9-10`: alto

3. Que te ha impedido lograrlo hasta ahora?

Respuesta abierta.

Ejemplos:

- He intentado varias dietas pero abandono.
- No tengo tiempo.
- Tengo ansiedad.

Uso IA: detectar frustracion, intentos fallidos, barreras y urgencia emocional.

4. Cuantas veces has intentado resolver esto antes?

Opciones:

- Primera vez
- 1-2 veces
- 3-5 veces
- Mas de 5 veces

Uso: multiples intentos fallidos suelen indicar dolor real.

5. Si encontraras un programa adecuado, cuando te gustaria iniciar?

Opciones:

- Esta semana
- Este mes
- En 1-3 meses
- Solo estoy investigando

Lead score sugerido:

- Esta semana: `+30`
- Este mes: `+20`
- En 1-3 meses: `+10`
- Solo estoy investigando: `+0`

6. Un programa de transformacion requiere tiempo y seguimiento. Que tan dispuesto estas a comprometerte durante 3 meses?

Escala: `1-10`

Uso: mide compromiso real sin forzar una respuesta binaria.

7. Que resultado haria que estos 3 meses valieran completamente la pena?

Respuesta abierta.

Ejemplos:

- Quiero bajar 15 kg.
- Quiero dejar medicamentos.
- Quiero verme bien para mi boda.

Uso IA: detectar motivacion emocional y resultado deseado.

8. Que pasara si sigues igual dentro de 6 meses?

Respuesta abierta.

Ejemplos:

- Seguire cansado.
- Mi salud empeorara.
- Me sentire peor.

Uso IA: detectar costo de inaccion, dolor futuro y urgencia.

## 5. Lead scoring y clasificacion

La intencion de compra se clasifica asi:

| Score | Clasificacion | Prioridad |
| --- | --- | --- |
| `0-39` | `BAJA_INTENCION` | BAJA |
| `40-69` | `MEDIA_INTENCION` | MEDIA |
| `70-100` | `ALTA_INTENCION` | ALTA |

Campos recomendados en GHL:

- `lead_score`
- `clasificacion_intencion`
- `prioridad_atencion`
- `objetivo_3_meses`
- `barrera_principal`
- `resultado_esperado`
- `riesgo_inaccion`
- `fecha_inicio_deseada`

## 6. Workflow en GoHighLevel

Trigger recomendado:

```text
Survey Submitted -> Nutricionista Encuesta Compromiso
```

Acciones del workflow:

1. Calcular o actualizar score segun respuestas.
2. Etiquetar contacto con la clasificacion:
   - `BAJA_INTENCION`
   - `MEDIA_INTENCION`
   - `ALTA_INTENCION`
3. Actualizar oportunidad en el pipeline.
4. Mover oportunidad automaticamente segun nivel de compromiso.
5. Enviar correo personalizado usando variables de GHL.
6. Crear seguimiento por flujo segun prioridad.

### 6.1 Pipeline sugerido

| Etapa | Uso |
| --- | --- |
| Nuevo registro | Lead envio formulario inicial |
| Encuesta completada | Lead completo encuesta de compromiso |
| Alta intencion | Score 70-100 |
| Media intencion | Score 40-69 |
| Baja intencion | Score 0-39 |
| Contactado | Ya hubo intento de contacto |
| Agendado | Consulta o llamada agendada |
| Cerrado ganado | Cliente inscrito |
| Cerrado perdido | No compro o no califico |

### 6.2 Correos por nivel de compromiso

Usar variables de GHL para personalizar:

```text
Hola {{contact.first_name}},
```

Para `ALTA_INTENCION`: correo directo, orientado a agendar o iniciar esta semana.

Para `MEDIA_INTENCION`: correo educativo, resolver objeciones y reforzar beneficios del seguimiento.

Para `BAJA_INTENCION`: correo de nutricion y confianza, sin presion, con invitacion a responder cuando este listo.

## 7. Imagenes gratuitas usadas

Las imagenes se cargan con URLs directas de Unsplash, un banco de imagenes gratuito. Estan referenciadas directamente en `index.html` y `css/style.css`.

| Uso | URL directa |
| --- | --- |
| Hero principal | `https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1800&q=80` |
| CTA formulario | `https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=1800&q=80` |
| Gracias | `https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1800&q=80` |
| Beneficio plan | `https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=800&q=80` |
| Beneficio seguimiento | `https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=80` |
| Beneficio ejercicio | `https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80` |
| Beneficio alimentos | `https://images.unsplash.com/photo-1505576399279-565b52d4ac71?auto=format&fit=crop&w=800&q=80` |
| Beneficio consulta | `https://images.pexels.com/photos/15319046/pexels-photo-15319046.jpeg?auto=compress&cs=tinysrgb&w=800` |
| Beneficio energia | `https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=80` |
| Banner programa | `https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1400&q=80` |

Antes de usar imagenes en anuncios o publicaciones, validar que el uso sea compatible con la politica vigente del banco de imagenes.

## 8. Instalacion en GoHighLevel

1. Crear o abrir el funnel `Nutricionista`.
2. Crear pagina `Registro` con URL `/nutrivida`.
3. Crear pagina `Gracias` con URL `/nutrivida-gracias`.
4. Copiar la estructura HTML necesaria desde `index.html` y `gracias.html`.
5. Pegar estilos de `css/style.css` en `Settings > Head tracking code` dentro de una etiqueta `<style>`.
6. Pegar JavaScript de `js/script.js` antes de cerrar `</body>` o en el area de tracking/script correspondiente dentro de una etiqueta `<script>`.
7. Insertar el formulario `Nutricionista_Registro` en la pagina Registro.
8. Configurar redireccion del formulario hacia `https://eligecrecer.com/nutrivida-gracias`.
9. Insertar la encuesta `Nutricionista Encuesta Compromiso` en la pagina Gracias.
10. Probar URLs con parametros UTM y verificar que los campos ocultos se guarden.

## 9. Prueba local

Este sitio puede abrirse directamente en navegador como archivos HTML. Para probar con servidor local:

```bash
python3 -m http.server 8080
```

Abrir:

```text
http://localhost:8080
http://localhost:8080/gracias.html
```

## 10. Checklist de QA

- La pagina Registro carga en mobile y desktop.
- La pagina Gracias carga en mobile y desktop.
- Las imagenes externas se muestran correctamente.
- El formulario visible solicita Nombre, Email y Telefono.
- Los campos ocultos existen en GHL y capturan parametros URL.
- El parametro `fbclid` se almacena cuando viene en la URL.
- El formulario redirige a `/nutrivida-gracias`.
- La encuesta se muestra despues del registro.
- El workflow etiqueta al contacto segun score.
- La oportunidad se crea o actualiza en el pipeline.
- El correo se personaliza con variables de GHL.
- Los leads de `ALTA_INTENCION` quedan con prioridad ALTA.
