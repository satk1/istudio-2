// Web3Forms Configuration
// Simple, free, and reliable form submission service
export const WEB3FORMS_CONFIG = {
  accessKey: '925684cc-0ec3-4295-9a8f-9df121a86d5b',
  endpoint: 'https://api.web3forms.com/submit',
};

/**
 * Send contact form data via Web3Forms
 * @param formData - The form data to send
 * @returns Promise that resolves when email is sent
 */
export const sendContactEmail = async (formData: {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}) => {
  try {
    const response = await fetch(WEB3FORMS_CONFIG.endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        access_key: WEB3FORMS_CONFIG.accessKey,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        subject: `New Contact Form - ${formData.service}`,
        message: `
Service: ${formData.service}
Phone: ${formData.phone}

Message:
${formData.message}
        `.trim(),
      }),
    });

    const result = await response.json();
    
    if (result.success) {
      return { success: true, response: result };
    } else {
      throw new Error(result.message || 'Failed to send email');
    }
  } catch (error) {
    console.error('Web3Forms Error:', error);
    return { success: false, error };
  }
};
