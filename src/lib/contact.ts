export const CONTACT_EMAIL = "jeredominguez03@gmail.com";
export const CONTACT_PHONE_DISPLAY = "+54 11 6264 3070";
export const WHATSAPP_NUMBER = "5491162643070";
export const LINKEDIN_URL = "https://www.linkedin.com/in/jeremias-dominguez-67aa1a204/";

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_MESSAGES = {
  general: "Hola! Quiero más información sobre NeoCode Design.",
  consulta:
    "Hola! Quiero agendar una consulta con NeoCode Design.\n\nEmpresa: \nQué estoy buscando: ",
  proyectoUnico:
    "Hola! Me interesa el plan *Proyecto Único* de NeoCode Design.\n\nEmpresa: \nQué estoy buscando: ",
  membresia:
    "Hola! Me interesa la *Membresía NeoCode*.\n\nEmpresa: \nQué estoy buscando: ",
};
