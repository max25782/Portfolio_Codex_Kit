type ContactMethod = {
  label: string;
  value: string;
  href: `mailto:${string}` | `tel:${string}` | `https://${string}`;
  copy?: boolean;
};

const email = 'max25782@gmail.com';
const phone = '+972 52 449 4848';
const phoneDigits = phone.replace(/\D/g, '');

export const contactMethods = {
  email: { label: 'Email', value: email, href: `mailto:${email}`, copy: true },
  phone: { label: 'Phone', value: phone, href: `tel:+${phoneDigits}`, copy: true },
  whatsapp: { label: 'WhatsApp', value: phone, href: `https://wa.me/${phoneDigits}` },
  linkedin: { label: 'LinkedIn', value: 'Maxim Schreiber', href: 'https://www.linkedin.com/in/maxim-schreiber' },
  github: { label: 'GitHub', value: 'max25782', href: 'https://github.com/max25782' },
} satisfies Record<string, ContactMethod>;

export const footerContacts = [contactMethods.email, contactMethods.linkedin, contactMethods.github];
