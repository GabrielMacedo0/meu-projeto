/**
 * Email Marketing Integration
 * Funções para integrar com Mailchimp, RD Station e outros serviços
 */

interface LeadData {
  name: string;
  email: string;
  source?: string;
  tags?: string[];
}

/**
 * Integração com Mailchimp
 * Documentação: https://mailchimp.com/developer/marketing/api/
 */
export async function addToMailchimp(data: LeadData): Promise<boolean> {
  try {
    const config = JSON.parse(localStorage.getItem('pixelConfig') || '{}');
    
    if (!config.mailchimpApiKey) {
      console.warn('Mailchimp API Key não configurada');
      return false;
    }

    // Exemplo de integração (substitua com sua implementação real)
    const response = await fetch('YOUR_BACKEND_ENDPOINT/mailchimp/subscribe', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: data.email,
        firstName: data.name.split(' ')[0],
        lastName: data.name.split(' ').slice(1).join(' '),
        tags: data.tags || [],
        apiKey: config.mailchimpApiKey,
      }),
    });

    return response.ok;
  } catch (error) {
    console.error('Erro ao adicionar ao Mailchimp:', error);
    return false;
  }
}

/**
 * Integração com RD Station
 * Documentação: https://developers.rdstation.com/
 */
export async function addToRDStation(data: LeadData): Promise<boolean> {
  try {
    const config = JSON.parse(localStorage.getItem('pixelConfig') || '{}');
    
    if (!config.rdStationToken) {
      console.warn('RD Station Token não configurado');
      return false;
    }

    const response = await fetch('https://api.rd.services/platform/conversions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        event_type: 'CONVERSION',
        event_family: 'CDP',
        payload: {
          conversion_identifier: 'ebook_download',
          email: data.email,
          name: data.name,
          cf_source: data.source || 'website',
          tags: data.tags,
        },
      }),
    });

    return response.ok;
  } catch (error) {
    console.error('Erro ao adicionar ao RD Station:', error);
    return false;
  }
}

/**
 * Adiciona lead aos sistemas configurados
 */
export async function addLead(data: LeadData): Promise<{
  mailchimp: boolean;
  rdStation: boolean;
}> {
  const [mailchimpSuccess, rdStationSuccess] = await Promise.all([
    addToMailchimp(data),
    addToRDStation(data),
  ]);

  return {
    mailchimp: mailchimpSuccess,
    rdStation: rdStationSuccess,
  };
}

/**
 * Simula envio de e-book por email
 * Em produção, isso deve ser feito pelo backend
 */
export async function sendEbookEmail(email: string, name: string): Promise<boolean> {
  try {
    // Exemplo - substitua com sua implementação real
    console.log(`Enviando e-book para ${email} (${name})`);
    
    // Aqui você faria uma chamada para seu backend que:
    // 1. Envia o email com o link do e-book
    // 2. Adiciona o lead ao sistema de email marketing
    // 3. Registra a conversão
    
    const response = await fetch('YOUR_BACKEND_ENDPOINT/send-ebook', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, name }),
    });

    return response.ok;
  } catch (error) {
    console.error('Erro ao enviar e-book:', error);
    return false;
  }
}
