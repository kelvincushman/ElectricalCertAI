import { serve } from "https://deno.land/std@0.177.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface EmailRequest {
  certificateId: string;
  recipientEmail: string;
  recipientName?: string;
  message?: string;
  includeAttachment: boolean;
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { certificateId, recipientEmail, recipientName, message, includeAttachment } = await req.json() as EmailRequest;

    // Initialize Supabase client
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Get the authorization header to verify the user
    const authHeader = req.headers.get('Authorization')!;
    const token = authHeader.replace('Bearer ', '');
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);
    
    if (authError || !user) {
      throw new Error('Unauthorized');
    }

    // Fetch certificate data
    const { data: certificate, error: certError } = await supabase
      .from('certificates')
      .select('*')
      .eq('id', certificateId)
      .eq('user_id', user.id)
      .single();

    if (certError || !certificate) {
      throw new Error('Certificate not found');
    }

    // Generate email content
    const emailSubject = `Electrical Certificate ${certificate.certificate_no} - ${certificate.type}`;
    
    let emailBody = `
      <h2>Electrical Certificate</h2>
      <p>Dear ${recipientName || 'Customer'},</p>
      <p>Please find below the details of your electrical certificate:</p>
      
      <table style="border-collapse: collapse; width: 100%; margin: 20px 0;">
        <tr>
          <td style="border: 1px solid #ddd; padding: 8px;"><strong>Certificate Type:</strong></td>
          <td style="border: 1px solid #ddd; padding: 8px;">${getCertificateTypeName(certificate.type)}</td>
        </tr>
        <tr>
          <td style="border: 1px solid #ddd; padding: 8px;"><strong>Certificate Number:</strong></td>
          <td style="border: 1px solid #ddd; padding: 8px;">${certificate.certificate_no}</td>
        </tr>
        <tr>
          <td style="border: 1px solid #ddd; padding: 8px;"><strong>Client Name:</strong></td>
          <td style="border: 1px solid #ddd; padding: 8px;">${certificate.client_name}</td>
        </tr>
        <tr>
          <td style="border: 1px solid #ddd; padding: 8px;"><strong>Installation Address:</strong></td>
          <td style="border: 1px solid #ddd; padding: 8px;">${certificate.installation_address}</td>
        </tr>
        <tr>
          <td style="border: 1px solid #ddd; padding: 8px;"><strong>Inspection Date:</strong></td>
          <td style="border: 1px solid #ddd; padding: 8px;">${certificate.inspection_date}</td>
        </tr>
        <tr>
          <td style="border: 1px solid #ddd; padding: 8px;"><strong>Inspector:</strong></td>
          <td style="border: 1px solid #ddd; padding: 8px;">${certificate.inspector_name}</td>
        </tr>
      </table>
    `;

    if (message) {
      emailBody += `<p><strong>Additional Message:</strong></p><p>${message}</p>`;
    }

    emailBody += `
      <p>If you have any questions about this certificate, please don't hesitate to contact us.</p>
      <p>Best regards,<br>${certificate.company_name || 'ElectricalCertAI Team'}</p>
    `;

    // Send email using Resend (you'll need to set up Resend API)
    const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY');
    
    if (!RESEND_API_KEY) {
      // Fallback to logging if Resend is not configured
      console.log('Email would be sent to:', recipientEmail);
      console.log('Subject:', emailSubject);
      console.log('Body:', emailBody);
      
      return new Response(
        JSON.stringify({ 
          success: true, 
          message: 'Email functionality not configured. In production, the email would be sent.' 
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Send email via Resend API
    const emailResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'ElectricalCertAI <certificates@electricalcertai.com>',
        to: recipientEmail,
        subject: emailSubject,
        html: emailBody,
        // Note: PDF attachment would need to be generated server-side
        // This is a placeholder for future implementation
      }),
    });

    if (!emailResponse.ok) {
      throw new Error('Failed to send email');
    }

    // Log the email transaction
    await supabase
      .from('email_logs')
      .insert({
        user_id: user.id,
        certificate_id: certificateId,
        recipient_email: recipientEmail,
        subject: emailSubject,
        status: 'sent',
        sent_at: new Date().toISOString(),
      });

    return new Response(
      JSON.stringify({ success: true, message: 'Email sent successfully' }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error in send-certificate-email function:', error);
    return new Response(
      JSON.stringify({ 
        error: error.message || 'Failed to send email',
        success: false 
      }),
      { 
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );
  }
});

function getCertificateTypeName(type: string): string {
  const types: Record<string, string> = {
    'EICR': 'Electrical Installation Condition Report',
    'MW': 'Minor Works Certificate',
    'EIC': 'Electrical Installation Certificate',
    'EICS': 'Electrical Installation Certificate (Short)',
    'EDN': 'Electrical Danger Notice',
    'MW3': 'Minor Works Certificate (Multi-item)',
    'SCC': 'Single Circuit Certificate',
    'EVCR': 'Electrical Visual Condition Report'
  };
  return types[type] || type;
}