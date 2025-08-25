import { Resend } from 'resend';
import { EMAIL_CONFIG } from '../config/email';

export interface ContactFormData {
  name: string;
  company: string;
  phone: string;
  email: string;
  website: string;
}

export const sendContactEmail = async (formData: ContactFormData) => {
  try {
    console.log('Iniciando envío de email...');
    
    const resend = new Resend(EMAIL_CONFIG.API_KEY);
    
    // Formatear website si está presente
    let formattedWebsite = '';
    if (formData.website && formData.website.trim()) {
      // Remover http://, https://, www. si están presentes
      let cleanWebsite = formData.website.trim().toLowerCase();
      cleanWebsite = cleanWebsite.replace(/^https?:\/\//, '');
      cleanWebsite = cleanWebsite.replace(/^www\./, '');
      
      // Verificar que termine con .com, .org, .net, etc.
      if (!/\.(com|org|net|edu|gov|mil|int|co|io|ai|app)$/i.test(cleanWebsite)) {
        throw new Error('El sitio web debe terminar con un dominio válido (ej: .com, .org)');
      }
      
      formattedWebsite = cleanWebsite;
    }
    
    const emailData = {
      from: EMAIL_CONFIG.FROM,
      to: [EMAIL_CONFIG.TO],
      subject: `${EMAIL_CONFIG.SUBJECT_PREFIX} ${formData.name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333; border-bottom: 2px solid #4D5052; padding-bottom: 10px;">
            Nuevo Mensaje de Contacto
          </h2>
          
          <div style="background-color: #f9f9f9; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #4D5052; margin-top: 0;">Información del Contacto:</h3>
            
            <p><strong>Nombre:</strong> ${formData.name}</p>
            <p><strong>Empresa:</strong> ${formData.company || 'No especificada'}</p>
            <p><strong>Teléfono:</strong> ${formData.phone}</p>
            <p><strong>Email:</strong> ${formData.email}</p>
            <p><strong>Sitio Web:</strong> ${formattedWebsite || 'No especificado'}</p>
          </div>
          
          <div style="background-color: #4D5052; color: white; padding: 15px; border-radius: 8px; text-align: center;">
            <p style="margin: 0; font-size: 14px;">
              Este mensaje fue enviado desde el formulario de contacto de citivel.com
            </p>
          </div>
        </div>
      `,
    };

    console.log('Enviando email con datos:', emailData);
    
    const { data, error } = await resend.emails.send(emailData);

    if (error) {
      console.error('Error de Resend:', error);
      throw new Error('No se pudo enviar el mensaje. Por favor, intenta nuevamente.');
    }

    console.log('Email enviado exitosamente:', data);
    return { success: true, data };
  } catch (error) {
    console.error('Error en el servicio de email:', error);
    
    // Mensajes de error user-friendly
    if (error instanceof Error) {
      if (error.message.includes('dominio válido')) {
        throw new Error('El sitio web debe terminar con un dominio válido (ej: .com, .org)');
      } else if (error.message.includes('API key')) {
        throw new Error('Error de configuración del servidor. Contacta al administrador.');
      } else if (error.message.includes('network') || error.message.includes('fetch')) {
        throw new Error('Error de conexión. Verifica tu internet e intenta nuevamente.');
      } else if (error.message.includes('rate limit')) {
        throw new Error('Demasiados intentos. Espera un momento antes de intentar nuevamente.');
      } else {
        throw new Error('No se pudo enviar el mensaje. Por favor, intenta nuevamente.');
      }
    } else {
      throw new Error('Error inesperado. Por favor, intenta nuevamente.');
    }
  }
};
