// ContactForm.tsx
import { useState } from 'react';
import axios from 'axios';
import './ContactForm.css';

interface FormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormData, string>>;

type FormStatus = {
  type: 'idle' | 'loading' | 'success' | 'error';
  message: string;
};

const ContactForm = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<FormStatus>({ type: 'idle', message: '' });
  const [touched, setTouched] = useState<Set<string>>(new Set());

  const validateField = (name: keyof FormData, value: string): string => {
    switch (name) {
      case 'name':
        if (!value.trim()) return 'El nombre es obligatorio';
        if (value.trim().length < 2) return 'El nombre debe tener al menos 2 caracteres';
        return '';
      
      case 'email':
        if (!value.trim()) return 'El email es obligatorio';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Por favor ingresa un email válido';
        return '';
      
      case 'phone':
        if (value && !/^[\d\s\-\+\(\)]+$/.test(value)) return 'Por favor ingresa un número de teléfono válido';
        return '';
      
      case 'subject':
        if (!value.trim()) return 'El asunto es obligatorio';
        if (value.trim().length < 3) return 'El asunto debe tener al menos 3 caracteres';
        return '';
      
      case 'message':
        if (!value.trim()) return 'El mensaje es obligatorio';
        if (value.trim().length < 10) return 'El mensaje debe tener al menos 10 caracteres';
        return '';
      
      default:
        return '';
    }
  };

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    if (touched.has(name)) {
      setErrors(prev => ({ ...prev, [name]: validateField(name as keyof FormData, value) }));
    }
  };

  const handleBlur = (e: any) => {
    const { name, value } = e.target;
    setTouched(prev => new Set(prev).add(name));
    setErrors(prev => ({ ...prev, [name]: validateField(name as keyof FormData, value) }));
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    
    // Marcar todos los campos como tocados y validar
    const allFields = Object.keys(formData) as Array<keyof FormData>;
    const newTouched = new Set(allFields.map(field => field));
    const newErrors: FormErrors = {};
    
    allFields.forEach(key => {
      const error = validateField(key, formData[key]);
      if (error) newErrors[key] = error;
    });

    setTouched(newTouched);
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      setStatus({ type: 'error', message: 'Por favor corrige los errores anteriores' });
      return;
    }

    setStatus({ type: 'loading', message: 'Enviando tu mensaje...' });

    try {
      const response = await axios.post('http://localhost:3000/api/contact', formData);

      if (response.data.success) {
        setStatus({ type: 'success', message: response.data.message || '¡Mensaje enviado exitosamente!' });
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
        setErrors({});
        setTouched(new Set());
      } else {
        setStatus({ type: 'error', message: response.data.message || 'Error al enviar el mensaje' });
      }
    } catch (error) {
      setStatus({ type: 'error', message: 'Error de conexión. Por favor intenta nuevamente.' });
    }
  };

  const handleReset = () => {
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    setErrors({});
    setStatus({ type: 'idle', message: '' });
    setTouched(new Set());
  };

  return (
    <div className="contact-container">
      <div className="contact-card">
        <div className="contact-header">
          <h1>Contáctanos</h1>
          <p>Nos encantaría saber de ti. Envíanos un mensaje y te responderemos lo antes posible.</p>
        </div>

        <form onSubmit={handleSubmit} className="contact-form" noValidate>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name">Nombre <span className="required">*</span></label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                onBlur={handleBlur}
                className={errors.name ? 'error' : ''}
                placeholder="Juan Pérez"
                disabled={status.type === 'loading'}
              />
              {errors.name && <span className="error-message">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="email">Email <span className="required">*</span></label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                onBlur={handleBlur}
                className={errors.email ? 'error' : ''}
                placeholder="juan@ejemplo.com"
                disabled={status.type === 'loading'}
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="phone">Teléfono <span className="optional">(opcional)</span></label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                onBlur={handleBlur}
                className={errors.phone ? 'error' : ''}
                placeholder="+1 (555) 123-4567"
                disabled={status.type === 'loading'}
              />
              {errors.phone && <span className="error-message">{errors.phone}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="subject">Asunto <span className="required">*</span></label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                onBlur={handleBlur}
                className={errors.subject ? 'error' : ''}
                placeholder="¿Cómo podemos ayudarte?"
                disabled={status.type === 'loading'}
              />
              {errors.subject && <span className="error-message">{errors.subject}</span>}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="message">Mensaje <span className="required">*</span></label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              onBlur={handleBlur}
              className={errors.message ? 'error' : ''}
              placeholder="Cuéntanos más sobre tu consulta..."
              rows={6}
              disabled={status.type === 'loading'}
            />
            {errors.message && <span className="error-message">{errors.message}</span>}
            <span className="char-count">{formData.message.length} caracteres</span>
          </div>

          {status.message && (
            <div className={`status-message ${status.type}`}>
              {status.type === 'loading' && <span className="spinner"></span>}
              {status.message}
            </div>
          )}

          <div className="form-actions">
            <button
              type="button"
              onClick={handleReset}
              className="btn btn-secondary"
              disabled={status.type === 'loading'}
            >
              Reiniciar
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={status.type === 'loading'}
            >
              {status.type === 'loading' ? 'Enviando...' : 'Enviar Mensaje'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ContactForm;