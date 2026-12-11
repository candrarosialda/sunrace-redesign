export type ProductCategory = 'Semua' | 'Sepeda listrik' | 'Kendaraan niaga';

export type Product = {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'Semua'>;
  eyebrow: string;
  image: string;
  imageAlt: string;
  description: string;
};

export const products: Product[] = [
  {
    id: 'strada',
    name: 'Strada',
    category: 'Sepeda listrik',
    eyebrow: 'Urban collection',
    image: 'https://static.wixstatic.com/media/bc101c_2bf8dab6c7d14a03a5ce0497245d9c17~mv2.png/v1/fill/w_1400%2Ch_1400%2Cal_c%2Cq_90%2Cenc_avif%2Cquality_auto/bc101c_2bf8dab6c7d14a03a5ce0497245d9c17~mv2.png',
    imageAlt: 'Produk SunRace Strada',
    description: 'Temukan karakter dan fitur Strada untuk kebutuhan mobilitas sehari-hari.',
  },
  {
    id: 'velora',
    name: 'Velora',
    category: 'Sepeda listrik',
    eyebrow: 'Comfort collection',
    image: 'https://static.wixstatic.com/media/bc101c_8828dba0230848ecb124eed711e2c30d~mv2.png/v1/fill/w_1400%2Ch_1400%2Cal_c%2Cq_90%2Cenc_avif%2Cquality_auto/bc101c_8828dba0230848ecb124eed711e2c30d~mv2.png',
    imageAlt: 'Produk SunRace Velora',
    description: 'Jelajahi desain, kenyamanan, dan detail fitur Velora.',
  },
  {
    id: 'terra',
    name: 'TERRA',
    category: 'Kendaraan niaga',
    eyebrow: 'Utility collection',
    image: 'https://static.wixstatic.com/media/bc101c_5ce1d98094904c439c92bf5fff4da4e1~mv2.png/v1/fill/w_1400%2Ch_1400%2Cal_c%2Cq_90%2Cenc_avif%2Cquality_auto/bc101c_5ce1d98094904c439c92bf5fff4da4e1~mv2.png',
    imageAlt: 'Produk SunRace TERRA',
    description: 'Solusi mobilitas listrik yang dirancang untuk mendukung kebutuhan usaha.',
  },
  {
    id: 'atlas',
    name: 'Atlas',
    category: 'Sepeda listrik',
    eyebrow: 'Everyday collection',
    image: 'https://static.wixstatic.com/media/c38c85_127cd1008a5b48058345e8dc99c83084~mv2.png/v1/fill/w_1080%2Ch_1080%2Cal_c%2Cq_90%2Cenc_avif%2Cquality_auto/c38c85_127cd1008a5b48058345e8dc99c83084~mv2.png',
    imageAlt: 'Produk SunRace Atlas',
    description: 'Kenali lebih dekat Atlas dan pilihan yang sesuai dengan aktivitas Anda.',
  },
];

export const navigation = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Produk', href: '#produk' },
  { label: 'Tentang Kami', href: '#tentang' },
  { label: 'Dealer', href: '#dealer' },
  { label: 'Dukungan', href: '#dukungan' },
];
