const configuredPhone = (import.meta.env.PUBLIC_WHATSAPP_NUMBER ?? '573001516187').trim();
const phone = /^\d{8,15}$/.test(configuredPhone) ? configuredPhone : '';

export const business = {
  name: 'INOCUAR',
  fullName: 'Inocuar Limpieza y Desinfección Total',
  phone,
  phoneDisplay:
    phone.startsWith('57') && phone.length === 12
      ? `+57 ${phone.slice(2, 5)} ${phone.slice(5, 8)} ${phone.slice(8)}`
      : phone
        ? `+${phone}`
        : '',
  instagram: 'https://www.instagram.com/inocuarldtotal/',
  facebook: 'https://www.facebook.com/p/Inocuar-Limpieza-y-Desinfecci%C3%B3n-Total-61550852336353/',
  cities: ['Medellín', 'Bogotá'],
  address: {
    street: 'Carrera 46 #38-62',
    building: 'Edificio Urubamba',
    office: '901',
    neighborhood: 'San Diego',
    city: 'Medellín',
    region: 'Antioquia',
    postalCode: '050012',
    country: 'CO',
  },
};

export const mapDestination = encodeURIComponent(
  `${business.address.building}, ${business.address.street}, ${business.address.city}, Colombia`,
);
export const mapSearchUrl = `https://www.google.com/maps/search/?api=1&query=${mapDestination}`;
export const isSearchIndexable =
  import.meta.env.SITE_NOINDEX !== 'true' && import.meta.env.VERCEL_ENV !== 'preview';
