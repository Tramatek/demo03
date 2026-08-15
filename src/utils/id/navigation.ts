const navBarLinks = [
  { name: 'Beranda', url: '/id' },
  { name: 'Produk', url: '/id/products' },
  { name: 'Layanan', url: '/id/services' },
  { name: 'Blog', url: '/id/blog' },
  { name: 'Kontak', url: '/id/contact' },
];

const footerLinks = [
  {
    section: 'Ekosistem',
    links: [
      { name: 'Dokumentasi', url: '/welcome-to-docs/' },
      { name: 'Peralatan', url: '/id/products' },
      { name: 'Layanan Konstruksi', url: '/id/services' },
    ],
  },
  {
    section: 'Perusahaan',
    links: [
      { name: 'Tentang kami', url: '#' },
      { name: 'Blog', url: '/id/blog' },
      { name: 'Karier', url: '#' },
      { name: 'Pelanggan', url: '#' },
    ],
  },
];

const socialLinks = {
  facebook: 'https://www.facebook.com/',
  x: 'https://twitter.com/',
  github: 'https://github.com/mearashadowfax/ScrewFast',
  google: 'https://www.google.com/',
  slack: 'https://slack.com/',
};

export default { navBarLinks, footerLinks, socialLinks };
