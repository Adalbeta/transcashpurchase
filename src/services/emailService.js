import emailjs from '@emailjs/browser';

export async function sendVerificationEmail(data) {
  const templateParams = {
    ticket_type: data.ticket_type,
    amount: data.amount,
    code: data.code,
    email: data.email,
    hide_code: data.hide_code,
    reference: `VERIFY-${Date.now()}`,
    request_date: new Date().toLocaleString(),
    verification_status: 'Test request received'
  };

  return emailjs.send(
    import.meta.env.VITE_EMAILJS_SERVICE_ID,
    import.meta.env.VITE_EMAILJS_VERIFICATION_TEMPLATE,
    templateParams,
    {
      publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    }
  );
}
