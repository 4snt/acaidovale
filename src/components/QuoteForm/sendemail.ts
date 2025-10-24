const DEFAULT_RECIPIENTS = ['contact@achei.us', 'daltocleaning@gmail.com'];

export const sendMail = async (
  name: string,
  contact: string,
  service: string,
  date: string,
  siteName: string = "DaltoCleaning",
  recipients: string | string[] = DEFAULT_RECIPIENTS
) => {
  try {
    const emailData = {
      to: Array.isArray(recipients) ? recipients : [recipients],
      subject: `Novo contato de ${name}`,
        name,
        contact,
        service,
        date,
        siteName,
    };

    const response = await fetch('https://achei-email-sender.vercel.app/api/send-email', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(emailData), // Agora enviamos apenas os dados brutos
    });

    const responseData = await response.json();

    if (!response.ok) {
      throw new Error(responseData.message || `Erro no servidor: ${response.status}`);
    }

    return { 
      success: true, 
      message: `E-mail enviado para ${responseData.data.recipientsCount} destinatário(s)!`, 
      data: responseData 
    };
  } catch (error) {
    console.error('Erro completo:', error);
    throw new Error(`Erro na comunicação com o servidor: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
};
