import type { ContactFormData } from '../utils/emailService';

// Configuración de email
const EMAIL_CONFIG = {
  FROM: 'Citivel <notifications@citivel.com>',
  TO: 'info@citivel.com',
  SUBJECT_PREFIX: 'Nuevo mensaje de contacto de'
} as const;

// Función para enviar el formulario de contacto
export const submitContactForm = async (formData: ContactFormData) => {
  try {
    // Por ahora, simulamos el envío exitoso
    // En producción, esto se conectaría a tu backend con Resend
    console.log('Formulario de contacto recibido:', formData);
    console.log('Configuración de email:', {
      from: EMAIL_CONFIG.FROM,
      to: EMAIL_CONFIG.TO,
      subject: `${EMAIL_CONFIG.SUBJECT_PREFIX} ${formData.name}`
    });
    
    // Simular delay de red
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Simular respuesta exitosa
    return { success: true, message: 'Mensaje enviado exitosamente' };
  } catch (error) {
    console.error('Error al enviar formulario:', error);
    throw new Error('No se pudo enviar el mensaje. Por favor, intenta nuevamente.');
  }
};
