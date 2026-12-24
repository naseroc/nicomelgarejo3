export const SITIO = {
  nombre: 'Nico Melgarejo',
  marca: 'nicomelgarejo.com',
  descripcion: 'Matemática, física, PAES, inteligencia artificial y diseño de experiencias de aprendizaje, por Nico Melgarejo.',
  imagen: '/img/nicomelgarejo-social-card.png',
};
export const ENLACES = {
  cursos: 'https://cursos.nicomelgarejo.com',
  entrenador: 'https://chatgpt.com/g/g-679df04c778c8191bf1a630c5a7892ff-preparacion-paes-m1-y-m2',
  whatsapp: 'https://chat.whatsapp.com/EozwZZpsHt3JFI8qyTgyr1',
  video: 'https://player.vimeo.com/video/315001382',
};
export const REDES = [
  ['YouTube', 'https://youtube.com/nicomelgarejo'],
  ['Instagram', 'https://www.instagram.com/nicomelgarejo_com/'],
  ['TikTok', 'https://www.tiktok.com/@nicomelgarejo_com'],
  ['GitHub', 'https://github.com/naseroc'],
] as const;
/** Se cargan solo en el dominio real, para no contar visitas de prueba. */
export const MEDICION = {
  visitas: 'G-PF3TRE4EWE',
  // El sitio anterior cargaba estos dos contenedores. Uno parece ser un error de tipeo: falta confirmar cuál.
  contenedores: ['GTM-MTJ48B8C', 'GTM-MTJ4B88C'],
  anuncios: 'ca-pub-4276701549984939',
};
export const fechaLarga = (d: Date) => d.toLocaleDateString('es-CL', { timeZone: 'UTC', dateStyle: 'long' });
