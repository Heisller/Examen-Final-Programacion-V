import { useState } from 'react';
import {
  Box,
  Container,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Button,
  Typography,
  Alert,
  Grid,
  Stack,
  Paper
} from '@mui/material';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api/contacts';

const CONTACT_REASONS = [
  { value: 'Información', label: 'Información' },
  { value: 'Queja', label: 'Queja' },
  { value: 'Sugerencia', label: 'Sugerencia' },
  { value: 'Otro', label: 'Otro' }
];

function ContactForm() {
  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    correo: '',
    razon: '',
    mensaje: ''
  });

  const [alert, setAlert] = useState(null);
  const [loading, setLoading] = useState(false);
  const [charCount, setCharCount] = useState(0);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleMessageChange = (e) => {
    const value = e.target.value.slice(0, 500);
    setFormData(prev => ({
      ...prev,
      mensaje: value
    }));
    setCharCount(value.length);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!formData.nombre.trim()) {
      setAlert({ type: 'error', message: 'El nombre es requerido' });
      return;
    }
    if (!formData.apellido.trim()) {
      setAlert({ type: 'error', message: 'El apellido es requerido' });
      return;
    }
    if (!formData.correo.trim()) {
      setAlert({ type: 'error', message: 'El correo es requerido' });
      return;
    }
    if (!formData.correo.includes('@')) {
      setAlert({ type: 'error', message: 'Ingrese un correo válido' });
      return;
    }
    if (!formData.razon) {
      setAlert({ type: 'error', message: 'Seleccione una razón de contacto' });
      return;
    }
    if (!formData.mensaje.trim()) {
      setAlert({ type: 'error', message: 'El mensaje es requerido' });
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(API_URL, formData);
      setAlert({ 
        type: 'success', 
        message: `¡Contacto guardado exitosamente! ID: ${response.data.id}` 
      });

      // Reset form
      setFormData({
        nombre: '',
        apellido: '',
        correo: '',
        razon: '',
        mensaje: ''
      });
      setCharCount(0);

      // Hide alert after 5 seconds
      setTimeout(() => setAlert(null), 5000);
    } catch (error) {
      setAlert({
        type: 'error',
        message: error.response?.data?.error || 'Error al enviar el formulario'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography 
          variant="h4" 
          component="h1" 
          gutterBottom 
          sx={{ mb: 3, textAlign: 'center', fontWeight: 'bold' }}
        >
          Formulario de Contacto
        </Typography>

        {alert && (
          <Alert 
            severity={alert.type} 
            sx={{ mb: 3 }}
            onClose={() => setAlert(null)}
          >
            {alert.message}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit}>
          <Stack spacing={3}>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Nombre"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleInputChange}
                  placeholder="Ingrese su nombre"
                  variant="outlined"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Apellido"
                  name="apellido"
                  value={formData.apellido}
                  onChange={handleInputChange}
                  placeholder="Ingrese su apellido"
                  variant="outlined"
                />
              </Grid>
            </Grid>

            <TextField
              fullWidth
              label="Correo Electrónico"
              name="correo"
              type="email"
              value={formData.correo}
              onChange={handleInputChange}
              placeholder="ejemplo@correo.com"
              variant="outlined"
            />

            <FormControl fullWidth>
              <InputLabel>Razón de Contacto</InputLabel>
              <Select
                name="razon"
                value={formData.razon}
                onChange={handleInputChange}
                label="Razón de Contacto"
              >
                <MenuItem value="">
                  <em>Seleccione una opción</em>
                </MenuItem>
                {CONTACT_REASONS.map(reason => (
                  <MenuItem key={reason.value} value={reason.value}>
                    {reason.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <Box>
              <TextField
                fullWidth
                label="Mensaje"
                name="mensaje"
                multiline
                rows={5}
                value={formData.mensaje}
                onChange={handleMessageChange}
                placeholder="Ingrese su mensaje (máximo 500 caracteres)"
                variant="outlined"
              />
              <Typography 
                variant="caption" 
                sx={{ mt: 1, display: 'block', textAlign: 'right' }}
              >
                {charCount}/500 caracteres
              </Typography>
            </Box>

            <Button
              type="submit"
              variant="contained"
              color="primary"
              size="large"
              disabled={loading}
              sx={{ mt: 2 }}
            >
              {loading ? 'Enviando...' : 'Enviar Contacto'}
            </Button>
          </Stack>
        </Box>
      </Paper>
    </Container>
  );
}

export default ContactForm;
