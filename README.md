# TOMAS IA - Nutrición Inteligente 🍽️

Tracker de macronutrientes con IA para iPhone, optimizado para un físico atlético tipo Tchouaméni.

## 🚀 Características

✅ **Análisis de imágenes con IA** - Sube fotos de tus comidas desde cámara o galería
✅ **Chat rápido** - Describe comidas sin foto para análisis instantáneo
✅ **Tracking automático** - Macros calculadas y sumadas automáticamente
✅ **TO DO LIST editable** - Gestiona tus tareas diarias
✅ **Resumen semanal** - Analiza tu progreso
✅ **Optimizado para iPhone 15** - Diseño iOS nativo

## 📱 Cómo Desplegar en Netlify

### Paso 1: Obtener API Key de Anthropic

1. Ve a https://console.anthropic.com/
2. Regístrate o inicia sesión
3. Ve a "API Keys" en el menú
4. Crea una nueva API Key
5. **COPIA LA KEY** (solo se muestra una vez)

### Paso 2: Subir a GitHub

1. Crea un nuevo repositorio en GitHub
2. Sube todos estos archivos:
   ```
   tomas-ia-netlify/
   ├── index.html
   ├── package.json
   ├── netlify.toml
   └── netlify/
       └── functions/
           ├── analyze.js
           └── analyze-image.js
   ```

### Paso 3: Conectar con Netlify

1. Ve a https://app.netlify.com/
2. Click en "Add new site" → "Import an existing project"
3. Conecta tu repositorio de GitHub
4. Configuración de build:
   - Build command: `npm install`
   - Publish directory: `.`
   - Functions directory: `netlify/functions`

### Paso 4: Agregar Variable de Entorno

1. En Netlify, ve a "Site settings" → "Environment variables"
2. Click "Add a variable"
3. Name: `ANTHROPIC_API_KEY`
4. Value: [Pega tu API key de Anthropic]
5. Click "Create variable"

### Paso 5: Deploy

1. Click "Deploy site"
2. Espera 1-2 minutos
3. ¡Tu app estará lista!

## 📲 Instalar en iPhone

1. Abre la URL de tu sitio en Safari
2. Toca el botón de compartir
3. Selecciona "Añadir a pantalla de inicio"
4. ¡Listo! Ahora tienes TOMAS IA como app nativa

## 🎯 Objetivos Nutricionales

- **Calorías**: 2,300 - 2,500 kcal
- **Proteína**: 120 - 130g
- **Carbohidratos**: 280 - 320g
- **Grasas**: 65 - 75g

**Objetivo físico**: Atlético tipo Tchouaméni - músculo magro, dieta antiinflamatoria

## 🎨 Paleta de Colores

- Fondo: Beige (#F5F1E8)
- Principal: Azul marino (#2C3E50)
- Secundario: Verde oliva (#6B7C54)
- Tarjetas: Blanco

## 💡 Uso

### Análisis por Texto
1. Escribe en el chat: "Café con leche y tostadas"
2. Presiona 📝
3. Macros calculadas automáticamente

### Análisis por Imagen
1. Toca "Cámara" o "Galería"
2. Toma foto o selecciona imagen
3. (Opcional) Añade descripción
4. Presiona "Analizar"
5. Obtén macros + calificación + sugerencias

### TO DO List
1. Agrega tareas nuevas
2. Marca como completadas
3. Edita o elimina cuando quieras

## 🔒 Seguridad

Tu API key está **100% segura** en las variables de entorno de Netlify. Nunca se expone en el código del navegador.

## 💰 Costos

- **Netlify**: GRATIS (plan gratuito incluye Functions)
- **Anthropic API**: 
  - $3 por 1M tokens de entrada
  - ~$0.001 por análisis de comida
  - Presupuesto recomendado: $5-10/mes para uso personal

## 🆘 Soporte

Si tienes problemas:

1. Verifica que la API key esté correctamente configurada
2. Revisa los logs en Netlify Dashboard → Functions
3. Asegúrate de que tu cuenta de Anthropic tenga créditos

## 📝 Notas

- Los datos se guardan en `window.storage` (persistente en el navegador)
- Se reinicia automáticamente cada día a las 00:00
- Funciona offline después de la primera carga
- Optimizado para Safari iOS

---

**Creado para iPhone 15 con amor y macros 💪🏽**
