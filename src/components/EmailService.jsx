// components/EmailService.jsx
import emailjs from '@emailjs/browser';

class EmailService {
  constructor() {
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_PUBLIC_KEY";
    emailjs.init(publicKey);
  }

  async sendPreOrderEmail(orderData) {
    const templateParams = {
      to_email: orderData.email,
      customer_name: orderData.customerName || 'Dear Customer',
      product_name: orderData.productName,
      quantity: orderData.quantity,
      total_price: orderData.totalPrice,
      order_date: new Date().toLocaleDateString('en-US'),
      message: `
        Hello,
        
        Thank you for creating your order!
        
        Order Details:
        - Product: ${orderData.productName}
        - Quantity: ${orderData.quantity}
        - Total Amount: €${orderData.totalPrice}
        
        We will notify you when the product arrives.
        
        Thank you,
        Minikauppa Team
      `
    };

    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'YOUR_SERVICE_ID';
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID';

      const result = await emailjs.send(
        serviceId,
        templateId,
        templateParams
      );
      return { success: true, result };
    } catch (error) {
      console.error('Email sending error:', error);
      return { success: false, error };
    }
  }
}

export default new EmailService();
