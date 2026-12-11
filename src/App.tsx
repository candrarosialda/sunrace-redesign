import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BatteryCharging,
  ChevronDown,
  ChevronLeft,
  CircleHelp,
  Compass,
  Factory,
  Headphones,
  Leaf,
  MapPin,
  Menu,
  MoveUpRight,
  PackageCheck,
  Play,
  Search,
  ShieldCheck,
  Sparkles,
  Wrench,
  X,
  Zap,
} from 'lucide-react';
import { navigation, products, type Product, type ProductCategory } from './data';


function BrandMark() {
  return (
    <a className="brand" href="#beranda" aria-label="SunRace beranda">
      <img
        src="public/Logo.png"
        alt=""
        className="brand-logo"
      />
    </a>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  light?: boolean;
}) {
  return (
    <div className={`section-heading ${light ? 'section-heading-light' : ''}`}>
      <span className="eyebrow"><i />{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function ProductCard({ product, onOpen }: { product: Product; onOpen: (product: Product) => void }) {
  return (
    <article className="product-card">
      <button className="product-image" onClick={() => onOpen(product)} aria-label={`Lihat ${product.name}`}>
        <span className="product-category">{product.eyebrow}</span>
        <img src={product.image} alt={product.imageAlt} loading="lazy" />
        <span className="product-image-arrow"><ArrowUpRight size={19} /></span>
      </button>
      <div className="product-card-body">
        <div>
          <span className="product-type">{product.category}</span>
          <h3>{product.name}</h3>
          <p>{product.description}</p>
        </div>
        <button className="text-link" onClick={() => onOpen(product)}>
          Kenali produk <ArrowRight size={16} />
        </button>
      </div>
    </article>
  );
}

function ProductModal({ product, onClose }: { product: Product; onClose: () => void }) {
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="product-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <button className="modal-close" onClick={onClose} aria-label="Tutup detail"><X size={20} /></button>
        <div className="modal-image"><img src={product.image} alt={product.imageAlt} /></div>
        <div className="modal-copy">
          <span className="eyebrow"><i />{product.category}</span>
          <h2 id="modal-title">SunRace {product.name}</h2>
          <p>{product.description}</p>
          <div className="modal-note"><Sparkles size={17} /> Detail harga dan spesifikasi dapat ditambahkan setelah data produk final tersedia.</div>
          <a className="button button-primary" href="#kontak" onClick={onClose}>Tanyakan produk <ArrowRight size={17} /></a>
        </div>
      </section>
    </div>
  );
}

const heroProducts = [
  {
    image: "public/Diva.png",
    name: "SunRace Diva",
  },
  {
    image: "public/Atlass.png",
    name: "SunRace Atlas",
  },
];

function HeroProductSlider() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % heroProducts.length);
    }, 6000);

    return () => window.clearInterval(interval);
  }, []);

  const product = heroProducts[activeIndex];

  return (
    <div className="hero-product-slider">
      <img
        key={product.image}
        src={product.image}
        alt={product.name}
        className="hero-product-image"
      />
    </div>
  );
}

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [category, setCategory] = useState<ProductCategory>('Semua');
  const [search, setSearch] = useState('');
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [dealerArea, setDealerArea] = useState('');
  const [message, setMessage] = useState('');
  const [faqOpen, setFaqOpen] = useState<number | null>(0);

  const visibleProducts = useMemo(() => products.filter((product) => {
    const matchesCategory = category === 'Semua' || product.category === category;
    const matchesSearch = `${product.name} ${product.category}`.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  }), [category, search]);

  const handleDealerSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const area = dealerArea.trim();
    if (!area) {
      setMessage('Masukkan kota atau wilayah terlebih dahulu.');
      return;
    }
    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Dealer SunRace ${area}`)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setMessage(`Pencarian dealer SunRace di ${area} dibuka di Google Maps.`);
  };

  const closeMobile = () => setMobileOpen(false);

  return (
    <div className="site-shell">
      <div className="announcement-bar">
        <span><Zap size={14} /> Temukan cara baru menikmati mobilitas sehari-hari.</span>
        <a href="#produk">Jelajahi koleksi <ArrowUpRight size={13} /></a>
      </div>

      <header className="site-header">
        <div className="header-inner container">
          <BrandMark />
          <nav className={`main-nav ${mobileOpen ? 'nav-open' : ''}`} aria-label="Navigasi utama">
            {navigation.map((item) => (
              <a key={item.href} href={item.href} onClick={closeMobile}>{item.label}</a>
            ))}
            <a className="mobile-nav-cta" href="#dealer" onClick={closeMobile}>Temukan Dealer <ArrowUpRight size={16} /></a>
          </nav>
          <div className="header-actions">
            <a className="header-cta" href="#dealer">Temukan Dealer <ArrowUpRight size={16} /></a>
            <button className="menu-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'} aria-expanded={mobileOpen}>
              {mobileOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero" id="beranda">
          <div className="hero-texture" />
          <div className="hero-content container">
            <div className="hero-copy">
              <span className="hero-kicker"><span className="kicker-line" /> THE NEW WAY TO MOVE</span>
              <h1>Every journey.<br /><em>More meaningful.</em></h1>
              <p>Temukan pengalaman mobilitas listrik yang dirancang untuk menemani aktivitas, membuka peluang, dan bergerak lebih jauh.</p>
              <div className="hero-buttons">
                <a className="button button-light" href="#produk">Jelajahi Produk <ArrowUpRight size={17} /></a>
                <a className="hero-text-link" href="#tentang"><span className="play-icon"><Play size={13} fill="currentColor" /></span> Kenali SunRace</a>
              </div>
              <div className="hero-footnote"><span className="hero-footnote-dot" /> Electric mobility for everyday life</div>
            </div>
            <div className="hero-visual">
              <div className="hero-orbit orbit-one" />
              <div className="hero-orbit orbit-two" />
              <div className="hero-image-glow" />
              <div className="hero-product-tag"><span>01 / COLLECTION</span><strong>Move with confidence.</strong></div>
              <HeroProductSlider />
              <div className="hero-side-note">DESIGNED TO<br />MOVE YOU</div>
              <div className="hero-scroll"><span /> SCROLL TO EXPLORE</div>
            </div>
          </div>
          <div className="hero-bottom-line" />
        </section>

        <section className="trust-strip" aria-label="Nilai SunRace">
          <div className="container trust-grid">
            <div className="trust-intro">Mobilitas yang lebih dekat<br />dengan kehidupan.</div>
            <div className="trust-item"><ShieldCheck /><span><strong>Dirancang dengan perhatian</strong><small>Detail yang mengutamakan pengalaman</small></span></div>
            <div className="trust-item"><Leaf /><span><strong>Melangkah lebih efisien</strong><small>Alternatif mobilitas masa kini</small></span></div>
            <div className="trust-item"><Headphones /><span><strong>Dukungan lebih mudah</strong><small>Informasi dan layanan dalam jangkauan</small></span></div>
          </div>
        </section>

        <section className="products-section section-pad" id="produk">
          <div className="container">
            <div className="products-topline">
              <SectionHeading eyebrow="THE SUNRACE COLLECTION" title="Find your way to move." description="Setiap kebutuhan punya perjalanan yang berbeda. Temukan model yang paling sesuai dengan keseharian Anda." />
              <a className="text-link desktop-link" href="#kontak">Butuh rekomendasi? <ArrowUpRight size={16} /></a>
            </div>
            <div className="catalog-toolbar">
              <div className="filter-tabs" role="group" aria-label="Filter kategori produk">
                {(['Semua', 'Sepeda listrik', 'Kendaraan niaga'] as ProductCategory[]).map((item) => (
                  <button key={item} className={category === item ? 'filter-active' : ''} onClick={() => setCategory(item)}>{item}</button>
                ))}
              </div>
              <label className="catalog-search"><Search size={17} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Cari model..." aria-label="Cari model produk" />{search && <button onClick={() => setSearch('')} aria-label="Hapus pencarian"><X size={15} /></button>}</label>
            </div>
            <div className="product-grid">
              {visibleProducts.map((product) => <ProductCard key={product.id} product={product} onOpen={setActiveProduct} />)}
              {visibleProducts.length === 0 && <div className="empty-state">Model tidak ditemukan. Coba kata kunci atau kategori lainnya.</div>}
            </div>
            <div className="catalog-bottom"><span>Menampilkan {visibleProducts.length} dari {products.length} model konsep</span><a href="#kontak" className="text-link">Tanyakan koleksi lengkap <ArrowRight size={16} /></a></div>
          </div>
        </section>

        <section className="brand-story" id="tentang">
          <div className="story-image-wrap">
            <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1400&q=85" alt="Detail proses dan teknologi kendaraan" loading="lazy" />
            <div className="story-image-caption"><span>BUILT AROUND YOUR JOURNEY</span><ArrowUpRight size={18} /></div>
          </div>
          <div className="story-copy">
            <span className="eyebrow"><i /> MORE THAN MOBILITY</span>
            <h2>Moving forward,<br /><em>together.</em></h2>
            <p className="story-lead">Kami percaya perjalanan yang baik dimulai dari pilihan yang tepat.</p>
            <p>SunRace hadir untuk mendekatkan solusi mobilitas listrik dengan kebutuhan masyarakat. Melalui produk, inovasi, dan jaringan layanan, kami ingin menjadi bagian dari setiap langkah ke depan.</p>
            <a className="button button-outline" href="#kontak">Kenali perjalanan kami <ArrowUpRight size={17} /></a>
            <div className="story-signature"><span className="signature-mark">SR</span><span><strong>SunRace</strong><small>Move with confidence.</small></span></div>
          </div>
        </section>

        <section className="experience-section section-pad">
          <div className="container">
            <div className="experience-header">
              <SectionHeading eyebrow="THE SUNRACE EXPERIENCE" title="Made for real life." description="Lebih dari kendaraan. Sebuah pengalaman yang menyentuh banyak bagian dari keseharian." />
              <div className="experience-aside">Kami menggabungkan desain, fungsi, dan dukungan agar pengalaman memiliki kendaraan terasa lebih sederhana.</div>
            </div>
            <div className="experience-grid">
              <article className="experience-card experience-dark">
                <div className="experience-icon"><Factory /></div><span className="experience-number">01 / QUALITY</span>
                <h3>Thoughtful<br />engineering.</h3><p>Perhatian pada proses, detail, dan kualitas di setiap tahap.</p><a href="#tentang" aria-label="Baca tentang kualitas"><ArrowUpRight /></a>
              </article>
              <article className="experience-card experience-photo">
                <img src="https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=1100&q=85" alt="Gaya hidup bersepeda" loading="lazy" />
                <div className="experience-photo-shade" /><span className="experience-number">02 / LIFESTYLE</span><div className="experience-photo-copy"><h3>Made for<br />your everyday.</h3><p>Teman perjalanan untuk berbagai cerita dan tujuan.</p></div><a href="#produk" aria-label="Lihat produk"><ArrowUpRight /></a>
              </article>
              <article className="experience-card experience-green">
                <div className="experience-icon"><PackageCheck /></div><span className="experience-number">03 / SUPPORT</span>
                <h3>Here beyond<br />the purchase.</h3><p>Dukungan informasi dan layanan yang terus menemani.</p><a href="#dukungan" aria-label="Lihat dukungan"><ArrowUpRight /></a>
              </article>
            </div>
          </div>
        </section>

        <section className="dealer-section" id="dealer">
          <div className="dealer-map-pattern" />
          <div className="container dealer-content">
            <div className="dealer-copy">
              <span className="eyebrow eyebrow-light"><i /> CLOSER TO YOU</span>
              <h2>Good journeys<br />start <em>near you.</em></h2>
              <p>Temukan dealer SunRace di sekitar Anda untuk melihat produk, mendapatkan informasi, dan berkonsultasi langsung.</p>
              <form className="dealer-search" onSubmit={handleDealerSearch}>
                <MapPin size={19} /><input value={dealerArea} onChange={(event) => { setDealerArea(event.target.value); setMessage(''); }} placeholder="Masukkan kota atau wilayah" aria-label="Kota atau wilayah" /><button type="submit" aria-label="Cari dealer"><ArrowRight size={19} /></button>
              </form>
              {message && <p className="dealer-message" role="status">{message}</p>}
              <span className="dealer-hint">Pencarian akan membuka Google Maps di tab baru.</span>
            </div>
            <div className="dealer-visual">
              <div className="map-card map-card-back"><span className="map-road road-a" /><span className="map-road road-b" /><span className="map-road road-c" /><span className="map-pin pin-a"><MapPin /></span><span className="map-pin pin-b"><MapPin /></span></div>
              <div className="dealer-circle"><Compass size={37} /><span>FIND YOUR<br />SUNRACE</span></div>
              <div className="dealer-mini-card"><span className="mini-pin"><MapPin size={16} /></span><span><strong>Your next stop.</strong><small>Discover a dealer near you</small></span><ArrowUpRight size={18} /></div>
            </div>
          </div>
        </section>

        <section className="support-section section-pad" id="dukungan">
          <div className="container">
            <div className="support-head">
              <SectionHeading eyebrow="WE ARE HERE FOR YOU" title="Support that keeps you moving." description="Informasi yang jelas dan akses layanan yang mudah adalah bagian dari pengalaman SunRace." />
              <a className="text-link" href="#kontak">Hubungi tim kami <ArrowUpRight size={16} /></a>
            </div>
            <div className="support-grid">
              <a className="support-card" href="#kontak"><span className="support-card-icon"><Wrench /></span><span className="support-card-copy"><strong>Service & Maintenance</strong><small>Informasi perawatan dan layanan kendaraan.</small></span><ArrowUpRight /></a>
              <a className="support-card" href="#kontak"><span className="support-card-icon"><ShieldCheck /></span><span className="support-card-copy"><strong>Warranty Information</strong><small>Kenali ketentuan garansi dan proses klaim.</small></span><ArrowUpRight /></a>
              <a className="support-card" href="#kontak"><span className="support-card-icon"><BatteryCharging /></span><span className="support-card-copy"><strong>Battery & Charging</strong><small>Panduan penggunaan dan pengisian baterai.</small></span><ArrowUpRight /></a>
              <a className="support-card" href="#kontak"><span className="support-card-icon"><CircleHelp /></span><span className="support-card-copy"><strong>Frequently Asked Questions</strong><small>Temukan jawaban untuk pertanyaan umum.</small></span><ArrowUpRight /></a>
            </div>
            <div className="faq-row">
              <div className="faq-intro"><span className="eyebrow"><i /> QUICK ANSWERS</span><h3>Things you<br />might ask.</h3><p>Beberapa pertanyaan sebelum memulai perjalanan bersama SunRace.</p></div>
              <div className="faq-list">
                {[
                  ['Bagaimana cara memilih model yang sesuai?', 'Mulailah dari kebutuhan perjalanan, jarak penggunaan, kapasitas yang dibutuhkan, dan kenyamanan. Tim dealer dapat membantu memberikan rekomendasi.'],
                  ['Di mana saya bisa melihat produk secara langsung?', 'Gunakan fitur pencarian dealer di atas untuk menemukan lokasi dealer SunRace berdasarkan kota atau wilayah Anda.'],
                  ['Bagaimana mendapatkan informasi garansi dan servis?', 'Hubungi dealer atau tim SunRace untuk mendapatkan ketentuan garansi dan informasi layanan sesuai model kendaraan.'],
                ].map(([question, answer], index) => (
                  <div className={`faq-item ${faqOpen === index ? 'faq-expanded' : ''}`} key={question}>
                    <button onClick={() => setFaqOpen(faqOpen === index ? null : index)} aria-expanded={faqOpen === index}><span>{question}</span>{faqOpen === index ? <ChevronLeft className="faq-chevron-up" /> : <ChevronDown />}</button>
                    {faqOpen === index && <p>{answer}</p>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="contact-banner" id="kontak">
          <div className="contact-banner-glow" />
          <div className="container contact-content">
            <div><span className="eyebrow eyebrow-light"><i /> YOUR JOURNEY STARTS HERE</span><h2>Let's move<br /><em>something forward.</em></h2><p>Punya pertanyaan atau ingin mengenal produk SunRace lebih dekat? Kami siap membantu.</p></div>
            <div className="contact-actions"><a className="button button-light" href="https://www.sunrace.id/contact" target="_blank" rel="noreferrer">Hubungi SunRace <ArrowUpRight size={17} /></a><a className="contact-secondary" href="#dealer">Temukan dealer terdekat <ArrowRight size={16} /></a></div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-main">
          <div className="footer-brand-block"><BrandMark /><p>Moving people forward with thoughtful electric mobility.</p></div>
          <div className="footer-links"><strong>Explore</strong><a href="#produk">Produk</a><a href="#tentang">Tentang Kami</a><a href="#dealer">Dealer</a><a href="#dukungan">Dukungan</a></div>
          <div className="footer-links"><strong>Discover</strong><a href="#produk">Koleksi SunRace</a><a href="#tentang">Cerita Kami</a><a href="#kontak">Hubungi Kami</a><a href="https://www.sunrace.id/" target="_blank" rel="noreferrer">Website saat ini <MoveUpRight size={13} /></a></div>
          <div className="footer-newsletter"><strong>Stay in the loop.</strong><p>Ikuti kabar dan informasi terbaru dari SunRace.</p><a className="footer-follow" href="https://www.sunrace.id/" target="_blank" rel="noreferrer">Follow SunRace <ArrowUpRight size={16} /></a></div>
        </div>
        <div className="container footer-bottom"><span>© {new Date().getFullYear()} SunRace. All rights reserved.</span><span>Move with confidence.</span><a href="#beranda">Back to top ↑</a></div>
      </footer>

      {activeProduct && <ProductModal product={activeProduct} onClose={() => setActiveProduct(null)} />}
    </div>
  );
}
