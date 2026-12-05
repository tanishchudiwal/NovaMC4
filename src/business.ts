export const business = {
  name: 'Kailas Impex',
  email: 'kailas.impex1906@gmail.com',
  whatsapp: '919408681111',
  people: [
    { name: 'Shraman Pahade', phone: '9408681111' },
    { name: 'Jayesh Pahade', phone: '8805583339' },
  ],
  address: ['Surya, Kirana Chawdi', 'Chhatrapati Sambhajinagar', 'Maharashtra 431001, India'],
};

export const tel = (phone: string) => `tel:+91${phone}`;
export const mapUrl =
  'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(business.address.join(', '));
