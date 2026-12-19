import React, { useState } from 'react';
import { BookOpen, Trophy, HelpCircle, ShieldCheck, ChevronDown, ChevronUp } from 'lucide-react';

const FAQS = [
  {
    q: 'DA/SCORE canlı skorları ne sıklıkla güncellenir?',
    a: 'Maç verileri her 60 saniyede bir otomatik olarak yenilenir. Devam eden karşılaşmalarda gol olduğunda, sesli bildirim özelliğiniz açıksa anlık gol düdüğü ve ekran üstü gol uyarısı ile haberdar edilirsiniz.'
  },
  {
    q: 'Hangi ligler ve turnuvalar takip edilebilir?',
    a: 'Trendyol Süper Lig ve Trendyol 1. Lig başta olmak üzere İngiltere Premier League, İspanya La Liga, İtalya Serie A, Almanya Bundesliga, Fransa Ligue 1, UEFA Şampiyonlar Ligi, UEFA Avrupa Ligi, UEFA Konferans Ligi, Brezilya Série A, Suudi Arabistan Pro Lig ve MLS maçları tek ekranda sunulur.'
  },
  {
    q: 'Puan eşitliğinde sıralama nasıl belirlenir?',
    a: 'UEFA turnuvaları, La Liga ve Süper Lig gibi organizasyonlarda öncelikle takımlar arasındaki ikili averaj (karşılıklı maç sonuçları) dikkate alınır. Premier League ve Bundesliga gibi liglerde ise genel gol averajı (atılan gol eksi yenilen gol) önceliklidir.'
  },
  {
    q: 'Favori takımlarım ve tema ayarlarım nerede saklanır?',
    a: 'Üyelik veya giriş gerektirmez. Seçtiğiniz tema, favori takımlar, favori maçlar ve gol sesi tercihleri yalnızca kendi tarayıcınızın yerel depolama alanında (localStorage) tutulur; sunucularımızda kişisel veri kaydedilmez.'
  },
  {
    q: 'Sitede bahis veya şans oyunu hizmeti veriliyor mu?',
    a: 'Hayır. DA/SCORE yalnızca futbol istatistikleri, fikstür, canlı skor ve puan durumu bilgisi sunan bağımsız bir spor bilgi portalıdır. Herhangi bir bahis, kupon veya şans oyunu aracılığı yapılmaz.'
  }
];

export default function PortalGuide({ onOpenLegal }) {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section
      aria-label="Futbol Portalı Rehberi ve Sıkça Sorulan Sorular"
      style={{
        maxWidth: 1200,
        margin: '32px auto 12px',
        padding: '0 16px',
        display: 'flex',
        flexDirection: 'column',
        gap: 20
      }}
    >
      {/* Editorial Overview Card */}
      <article className="glass-card" style={{ padding: '22px 24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
          <BookOpen size={20} style={{ color: 'var(--accent-green)', flexShrink: 0 }} />
          <h2 style={{ margin: 0, fontSize: '1.12rem', fontWeight: 800, color: 'var(--text-main)' }}>
            DA/SCORE Canlı Skor, Fikstür ve Lig Rehberi
          </h2>
        </div>

        <p style={{ margin: '0 0 12px', fontSize: '0.88rem', lineHeight: 1.65, color: 'var(--text-muted)' }}>
          DA/SCORE, Türkiye ve Avrupa futbolunu tek bir hızlı arayüzde takip etmek isteyen futbolseverler için hazırlanmış
          canlı skor ve istatistik portalıdır. Günün tüm karşılaşmalarını tarih bazlı filtreleyebilir, canlı devam eden
          maçların anlık skorlarını, kadro ve maç detaylarını inceleyebilir; liglerin güncel puan durumlarına ve gol
          krallığı yarışına tek tıkla ulaşabilirsiniz.
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: 14,
            marginTop: 14
          }}
        >
          <div style={{
            padding: '14px 16px',
            borderRadius: 12,
            background: 'var(--bg-primary)',
            border: '1px solid var(--border-color)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 800, fontSize: '0.86rem', color: 'var(--text-main)', marginBottom: 6 }}>
              <Trophy size={16} style={{ color: 'var(--accent-green)' }} />
              <span>Avrupa Kupaları &amp; Sıralama</span>
            </div>
            <p style={{ margin: 0, fontSize: '0.81rem', lineHeight: 1.55, color: 'var(--text-muted)' }}>
              Puan tablosunda ilk sıralar UEFA Şampiyonlar Ligi ve Avrupa Ligi elemelerini, alt sıralar ise küme düşme
              hattını belirler. Takımların oynadığı maç, galibiyet, beraberlik, mağlubiyet ve averaj farklarını anlık
              karşılaştırabilirsiniz.
            </p>
          </div>

          <div style={{
            padding: '14px 16px',
            borderRadius: 12,
            background: 'var(--bg-primary)',
            border: '1px solid var(--border-color)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 800, fontSize: '0.86rem', color: 'var(--text-main)', marginBottom: 6 }}>
              <ShieldCheck size={16} style={{ color: 'var(--accent-green)' }} />
              <span>Kişiselleştirme &amp; Anlık Bildirim</span>
            </div>
            <p style={{ margin: 0, fontSize: '0.81rem', lineHeight: 1.55, color: 'var(--text-muted)' }}>
              Sağ üstteki özelleştirme menüsünden arayüz temasını değiştirebilir, favori takımlarınızı işaretleyerek
              yalnızca takip ettiğiniz maçları listeleyebilir ve gol sesi efektini (düdük veya stadyum tezahüratı)
              açıp kapatabilirsiniz.
            </p>
          </div>
        </div>
      </article>

      {/* FAQ Section */}
      <article className="glass-card" style={{ padding: '22px 24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
          <HelpCircle size={20} style={{ color: 'var(--accent-green)', flexShrink: 0 }} />
          <h2 style={{ margin: 0, fontSize: '1.08rem', fontWeight: 800, color: 'var(--text-main)' }}>
            Sıkça Sorulan Sorular
          </h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                style={{
                  borderRadius: 10,
                  border: '1px solid var(--border-color)',
                  background: 'var(--bg-primary)',
                  overflow: 'hidden'
                }}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  style={{
                    width: '100%',
                    padding: '12px 14px',
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--text-main)',
                    fontWeight: 700,
                    fontSize: '0.85rem',
                    textAlign: 'left',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 10
                  }}
                >
                  <span>{item.q}</span>
                  {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
                {isOpen && (
                  <p style={{
                    margin: 0,
                    padding: '0 14px 12px',
                    fontSize: '0.82rem',
                    lineHeight: 1.6,
                    color: 'var(--text-muted)'
                  }}>
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {onOpenLegal && (
          <div style={{
            marginTop: 14,
            paddingTop: 12,
            borderTop: '1px solid var(--border-color)',
            fontSize: '0.78rem',
            color: 'var(--text-muted)',
            display: 'flex',
            flexWrap: 'wrap',
            gap: 8,
            alignItems: 'center'
          }}>
            <span>Veri gizliliği ve kullanım şartları hakkında detaylı bilgi için:</span>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--accent-green)',
                cursor: 'pointer',
                textDecoration: 'underline',
                padding: 0,
                fontSize: '0.78rem',
                fontWeight: 700
              }}
            >
              Kullanım Koşulları &amp; Künye
            </button>
          </div>
        )}
      </article>
    </section>
  );
}
