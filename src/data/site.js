export const WA = '919151553966';
export const PHONE = '+91 91515 53966';
export const branches = [
  { slug: 'chinchwad', name: 'Chinchwad, Pune', city: 'Pune', pin: '411033',
    street: 'Shop No 33, Near Hotel Kaminy, Shivade Complex, Chinchwad' },
  { slug: 'sambhajinagar', name: 'Chhatrapati Sambhajinagar', city: 'Chhatrapati Sambhajinagar', pin: '431001',
    street: '11, Kamgar Bhavan, Opposite Hotel Kartiki, Below Hotel Bhoj, CBS Road' },
];
export const full = (b) => `${b.street}, ${b.city} ${b.pin}, Maharashtra`;
export const countries = [
  ['USA', 'Documents, parcels and commercial cargo'], ['United Kingdom', 'Courier and cargo'],
  ['Australia', 'Courier and cargo'], ['Germany', 'Courier and cargo'], ['UAE', 'Courier and cargo'],
  ['Canada', 'Courier and cargo'], ['European Union', 'Courier and cargo'], ['Africa', 'Courier and cargo'],
];
export const partners = ['DHL', 'FedEx', 'UPS', 'Aramex'];