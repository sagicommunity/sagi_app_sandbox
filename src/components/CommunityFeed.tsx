import { Search, Users, X, ChevronDown } from 'lucide-react';
import { Link } from 'react-router';
import { useLanguage } from '../context/LanguageContext';
import { BusinessLogo } from './BusinessLogo';
import { CommunityModal } from './CommunityModal';
import { useState, useRef, useEffect } from 'react';
import sagiLogo from '../assets/sagi-logo.png';
import { useWallet } from '../context/WalletContext';
import { SagiPlusModal } from './SagiPlusModal';

const CITIES = ['Алматы', 'Астана', 'Шымкент', 'Актау', 'Атырау'];
const TAGS = ['Район', 'Компания', 'Технологии', 'Ритейл', 'Образование', 'Фитнес', 'Здоровье'];

const COMMUNITY_PHOTOS: Record<number, string> = {
  7:  'fc-ordabasy.jpg',
  8:  'kazatomprom.jpg',
  9:  'nurorda.jpg',
  10: 'alibekov.jpg',
  11: 'salauatty-astana.jpg',
  12: 'atameken-business.jpg',
  13: 'adilet-party.jpg',
  15: 'mangistaumunaigaz.jpg',
  16: 'tsho.jpg',
  17: 'olympic-committee.jpg',
  18: 'ypo.jpg',
  19: 'admin-president.jpg',
  20: 'sensata.png',
  21: 'svoy-dom.png',
  23: 'bazis.jpg',
  24: 'integra.jpg',
};

type CommunityType = 'restaurant' | 'cafe' | 'education' | 'spa' | 'retail' | 'office' | 'school' | 'district' | 'tech' | 'hotel' | 'fitness' | 'healthcare' | 'travel';

interface Community {
  id: number | string;
  name: string;
  type: CommunityType;
  members: number;
  businesses: number;
  description: string;
  instagram?: string;
  facebook?: string;
  telegram?: string;
  website?: string;
}

const FILTER_LABELS: Record<string, string> = {
  all:        'Все',
  district:   'Район',
  office:     'Компания',
  tech:       'Технологии',
  retail:     'Ритейл',
  education:  'Образование',
  fitness:    'Фитнес',
  healthcare: 'Здоровье',
};


export function CommunityFeed() {
  const { t } = useLanguage();
  const { openWallet } = useWallet();
  const [showSagiPlus, setShowSagiPlus] = useState(false);
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [activeCity, setActiveCity] = useState<string | null>(null);
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [cityOpen, setCityOpen] = useState(false);
  const [tagOpen, setTagOpen] = useState(false);
  const [selectedCommunity, setSelectedCommunity] = useState<Community | null>(null);
  const cityRef = useRef<HTMLDivElement>(null);
  const tagRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (cityRef.current && !cityRef.current.contains(e.target as Node)) setCityOpen(false);
      if (tagRef.current && !tagRef.current.contains(e.target as Node)) setTagOpen(false);
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const communities: Community[] = [
    { id: 19, name: 'Администрация Президента', type: 'office', members: 3290, businesses: 41, description: 'Администрация Президента Республики Казахстан.' },
    { id: 10, name: 'Alibekov', type: 'office', members: 560, businesses: 12, description: 'Сообщество Alibekov.' },
    { id: 12, name: 'Atameken Business', type: 'office', members: 6740, businesses: 112, description: 'НПП «Атамекен» — деловое сообщество предпринимателей.' },
    { id: 23, name: 'Bazis', type: 'office', members: 2080, businesses: 38, description: 'Строительная компания Bazis.' },
    { id: 4,  name: 'English Quarter', type: 'district', members: 480, businesses: 21, description: 'Жилой район в английском стиле — офферы для резидентов.' },
    { id: 'europecity', name: 'Europe City', type: 'district', members: 287, businesses: 6, description: 'Европейский жилой квартал — офферы для резидентов.' },
    { id: 5,  name: 'French Quarter', type: 'district', members: 390, businesses: 17, description: 'Элегантный квартал с французской архитектурой.' },
    { id: 'hani', name: 'hani', type: 'retail', members: 1840, businesses: 64, description: 'Бонусная экосистема hani — кэшбэк и офферы от партнёров.' },
    { id: 'highvill', name: 'Highvill Isim', type: 'district', members: 324, businesses: 4, description: 'Жилой комплекс Highvill Isim — офферы для жителей.' },
    { id: 24, name: 'Integra', type: 'office', members: 940, businesses: 14, description: 'Компания Integra.' },
    { id: 6,  name: 'Italian Quarter', type: 'district', members: 345, businesses: 14, description: 'Уютный квартал с итальянской атмосферой.' },
    { id: 8,  name: 'Казатомпром', type: 'office', members: 3850, businesses: 47, description: 'АО «НАК «Казатомпром» — национальная атомная компания.' },
    { id: 15, name: 'Мангистаумунайгаз', type: 'office', members: 2460, businesses: 31, description: 'Нефтегазодобывающая компания «Мангистаумунайгаз».' },
    { id: 2,  name: 'NexLab', type: 'tech', members: 320, businesses: 18, description: 'Технологическое сообщество стартапов и инноваций.' },
    { id: 9,  name: 'NurOrda', type: 'district', members: 2170, businesses: 33, description: 'Сообщество района NurOrda.' },
    { id: 17, name: 'Олимпийский комитет', type: 'fitness', members: 1870, businesses: 29, description: 'Национальный олимпийский комитет Республики Казахстан.' },
    { id: 13, name: 'Партия Әділет', type: 'office', members: 8930, businesses: 24, description: 'Политическая партия «Әділет».' },
    { id: 11, name: 'Салауатты Астана', type: 'healthcare', members: 4320, businesses: 58, description: 'Программа здорового образа жизни «Салауатты Астана».' },
    { id: 20, name: 'Sensata', type: 'tech', members: 780, businesses: 16, description: 'Sensata Technologies — технологическая компания.' },
    { id: 21, name: 'Свой Дом', type: 'district', members: 1650, businesses: 22, description: 'Жилой комплекс «Свой Дом».' },
    { id: 16, name: 'ТШО', type: 'office', members: 5120, businesses: 76, description: 'Тенгизшевройл — совместное нефтяное предприятие.' },
    { id: 3,  name: 'Vega Forum', type: 'district', members: 210, businesses: 27, description: 'Деловое сообщество выставочного района.' },
    { id: 1,  name: 'Vertex Club', type: 'office', members: 570, businesses: 42, description: 'Бизнес-клуб в сердце финансового квартала.', website: 'https://vertexclub.kz' },
    { id: 'vistaschool', name: 'Vista School', type: 'education', members: 540, businesses: 8, description: 'Частная школа Vista School — офферы и привилегии для семей учеников.' },
    { id: 18, name: 'YPO', type: 'office', members: 430, businesses: 85, description: 'Young Presidents\' Organization — международная организация руководителей.' },
    { id: 7,  name: 'ФК Ордабасы', type: 'office', members: 1240, businesses: 18, description: 'Профессиональный футбольный клуб «Ордабасы».' },
  ];

  const filtered = communities.filter(c => {
    const matchesFilter = activeFilter === 'all' || c.type === activeFilter;
    const q = search.toLowerCase().trim();
    const matchesSearch = !q || c.name.toLowerCase().includes(q) || c.description.toLowerCase().includes(q);
    return matchesFilter && matchesSearch;
  });

  function getCommunityLink(id: number | string): string {
    if (id === 'hani') return '/user/community/hani';
    if (id === 'highvill') return '/user/community/highvill';
    if (id === 'europecity') return '/user/community/europecity';
    if (id === 'vistaschool') return '/user/community/vistaschool';
    return `/user/community/${id}`;
  }

  function isLinkable(id: number | string): boolean {
    if (typeof id === 'string') return true;
    return id === 4 || id === 5 || id === 6 || id >= 7;
  }

  function CommunityLogo({ community }: { community: Community }) {
    const { id, name, type } = community;

    if (id === 'hani') return (
      <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 border border-border">
        <img src="/hani.jpeg" alt="hani" className="w-full h-full object-cover" />
      </div>
    );
    if (id === 'highvill') return (
      <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 border border-border">
        <img src="/highvill-isim.jpeg" alt="Highvill Isim" className="w-full h-full object-cover" />
      </div>
    );
    if (id === 'europecity') return (
      <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 border border-border">
        <img src="/europe_city.jpg" alt="Europe City" className="w-full h-full object-cover" />
      </div>
    );
    if (id === 'vistaschool') return (
      <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 border border-border">
        <img src="/vista-school.jpg" alt="Vista School" className="w-full h-full object-cover" />
      </div>
    );
    if (id === 4) return (
      <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 border border-border">
        <img src="/english-quarter.jpeg" alt={name} className="w-full h-full object-cover" />
      </div>
    );
    if (id === 5) return (
      <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 border border-border">
        <img src="/french-quarter.jpeg" alt={name} className="w-full h-full object-cover" />
      </div>
    );
    if (id === 6) return (
      <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 border border-border">
        <img src="/italian-quarter.jpeg" alt={name} className="w-full h-full object-cover" />
      </div>
    );
    if (id === 1) return (
      <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center flex-shrink-0 border border-border p-1.5">
        <svg viewBox="0 0 64 64" className="w-full h-full">
          <polygon points="32,4 56,18 56,46 32,60 8,46 8,18" fill="none" stroke="#00695C" strokeWidth="3.5"/>
          <polyline points="18,22 32,44 46,22" fill="none" stroke="#00695C" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    );
    if (id === 2) return (
      <div className="w-12 h-12 rounded-xl flex-shrink-0 overflow-hidden border border-border">
        <svg viewBox="0 0 64 64" className="w-full h-full">
          <rect width="64" height="64" fill="#0F172A"/>
          <polygon points="32,5 56,18.5 56,45.5 32,59 8,45.5 8,18.5" fill="none" stroke="#3B82F6" strokeWidth="2" opacity="0.5"/>
          <line x1="20" y1="18" x2="20" y2="46" stroke="#3B82F6" strokeWidth="3.5" strokeLinecap="round"/>
          <line x1="44" y1="18" x2="44" y2="46" stroke="#3B82F6" strokeWidth="3.5" strokeLinecap="round"/>
          <line x1="20" y1="18" x2="44" y2="46" stroke="#3B82F6" strokeWidth="3.5" strokeLinecap="round"/>
        </svg>
      </div>
    );
    if (id === 3) return (
      <div className="w-12 h-12 rounded-xl flex-shrink-0 overflow-hidden border border-border">
        <svg viewBox="0 0 64 64" className="w-full h-full">
          <rect width="64" height="64" fill="#0D1B2A"/>
          <polygon points="32,7 36.5,27.5 57,32 36.5,36.5 32,57 27.5,36.5 7,32 27.5,27.5" fill="white" opacity="0.92"/>
          <circle cx="32" cy="32" r="5" fill="#60A5FA"/>
        </svg>
      </div>
    );
    if (typeof id === 'number' && COMMUNITY_PHOTOS[id]) return (
      <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 border border-border">
        <img src={`/${COMMUNITY_PHOTOS[id]}`} alt={name} className="w-full h-full object-cover" />
      </div>
    );
    return <BusinessLogo name={name} type={type} size="md" onClick={() => {}} />;
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Hero */}
      <div className="bg-card border-b border-border">
        <div className="max-w-5xl mx-auto px-4 pt-6 pb-8">
          {/* Logo row */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2">
              <img src={sagiLogo} alt="Sagi Logo" className="w-8 h-8 rounded-xl" />
              <span className="text-sm font-semibold text-foreground">{t('sagiCommunity')}</span>
            </div>
            <button
              onClick={() => setShowSagiPlus(true)}
              className="px-4 py-1.5 rounded-xl bg-[#10b981] text-white text-sm font-semibold"
            >
              Sagi+
            </button>
          </div>

          {/* Title */}
          <div className="text-center mb-6">
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-3">
              {t('heroTitle')}
            </h1>
            <p className="text-muted-foreground text-sm sm:text-base max-w-md mx-auto">
              {t('heroSubtitle')}
            </p>
          </div>

          {/* Search + dropdowns */}
          <div className="flex flex-col sm:flex-row items-stretch gap-2 max-w-3xl mx-auto">
            {/* Search input */}
            <div className="flex items-center gap-2 flex-1 bg-background border border-border rounded-xl px-3 py-2.5">
              <Search className="w-4 h-4 text-muted-foreground shrink-0" />
              <input
                type="text"
                placeholder={t('searchCommunities')}
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none w-full"
              />
              {search && (
                <button onClick={() => setSearch('')} className="text-muted-foreground shrink-0">
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* City dropdown */}
            <div ref={cityRef} className="relative">
              <button
                onClick={() => { setCityOpen(v => !v); setTagOpen(false); }}
                className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl border text-sm font-medium transition-all whitespace-nowrap w-full sm:w-auto justify-between sm:justify-start ${
                  activeCity
                    ? 'border-[#10b981] text-[#10b981] bg-[#10b981]/10'
                    : 'border-border text-muted-foreground bg-background hover:border-[#10b981]/50'
                }`}
              >
                {activeCity ?? t('cityFilter')}
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${cityOpen ? 'rotate-180' : ''}`} />
              </button>
              {cityOpen && (
                <div className="absolute top-full mt-1 left-0 z-50 bg-card border border-border rounded-xl shadow-lg py-1 min-w-[140px]">
                  <button
                    onClick={() => { setActiveCity(null); setCityOpen(false); }}
                    className={`w-full text-left px-4 py-2 text-sm hover:bg-muted transition-colors ${!activeCity ? 'text-[#10b981] font-semibold' : 'text-foreground'}`}
                  >
                    {t('allCities')}
                  </button>
                  {CITIES.map(city => (
                    <button
                      key={city}
                      onClick={() => { setActiveCity(city); setCityOpen(false); }}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-muted transition-colors ${activeCity === city ? 'text-[#10b981] font-semibold' : 'text-foreground'}`}
                    >
                      {city}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Tag dropdown */}
            <div ref={tagRef} className="relative">
              <button
                onClick={() => { setTagOpen(v => !v); setCityOpen(false); }}
                className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl border text-sm font-medium transition-all whitespace-nowrap w-full sm:w-auto justify-between sm:justify-start ${
                  activeTag
                    ? 'border-[#10b981] text-[#10b981] bg-[#10b981]/10'
                    : 'border-border text-muted-foreground bg-background hover:border-[#10b981]/50'
                }`}
              >
                {activeTag ?? t('tagsFilter')}
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${tagOpen ? 'rotate-180' : ''}`} />
              </button>
              {tagOpen && (
                <div className="absolute top-full mt-1 left-0 z-50 bg-card border border-border rounded-xl shadow-lg py-1 min-w-[160px]">
                  <button
                    onClick={() => { setActiveTag(null); setActiveFilter('all'); setTagOpen(false); }}
                    className={`w-full text-left px-4 py-2 text-sm hover:bg-muted transition-colors ${!activeTag ? 'text-[#10b981] font-semibold' : 'text-foreground'}`}
                  >
                    {t('allTags')}
                  </button>
                  {TAGS.map(tag => (
                    <button
                      key={tag}
                      onClick={() => {
                        setActiveTag(tag);
                        const key = Object.entries(FILTER_LABELS).find(([, v]) => v === tag)?.[0] ?? 'all';
                        setActiveFilter(key);
                        setTagOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-muted transition-colors ${activeTag === tag ? 'text-[#10b981] font-semibold' : 'text-foreground'}`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-4">
        {/* Result count */}
        <p className="text-xs text-muted-foreground mb-3">
          {filtered.length} {filtered.length === 1 ? t('communityCount') : t('communitiesCountLabel')}
        </p>

        {/* Community cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filtered.length === 0 && (
            <div className="col-span-full text-center py-16 text-muted-foreground text-sm">{t('nothingFound')}</div>
          )}

          {filtered.map(community => {
            const linkable = isLinkable(community.id);
            const href = getCommunityLink(community.id);

            const cardContent = (
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <CommunityLogo community={community} />
                  <div className="min-w-0">
                    <h3 className="font-semibold text-sm text-foreground leading-tight truncate">{community.name}</h3>
                    <span className="inline-block mt-0.5 text-[10px] px-2 py-0.5 rounded-full border border-border text-muted-foreground capitalize">
                      {FILTER_LABELS[community.type] ?? community.type}
                    </span>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground line-clamp-3 leading-relaxed">
                  {community.description}
                </p>
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                    <Users className="w-3 h-3" />
                    {community.members.toLocaleString()} {t('members')}
                  </span>
                  <span className="text-[11px] text-muted-foreground">
                    {community.businesses} {t('businesses')}
                  </span>
                </div>
              </div>
            );

            if (linkable) {
              return (
                <Link
                  key={community.id}
                  to={href}
                  className="block bg-card border border-border rounded-2xl p-4 hover:border-[#10b981]/60 active:scale-[0.98] transition-all"
                >
                  {cardContent}
                </Link>
              );
            }

            return (
              <button
                key={community.id}
                onClick={() => setSelectedCommunity(community)}
                className="w-full text-left bg-card border border-border rounded-2xl p-4 hover:border-[#10b981]/60 active:scale-[0.98] transition-all"
              >
                {cardContent}
              </button>
            );
          })}
        </div>

        {/* Join new community */}
        <Link
          to="/user/join-community"
          className="flex items-center justify-center gap-2 w-full py-3 mt-4 bg-input-background rounded-2xl text-sm text-muted-foreground hover:text-foreground border border-transparent hover:border-[#10b981]/30 transition-colors"
        >
          <Search className="w-4 h-4" />
          {t('showMoreCommunities')}
        </Link>

        {/* Offers shortcut */}
        <button
          onClick={() => openWallet('community')}
          className="flex items-center justify-center gap-2 w-full py-3 mt-2 rounded-2xl text-sm text-[#10b981] font-medium hover:bg-[#10b981]/5 transition-colors"
        >
          {t('showAllOffers')} →
        </button>
      </div>

      {selectedCommunity && (
        <CommunityModal
          community={selectedCommunity}
          onClose={() => setSelectedCommunity(null)}
        />
      )}

      {showSagiPlus && (
        <SagiPlusModal onClose={() => setShowSagiPlus(false)} />
      )}
    </div>
  );
}
