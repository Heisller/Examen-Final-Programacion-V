# Formulario de Contacto - Full Stack

Una aplicación full-stack de formulario de contacto construida con React + Material-UI (Frontend) y Python Flask (Backend).

## 📋 Requisitos

- **Python 3.7+**
- **Node.js 14+** y **npm**

## 🚀 Instalación y Ejecución

### Backend (Python Flask)

1. **Navega a la carpeta del backend:**
   ```bash
   cd backend
   ```

2. **Crea un entorno virtual (recomendado):**
   ```bash
   # En Windows
   python -m venv venv
   venv\Scripts\activate

   # En Mac/Linux
   python3 -m venv venv
   source venv/bin/activate
   ```

3. **Instala las dependencias:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Ejecuta el servidor Flask:**
   ```bash
   python app.py
   ```

   El servidor estará disponible en: `http://localhost:5000`

### Frontend (React)

En otra terminal:

1. **Navega a la carpeta del frontend:**
   ```bash
   cd frontend
   ```

2. **Instala las dependencias:**
   ```bash
   npm install
   ```

3. **Inicia el servidor de desarrollo:**
   ```bash
   npm run dev
   ```

   La aplicación estará disponible en: `http://localhost:3000`

## 📝 Características del Formulario

### Frontend (React + Material-UI)
✅ Campo de nombre
✅ Campo de apellido
✅ Campo de correo electrónico
✅ Select/Dropdown para razón de contacto (Información, Queja, Sugerencia, Otro)
✅ Textarea para mensaje (máximo 500 caracteres)
✅ Validación de formulario
✅ Contador de caracteres
✅ Alertas de éxito/error
✅ Componentes MUI utilizados: TextField, Select, MenuItem, Button, Box, Container, FormControl, Typography, Alert, Grid, Stack, Paper

### Backend (Python Flask)
✅ API REST con CORS habilitado
✅ Almacenamiento en memoria
✅ Generación automática de IDs (UUID)
✅ Impresión de datos en pantalla

## 🔌 Endpoints de la API

### POST `/api/contacts`
Crea un nuevo contacto.

**Body (JSON):**
```json
{
  "nombre": "Juan",
  "apellido": "Pérez",
  "correo": "juan@example.com",
  "razon": "Información",
  "mensaje": "Quisiera información sobre los servicios."
}
```

**Response (201):**
```json
{
  "id": "uuid-string",
  "nombre": "Juan",
  "apellido": "Pérez",
  "correo": "juan@example.com",
  "razon": "Información",
  "mensaje": "Quisiera información sobre los servicios.",
  "fecha": "2024-06-15T10:30:00.000000"
}
```

### GET `/api/contacts`
Obtiene todos los contactos guardados.

**Uso:** Solo en Postman

**Response (200):**
```json
[
  {
    "id": "uuid-1",
    "nombre": "Juan",
    "apellido": "Pérez",
    "correo": "juan@example.com",
    "razon": "Información",
    "mensaje": "Mensaje...",
    "fecha": "2024-06-15T10:30:00.000000"
  },
  ...
]
```

### GET `/api/contacts/{ID}`
Obtiene un contacto específico por su ID.

**Uso:** Solo en Postman

**Response (200):**
```json
{
  "id": "uuid-string",
  "nombre": "Juan",
  "apellido": "Pérez",
  "correo": "juan@example.com",
  "razon": "Información",
  "mensaje": "Mensaje...",
  "fecha": "2024-06-15T10:30:00.000000"
}
```

## 📌 Pruebas con Postman

### Para GET `/api/contacts`:
1. Abre Postman
2. Crea una nueva request tipo GET
3. URL: `http://localhost:5000/api/contacts`
4. Haz clic en "Send"

### Para GET `/api/contacts/{ID}`:
1. Crea una nueva request tipo GET
2. URL: `http://localhost:5000/api/contacts/uuid-aqui`
3. Reemplaza `uuid-aqui` con el ID retornado al enviar el formulario
4. Haz clic en "Send"

## 📁 Estructura del Proyecto

```
.
├── backend/
│   ├── app.py              # Aplicación Flask principal
│   ├── requirements.txt    # Dependencias Python
│   └── .gitignore
├── frontend/
│   ├── src/
│   │   ├── main.jsx        # Punto de entrada React
│   │   ├── App.jsx         # Componente principal
│   │   └── ContactForm.jsx # Componente del formulario
│   ├── index.html          # HTML principal
│   ├── package.json        # Dependencias Node.js
│   ├── vite.config.js      # Configuración de Vite
│   └── .gitignore
└── README.md
```

## ⚙️ Tecnologías Utilizadas

**Frontend:**
- React 18
- Material-UI (MUI) 5
- Vite
- Axios

**Backend:**
- Python 3
- Flask 2
- Flask-CORS

## 📝 Notas

- Los datos se almacenan en memoria, por lo que se perderán cuando se reinicie el servidor
- Asegúrate de que ambos servidores estén ejecutándose antes de usar la aplicación
- El puerto 3000 es para el frontend y el puerto 5000 para el backend

## ✅ Cumplimiento de Requisitos

Este proyecto cumple con todos los requisitos especificados:

✅ Formulario fullstack con React y Flask
✅ Campos: nombre, apellido, correo, razón de contacto, mensaje
✅ MUI: TextField, Select, MenuItem, Button, Box, Container, FormControl, Typography, Alert, Grid, Stack
✅ API REST con POST, GET, GET/{ID}
✅ Almacenamiento en memoria
✅ Impresión en pantalla de nuevos contactos
✅ Validaciones de formulario
✅ Límite de 500 caracteres en el mensaje
