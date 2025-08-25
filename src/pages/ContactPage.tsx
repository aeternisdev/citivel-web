import React, { useState } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';

interface ContactForm {
  name: string;
  email: string;
  message: string;
}

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState<ContactForm>({
    name: '',
    email: '',
    message: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí puedes agregar la lógica para enviar el formulario
    console.log('Formulario enviado:', formData);
    alert('¡Gracias por tu mensaje! Te contactaremos pronto.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Contact Us
        </h1>
        <p className="text-xl text-gray-600">
          At Citivel, we understand that every project is unique and comes with its own challenges. We know the obstacles that both investors and financial companies face when implementing new technologies. That's why we provide our team of experts to help you navigate these challenges successfully.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card title="Contact Information">
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold text-gray-900">Website</h4>
              <p className="text-gray-600">www.citivel.com</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900">Email</h4>
              <p className="text-gray-600">info@citivel.com</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900">USA Headquarters</h4>
              <p className="text-gray-600">
                2261 Market Street<br />
                San Francisco, CA 94114<br />
                United States
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900">Social Media</h4>
              <p className="text-gray-600">
                LinkedIn | Instagram | Crunchbase | X | Clutch
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900">Free Consultation</h4>
              <p className="text-gray-600">
                Schedule a free virtual meeting with our experts to explore how our solutions can be tailored to your specific needs.
              </p>
            </div>
          </div>
        </Card>

        <Card title="Send us a Message">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                Nombre
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                Mensaje
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                required
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <Button type="submit" variant="primary" className="w-full">
              Enviar Mensaje
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default ContactPage; 