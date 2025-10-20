import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

export async function sendEnrollmentNotification(enrollmentData: any) {
  const { data: template } = await supabase
    .from('email_templates')
    .select('*')
    .eq('type', 'new_enrollment')
    .single();

  // Enviar a administrador
  await supabase.functions.invoke('send-email', {
    body: {
      to: 'contacto@ucansing.cl',
      subject: 'Nueva Prematrícula',
      html: `
        <h2>Nueva Prematrícula Recibida</h2>
        <p><strong>Nombre:</strong> ${enrollmentData.studentInfo.firstName} ${enrollmentData.studentInfo.lastName}</p>
        <p><strong>Email:</strong> ${enrollmentData.studentInfo.email}</p>
        <p><strong>Teléfono:</strong> ${enrollmentData.studentInfo.phone}</p>
        <p><strong>Curso de Interés:</strong> ${enrollmentData.coursePreference.courseType}</p>
      `
    }
  });
}