import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home as HomeIcon, 
  ShoppingBag, 
  LayoutGrid, 
  User, 
  ArrowLeft, 
  Share2, 
  Star, 
  Heart, 
  ShoppingCart, 
  ChevronRight,
  Trash2,
  Plus,
  Minus,
  Search,
  Bell,
  Plane,
  Settings,
  History,
  MapPin,
  CreditCard,
  LogOut,
  FileText,
  Send,
  CheckCircle2,
  Sparkles,
  Calendar as CalendarIcon,
  Clock,
  Antenna,
  Camera,
  ChevronLeft,
  Sprout,
  Film,
  Construction,
  GraduationCap,
  Play,
  Download,
  Video as VideoIcon
} from 'lucide-react';
import { cn } from './utils';
import { Screen, Product, Service, CartItem, Booking, Order, Video } from './types';
import { PRODUCTS, SERVICES, MOCK_BOOKINGS, MOCK_ORDERS, MOCK_VIDEOS } from './constants';
import { generateQuoteEstimate } from './services/geminiService';

// --- Components ---

const BottomNav = ({ currentScreen, onNavigate }: { currentScreen: Screen, onNavigate: (s: Screen) => void }) => {
  const tabs = [
    { id: 'home', label: 'Início', icon: HomeIcon },
    { id: 'store', label: 'Loja', icon: ShoppingBag },
    { id: 'videos', label: 'Filmagens', icon: VideoIcon },
    { id: 'service-selection', label: 'Serviços', icon: LayoutGrid },
    { id: 'profile', label: 'Perfil', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-background-dark/95 backdrop-blur-lg border-t border-slate-800 px-4 pb-6 pt-2 flex justify-around">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onNavigate(tab.id as Screen)}
          className={cn(
            "flex flex-col items-center gap-1 transition-colors",
            currentScreen === tab.id ? "text-primary" : "text-slate-500 dark:text-slate-400"
          )}
        >
          <tab.icon size={24} fill={currentScreen === tab.id ? "currentColor" : "none"} />
          <span className="text-[10px] font-medium">{tab.label}</span>
        </button>
      ))}
    </nav>
  );
};

// --- Screens ---

interface HomeScreenProps {
  onProductClick: (p: Product) => void;
  onServiceClick: (s: Service) => void;
  onNavigate: (s: Screen) => void;
  cartCount: number;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ onProductClick, onServiceClick, onNavigate, cartCount }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="pb-24"
    >
      <header className="sticky top-0 z-50 bg-background-dark/80 backdrop-blur-md px-4 py-3 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Plane className="text-primary" size={28} />
            <h1 className="text-xl font-bold tracking-tight">Minas Drones</h1>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => onNavigate('notifications')}
              className="p-2 rounded-full bg-slate-800 text-slate-300 hover:bg-slate-700 transition-colors relative"
            >
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 bg-primary size-2 rounded-full border border-background-dark"></span>
            </button>
            <button 
              onClick={() => onNavigate('cart')}
              className="p-2 rounded-full bg-slate-800 text-slate-300 relative hover:bg-slate-700 transition-colors"
            >
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 bg-primary text-[10px] text-white font-bold px-1.5 rounded-full min-w-[18px] h-[18px] flex items-center justify-center border-2 border-background-dark">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
        <div className="relative flex items-center w-full">
          <Search className="absolute left-3 text-slate-500 dark:text-slate-400" size={18} />
          <input 
            className="w-full h-11 pl-10 pr-4 rounded-xl border-none bg-slate-200 dark:bg-slate-800 focus:ring-2 focus:ring-primary text-sm transition-all outline-none" 
            placeholder="Pesquisar drones ou serviços..." 
            type="text"
          />
        </div>
      </header>

      <section className="px-4 py-2">
        <div className="relative h-48 rounded-2xl overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-r from-background-dark/80 to-transparent z-10"></div>
          <img 
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQVo6XNag_1wjnzrnq90h45V_oGh_uY_g_EwLaMkP4K_rRkAEITy4jPSziEuKP9N9-eAvJj5mlL_WFbzTIhkcnSg6gNsSJqGxlM4WeuP_Pz1WFT1kyIXs5XQxEShsGQsMz3nxlr4T6eIyYKap_7I1iQoAp5e1tAUdrsl3vz4s2OEwCP7pBWZLnZf45MLvzI68vEhk1tlbSdZD5ST_o1v3PaL5ChSJcMLSXqHw-_-Xu_JNwGbWSIZ42RmbBiPubI1NhEZnLEaRRLg" 
            alt="Hero"
            referrerPolicy="no-referrer"
          />
          <div className="relative z-20 h-full flex flex-col justify-center px-6 max-w-[70%]">
            <h2 className="text-white text-2xl font-bold leading-tight mb-2">Explore novos horizontes com a Minas Drones</h2>
            <button className="bg-primary hover:bg-primary/90 text-white text-xs font-bold py-2 px-4 rounded-lg w-fit transition-colors">
              Ver Ofertas
            </button>
          </div>
        </div>
      </section>

      <section className="py-4">
        <h3 className="px-4 text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">Categorias</h3>
        <div className="flex gap-3 px-4 overflow-x-auto no-scrollbar">
          {[
            { label: 'Drones', icon: Plane, color: 'text-primary bg-primary/10', screen: 'store' as Screen },
            { label: 'Acessórios', icon: Settings, color: 'text-slate-600 bg-slate-200 dark:bg-slate-800', screen: 'store' as Screen },
            { label: 'Serviços', icon: LayoutGrid, color: 'text-slate-600 bg-slate-200 dark:bg-slate-800', screen: 'service-selection' as Screen },
            { label: 'Filmagem', icon: Camera, color: 'text-slate-600 bg-slate-200 dark:bg-slate-800', screen: 'videos' as Screen },
          ].map((cat, i) => (
            <div 
              key={i} 
              className="flex-shrink-0 flex flex-col items-center gap-2 cursor-pointer group"
              onClick={() => onNavigate(cat.screen)}
            >
              <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center transition-all group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-primary/10", cat.color)}>
                <cat.icon size={30} />
              </div>
              <span className="text-xs font-medium">{cat.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="py-4">
        <div className="flex items-center justify-between px-4 mb-4">
          <h3 className="text-lg font-bold">Drones em Destaque</h3>
          <button className="text-primary text-sm font-medium">Ver todos</button>
        </div>
        <div className="flex gap-4 px-4 overflow-x-auto no-scrollbar">
          {PRODUCTS.map((product) => (
            <div 
              key={product.id} 
              onClick={() => onProductClick(product)}
              className="flex-shrink-0 w-64 bg-slate-900 rounded-2xl p-3 border border-slate-800 cursor-pointer"
            >
              <div className="relative h-40 rounded-xl overflow-hidden mb-3 bg-slate-900 dark:bg-slate-800 flex items-center justify-center">
                <img className="w-full h-full object-contain p-2" src={product.image} alt={product.name} referrerPolicy="no-referrer" />
                <button className="absolute top-2 right-2 p-1.5 rounded-full bg-slate-900/80 dark:bg-slate-700/80 backdrop-blur-sm">
                  <Heart size={16} className="text-slate-600 dark:text-slate-300" />
                </button>
              </div>
              <h4 className="font-bold text-sm mb-1 line-clamp-1">{product.name}</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">Combo Fly More + RC Pro</p>
              <div className="flex items-center justify-between">
                <span className="text-primary font-bold">R$ {product.price.toLocaleString('pt-BR')}</span>
                <button className="bg-primary p-2 rounded-lg text-white">
                  <ShoppingCart size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-4 px-4">
        <h3 className="text-lg font-bold mb-4">Serviços Especializados</h3>
        <div className="grid grid-cols-1 gap-4">
          {SERVICES.slice(0, 2).map((service) => (
            <div 
              key={service.id} 
              onClick={() => onServiceClick(service)}
              className="flex bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 cursor-pointer"
            >
              <div className="w-1/3 relative">
                <img className="absolute inset-0 w-full h-full object-cover" src={service.image} alt={service.name} referrerPolicy="no-referrer" />
              </div>
              <div className="w-2/3 p-4">
                <div className="flex items-center gap-1 mb-1">
                  {service.id === 's1' ? <Sprout className="text-primary" size={14} /> : <Film className="text-primary" size={14} />}
                  <span className="text-[10px] font-bold text-primary uppercase tracking-tighter">{service.category}</span>
                </div>
                <h4 className="font-bold text-base mb-1">{service.name}</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-3 line-clamp-2">{service.description}</p>
                <button className="w-full py-2 bg-slate-800 text-slate-100 text-xs font-bold rounded-lg hover:bg-primary hover:text-white transition-all">
                  Solicitar Orçamento
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </motion.div>
  );
};

interface StoreScreenProps {
  onProductClick: (p: Product) => void;
  onNavigate: (s: Screen) => void;
  cartCount: number;
}

const StoreScreen: React.FC<StoreScreenProps> = ({ onProductClick, onNavigate, cartCount }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');

  const categories = ['Todos', 'Drones', 'Drones FPV', 'Acessórios'];

  const filteredProducts = PRODUCTS.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'Todos' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="pb-24 min-h-screen bg-background-dark"
    >
      <header className="sticky top-0 z-50 bg-background-dark/80 backdrop-blur-md px-4 py-3 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold tracking-tight">Loja Minas Drones</h1>
          <div className="flex gap-2">
            <button 
              onClick={() => onNavigate('cart')}
              className="p-2 rounded-full bg-slate-800 text-slate-300 relative hover:bg-slate-700 transition-colors"
            >
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 bg-primary text-[10px] text-white font-bold px-1.5 rounded-full min-w-[18px] h-[18px] flex items-center justify-center border-2 border-background-dark">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
        <div className="relative flex items-center w-full">
          <Search className="absolute left-3 text-slate-500 dark:text-slate-400" size={18} />
          <input 
            className="w-full h-11 pl-10 pr-4 rounded-xl border-none bg-slate-800 focus:ring-2 focus:ring-primary text-sm transition-all outline-none" 
            placeholder="O que você está procurando?" 
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </header>

      <div className="px-4 py-4 overflow-x-auto no-scrollbar flex gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={cn(
              "px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap",
              selectedCategory === cat 
                ? "bg-primary text-white" 
                : "bg-slate-800 text-slate-400 hover:bg-slate-700"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="px-4 grid grid-cols-2 gap-4">
        {filteredProducts.map((product) => (
          <div 
            key={product.id} 
            className="bg-slate-900/50 border border-slate-800 rounded-2xl overflow-hidden flex flex-col group cursor-pointer"
            onClick={() => onProductClick(product)}
          >
            <div className="aspect-square relative overflow-hidden">
              <img 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                src={product.image} 
                alt={product.name}
                referrerPolicy="no-referrer"
              />
              <button className="absolute top-2 right-2 p-1.5 bg-black/20 backdrop-blur-md rounded-full text-white hover:bg-primary transition-colors">
                <Heart size={16} />
              </button>
            </div>
            <div className="p-3 flex flex-col flex-1">
              <div className="flex items-center gap-1 mb-1">
                <Star className="text-yellow-500 fill-yellow-500" size={10} />
                <span className="text-[10px] text-slate-400">{product.rating} ({product.reviews})</span>
              </div>
              <h4 className="font-bold text-sm mb-1 line-clamp-1">{product.name}</h4>
              <p className="text-[10px] text-slate-500 mb-2">{product.category}</p>
              <div className="mt-auto flex items-center justify-between">
                <span className="text-primary font-bold text-sm">R$ {product.price.toLocaleString('pt-BR')}</span>
                <button className="p-1.5 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
                  <Plus size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 px-10 text-center">
          <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mb-4">
            <Search size={32} className="text-slate-600" />
          </div>
          <h3 className="text-lg font-bold mb-2">Nenhum produto encontrado</h3>
          <p className="text-slate-500 text-sm">Tente ajustar sua pesquisa ou categoria para encontrar o que procura.</p>
        </div>
      )}
    </motion.div>
  );
};

interface VideosScreenProps {
  onVideoClick: (v: Video) => void;
  onNavigate: (s: Screen) => void;
  cartCount: number;
}

const VideosScreen: React.FC<VideosScreenProps> = ({ onVideoClick, onNavigate, cartCount }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="pb-24 min-h-screen bg-background-dark"
    >
      <header className="px-4 pt-6 pb-4 sticky top-0 bg-background-dark/80 backdrop-blur-md z-30 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Minhas Filmagens</h1>
          <p className="text-slate-500 text-sm">Galeria de projetos realizados</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => onNavigate('cart')}
            className="p-2 rounded-full bg-slate-800 text-slate-300 relative hover:bg-slate-700 transition-colors"
          >
            <ShoppingCart size={20} />
            {cartCount > 0 && (
              <span className="absolute top-1 right-1 bg-primary text-[10px] text-white font-bold px-1.5 rounded-full min-w-[18px] h-[18px] flex items-center justify-center border-2 border-background-dark">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </header>

      <div className="px-4 space-y-6">
        {MOCK_VIDEOS.map((video) => (
          <div 
            key={video.id} 
            className="bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 group cursor-pointer"
            onClick={() => onVideoClick(video)}
          >
            <div className="relative aspect-video">
              <img 
                src={video.thumbnail} 
                alt={video.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="size-14 bg-primary rounded-full flex items-center justify-center text-white shadow-xl">
                  <Play size={24} fill="currentColor" />
                </div>
              </div>
              <div className="absolute bottom-2 right-2 bg-black/60 backdrop-blur-md text-white text-[10px] font-bold px-2 py-1 rounded-md">
                {video.duration}
              </div>
              <div className="absolute top-2 left-2 bg-primary text-white text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-wider">
                {video.category}
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-bold text-base mb-1 line-clamp-1">{video.title}</h3>
              <div className="flex items-center justify-between text-slate-500 text-xs">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1"><CalendarIcon size={12} /> {video.date}</span>
                  <span className="flex items-center gap-1"><MapPin size={12} /> {video.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-1.5 hover:bg-slate-800 rounded-full transition-colors" onClick={(e) => { e.stopPropagation(); }}><Share2 size={14} /></button>
                  <button className="p-1.5 hover:bg-slate-800 rounded-full transition-colors" onClick={(e) => { e.stopPropagation(); }}><Download size={14} /></button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

interface VideoPlayerScreenProps {
  video: Video;
  onBack: () => void;
}

const VideoPlayerScreen: React.FC<VideoPlayerScreenProps> = ({ video, onBack }) => {
  return (
    <motion.div 
      initial={{ x: '100%' }} 
      animate={{ x: 0 }} 
      exit={{ x: '100%' }}
      className="fixed inset-0 z-[60] bg-background-dark flex flex-col"
    >
      <header className="px-4 py-4 flex items-center justify-between">
        <button onClick={onBack} className="flex size-10 items-center justify-center rounded-full hover:bg-slate-800 transition-colors">
          <ChevronLeft size={24} />
        </button>
        <h2 className="font-bold text-lg">Reproduzindo</h2>
        <button className="flex size-10 items-center justify-center rounded-full hover:bg-slate-800 transition-colors">
          <Share2 size={20} />
        </button>
      </header>

      <main className="flex-1 flex flex-col">
        <div className="w-full aspect-video bg-black relative flex items-center justify-center">
          <video 
            src={video.url} 
            controls 
            autoPlay 
            className="w-full h-full"
            poster={video.thumbnail}
          />
        </div>

        <div className="p-6">
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-primary/20 text-primary text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-wider">
              {video.category}
            </span>
            <span className="text-slate-500 text-xs">{video.date}</span>
          </div>
          <h1 className="text-2xl font-bold mb-4">{video.title}</h1>
          
          <div className="flex items-center gap-4 mb-8">
            <div className="flex items-center gap-2 text-slate-400 text-sm">
              <MapPin size={16} />
              <span>{video.location}</span>
            </div>
            <div className="flex items-center gap-2 text-slate-400 text-sm">
              <Clock size={16} />
              <span>{video.duration}</span>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-bold text-lg">Sobre este projeto</h3>
            <p className="text-slate-400 leading-relaxed">
              Este vídeo foi capturado utilizando o DJI Mavic 3 Pro Cine, garantindo a melhor qualidade de imagem e estabilização para o projeto de {video.title.toLowerCase()}.
            </p>
          </div>
        </div>

        <div className="p-6 mt-auto">
          <button className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-primary/20 transition-all">
            <Download size={20} />
            Baixar em Alta Resolução
          </button>
        </div>
      </main>
    </motion.div>
  );
};

interface ProductDetailsScreenProps {
  product: Product;
  onBack: () => void;
  onAddToCart: (p: Product) => void;
}

const ProductDetailsScreen: React.FC<ProductDetailsScreenProps> = ({ product, onBack, onAddToCart }) => {
  return (
    <motion.div 
      initial={{ x: '100%' }} 
      animate={{ x: 0 }} 
      exit={{ x: '100%' }}
      className="fixed inset-0 z-[60] bg-background-dark overflow-y-auto pb-32"
    >
      <header className="sticky top-0 z-50 flex items-center bg-background-dark/80 backdrop-blur-md p-4 justify-between border-b border-slate-800">
        <button onClick={onBack} className="flex size-10 items-center justify-center rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors">
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-lg font-bold flex-1 text-center">Product Details</h2>
        <button className="flex size-10 items-center justify-center rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors">
          <Share2 size={24} />
        </button>
      </header>

      <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
        <img className="w-full h-full object-cover" src={product.image} alt={product.name} referrerPolicy="no-referrer" />
        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
          <div className="size-2 rounded-full bg-primary"></div>
          <div className="size-2 rounded-full bg-slate-400/50"></div>
          <div className="size-2 rounded-full bg-slate-400/50"></div>
        </div>
      </div>

      <section className="px-4 pt-6">
        <div className="flex justify-between items-start">
          <div>
            <span className="text-primary text-sm font-semibold tracking-wider uppercase">Minas Drones Exclusive</span>
            <h1 className="text-3xl font-bold leading-tight mt-1">{product.name}</h1>
          </div>
          <button className="flex size-10 items-center justify-center rounded-full bg-slate-200 dark:bg-slate-800">
            <Heart className="text-primary" size={24} />
          </button>
        </div>
        <div className="flex items-center gap-2 mt-4">
          <div className="flex text-amber-400">
            {[...Array(5)].map((_, i) => <Star key={i} size={16} fill={i < 4 ? "currentColor" : "none"} />)}
          </div>
          <span className="text-slate-500 text-sm">({product.reviews} reviews)</span>
        </div>
        <p className="text-primary text-2xl font-bold mt-4">R$ {product.price.toLocaleString('pt-BR')}</p>
        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Ou em até 12x de R$ {(product.price / 12).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
      </section>

      <section className="px-4 mt-8 grid grid-cols-3 gap-4">
        {[
          { label: 'Flight Time', value: product.specs.flightTime, icon: Clock },
          { label: 'Resolution', value: product.specs.resolution, icon: Camera },
          { label: 'Max Range', value: product.specs.maxRange, icon: Antenna },
        ].map((spec, i) => (
          <div key={i} className="bg-slate-800/50 p-4 rounded-xl flex flex-col items-center text-center">
            <spec.icon className="text-primary mb-2" size={20} />
            <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase">{spec.label}</span>
            <span className="text-sm font-bold">{spec.value}</span>
          </div>
        ))}
      </section>

      <section className="px-4 mt-8">
        <h3 className="text-lg font-bold mb-3">Description</h3>
        <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm">
          {product.description}
        </p>
      </section>

      <section className="px-4 mt-8">
        <h3 className="text-lg font-bold mb-4">Technical Specifications</h3>
        <div className="space-y-3">
          {[
            { label: 'Takeoff Weight', value: product.specs.weight },
            { label: 'Sensor', value: product.specs.sensor },
            { label: 'Internal Storage', value: product.specs.storage },
            { label: 'Max Speed', value: product.specs.maxSpeed },
          ].map((spec, i) => (
            <div key={i} className="flex justify-between py-2 border-b border-slate-800">
              <span className="text-slate-500 dark:text-slate-400 text-sm">{spec.label}</span>
              <span className="font-medium text-sm">{spec.value}</span>
            </div>
          ))}
        </div>
      </section>

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-background-dark/90 backdrop-blur-lg border-t border-slate-800 z-[70]">
        <div className="flex gap-4">
          <button 
            onClick={() => onAddToCart(product)}
            className="flex-1 h-14 bg-primary/10 dark:bg-primary/20 text-primary font-bold rounded-xl border-2 border-primary/20 flex items-center justify-center gap-2"
          >
            <ShoppingCart size={20} />
            Add to Cart
          </button>
          <button className="flex-[1.5] h-14 bg-primary text-white font-bold rounded-xl flex items-center justify-center shadow-lg shadow-primary/30">
            Buy Now
          </button>
        </div>
      </div>
    </motion.div>
  );
};

interface CartScreenProps {
  items: CartItem[];
  onBack: () => void;
  onUpdateQuantity: (id: string, q: number) => void;
  onRemove: (id: string) => void;
  onCheckout: () => void;
}

const CartScreen: React.FC<CartScreenProps> = ({ items, onBack, onUpdateQuantity, onRemove, onCheckout }) => {
  const subtotal = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="pb-40 min-h-screen bg-background-dark"
    >
      <header className="sticky top-0 z-50 bg-background-dark/80 backdrop-blur-md border-b border-slate-800">
        <div className="flex items-center p-4 justify-between">
          <button onClick={onBack} className="flex size-10 items-center justify-center rounded-full hover:bg-slate-800 transition-colors">
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-lg font-bold flex-1 text-center pr-10">Carrinho</h1>
        </div>
      </header>

      <div className="p-4 space-y-6">
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-slate-500">
            <ShoppingBag size={64} className="mb-4 opacity-20" />
            <p>Seu carrinho está vazio</p>
          </div>
        ) : (
          items.map((item) => (
            <div key={item.product.id} className="flex gap-4 items-center p-3 rounded-xl bg-slate-900/50 border border-slate-800">
              <div className="shrink-0">
                <div className="w-20 h-20 bg-center bg-no-repeat bg-cover rounded-lg" style={{ backgroundImage: `url(${item.product.image})` }}></div>
              </div>
              <div className="flex flex-1 flex-col gap-1">
                <div className="flex justify-between items-start">
                  <h3 className="text-base font-semibold leading-tight">{item.product.name}</h3>
                  <button onClick={() => onRemove(item.product.id)} className="text-slate-400 hover:text-red-500">
                    <Trash2 size={18} />
                  </button>
                </div>
                <p className="text-slate-500 dark:text-slate-400 text-xs">Combo Fly More + RC Pro</p>
                <div className="flex justify-between items-center mt-2">
                  <p className="text-primary font-bold">R$ {item.product.price.toLocaleString('pt-BR')}</p>
                  <div className="flex items-center gap-3 bg-slate-900 dark:bg-slate-800 rounded-full px-2 py-1 border border-slate-700">
                    <button 
                      onClick={() => onUpdateQuantity(item.product.id, Math.max(1, item.quantity - 1))}
                      className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="text-sm font-medium w-4 text-center">{item.quantity}</span>
                    <button 
                      onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                      className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {items.length > 0 && (
        <>
          <div className="px-4 py-6">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Cupom de Desconto</label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-10 pr-4 py-3 text-sm focus:ring-primary focus:border-primary transition-all uppercase tracking-wider" placeholder="Digite seu código" type="text"/>
                </div>
                <button className="bg-primary/20 text-primary font-bold px-6 py-3 rounded-lg hover:bg-primary/30 transition-colors text-sm">Aplicar</button>
              </div>
            </div>
          </div>

          <div className="px-4 py-6 border-t border-slate-800 space-y-3">
            <div className="flex justify-between text-slate-600 dark:text-slate-400">
              <span className="text-sm">Subtotal</span>
              <span className="text-sm font-medium">R$ {subtotal.toLocaleString('pt-BR')}</span>
            </div>
            <div className="flex justify-between text-slate-600 dark:text-slate-400">
              <span className="text-sm">Frete</span>
              <span className="text-sm font-medium text-green-500">Grátis</span>
            </div>
            <div className="pt-3 flex justify-between items-center">
              <span className="text-lg font-bold">Total</span>
              <span className="text-xl font-bold text-primary">R$ {subtotal.toLocaleString('pt-BR')}</span>
            </div>
          </div>

          <div className="fixed bottom-[72px] left-0 right-0 bg-background-dark border-t border-slate-800 px-4 py-4 z-40">
            <button 
              onClick={onCheckout}
              className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-primary/20 transition-all active:scale-[0.98]"
            >
              Finalizar Compra
              <ChevronRight size={20} />
            </button>
          </div>
        </>
      )}
    </motion.div>
  );
};

interface ProfileScreenProps {
  onNavigate: (s: Screen) => void;
}

const ProfileScreen: React.FC<ProfileScreenProps> = ({ onNavigate }) => {
  const menuItems = [
    { section: 'GESTÃO DE VÔOS', items: [
      { label: 'Meus Agendamentos', icon: CalendarIcon, screen: 'my-bookings' },
      { label: 'Meus Drones', icon: Plane, screen: 'home' },
    ]},
    { section: 'CONTA & PAGAMENTOS', items: [
      { label: 'Histórico de Compras', icon: History, screen: 'order-details' },
      { label: 'Endereços Salvos', icon: MapPin, screen: 'home' },
      { label: 'Métodos de Pagamento', icon: CreditCard, screen: 'home' },
    ]},
    { section: 'PREFERÊNCIAS', items: [
      { label: 'Configurações do App', icon: Settings, screen: 'home' },
    ]},
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="pb-24 min-h-screen bg-background-dark"
    >
      <header className="flex items-center p-4 justify-between">
        <button onClick={() => onNavigate('home')} className="flex size-10 items-center justify-center rounded-full hover:bg-slate-800 transition-colors">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-lg font-bold">Perfil</h1>
        <button className="flex size-10 items-center justify-center rounded-full hover:bg-slate-800 transition-colors">
          <Settings size={24} />
        </button>
      </header>

      <div className="flex flex-col items-center py-8">
        <div className="relative">
          <div className="size-32 rounded-full border-4 border-primary p-1">
            <img 
              className="w-full h-full rounded-full object-cover" 
              src="https://picsum.photos/seed/joao/200" 
              alt="Profile" 
              referrerPolicy="no-referrer"
            />
          </div>
          <button className="absolute bottom-0 right-0 bg-primary text-white p-2 rounded-full shadow-lg">
            <Camera size={16} />
          </button>
        </div>
        <h2 className="text-2xl font-bold mt-4">João Silva</h2>
        <span className="bg-primary/10 text-primary text-[10px] font-bold px-3 py-1 rounded-full mt-2 uppercase tracking-wider">Operador Elite</span>
        <p className="text-slate-500 text-xs mt-2">Membro desde Março de 2023</p>
      </div>

      <div className="px-4 space-y-8">
        {menuItems.map((section, i) => (
          <div key={i} className="space-y-3">
            <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-2">{section.section}</h3>
            <div className="space-y-2">
              {section.items.map((item, j) => (
                <button 
                  key={j} 
                  onClick={() => onNavigate(item.screen as Screen)}
                  className="w-full flex items-center gap-4 p-4 bg-slate-900/50 border border-slate-800 rounded-xl hover:border-primary/30 transition-colors"
                >
                  <div className="bg-primary/10 text-primary p-2 rounded-lg">
                    <item.icon size={20} />
                  </div>
                  <span className="flex-1 text-left font-medium">{item.label}</span>
                  <ChevronRight size={18} className="text-slate-400" />
                </button>
              ))}
            </div>
          </div>
        ))}

        <button className="w-full flex items-center justify-center gap-2 p-4 text-red-500 font-bold bg-red-500/10 rounded-xl border border-red-500/20 mt-4">
          <LogOut size={20} />
          Encerrar Sessão
        </button>

        <p className="text-center text-[10px] text-slate-500 pb-8">Minas Drones v2.4.0 • 2024</p>
      </div>
    </motion.div>
  );
};

interface ServiceSelectionScreenProps {
  onBack: () => void;
  onSelect: (s: Service) => void;
}

const ServiceSelectionScreen: React.FC<ServiceSelectionScreenProps> = ({ onBack, onSelect }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="pb-24 min-h-screen bg-background-dark"
    >
      <header className="sticky top-0 z-50 bg-background-dark/80 backdrop-blur-md border-b border-slate-800">
        <div className="flex items-center p-4 justify-between max-w-2xl mx-auto w-full">
          <button onClick={onBack} className="text-slate-100 p-2 hover:bg-slate-800 rounded-full transition-colors">
            <ArrowLeft size={24} />
          </button>
          <h2 className="text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-10">Minas Drones</h2>
        </div>
      </header>

      <main className="flex-1 w-full max-w-2xl mx-auto pb-24">
        <div className="flex flex-col gap-3 p-4 pt-6">
          <div className="flex gap-6 justify-between items-end">
            <p className="text-slate-100 text-base font-semibold">Passo 1: Selecionar Serviço</p>
            <p className="text-slate-600 dark:text-slate-400 text-sm font-medium">1 de 3</p>
          </div>
          <div className="h-2 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-primary rounded-full" style={{ width: '33.33%' }}></div>
          </div>
        </div>

        <div className="px-4 py-6">
          <h1 className="text-2xl font-bold tracking-tight mb-2">Escolha um Serviço</h1>
          <p className="text-slate-600 dark:text-slate-400 mb-6">Selecione a solução ideal para o seu projeto hoje.</p>
          
          <div className="grid gap-6">
            {SERVICES.map((service) => (
              <div key={service.id} className="group flex flex-col overflow-hidden rounded-xl border border-slate-800 bg-slate-900 dark:bg-slate-900/50 hover:border-primary/50 transition-all shadow-sm">
                <div className="aspect-video w-full bg-cover bg-center" style={{ backgroundImage: `url(${service.image})` }}></div>
                <div className="p-4 flex flex-col gap-3">
                  <div>
                    <h3 className="text-lg font-bold text-slate-100">{service.name}</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{service.description}</p>
                  </div>
                  <div className="flex justify-end">
                    <button 
                      onClick={() => onSelect(service)}
                      className="bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-lg font-semibold text-sm transition-colors flex items-center gap-2"
                    >
                      Selecionar
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </motion.div>
  );
};

interface BookingDateTimeScreenProps {
  onBack: () => void;
  onContinue: (date: string, time: string) => void;
}

const BookingDateTimeScreen: React.FC<BookingDateTimeScreenProps> = ({ onBack, onContinue }) => {
  const [selectedDate, setSelectedDate] = useState('5');
  const [selectedTime, setSelectedTime] = useState('01:00 PM');

  const timeSlots = ['09:00 AM', '10:30 AM', '01:00 PM', '02:30 PM', '04:00 PM', '05:30 PM'];

  return (
    <motion.div 
      initial={{ x: '100%' }} 
      animate={{ x: 0 }} 
      exit={{ x: '100%' }}
      className="fixed inset-0 z-[60] bg-background-dark overflow-y-auto"
    >
      <header className="flex items-center p-4 gap-4">
        <button onClick={onBack} className="flex items-center justify-center size-10 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors">
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-xl font-bold leading-tight flex-1">Book a Service</h2>
        <div className="size-10"></div>
      </header>

      <div className="px-6 py-2">
        <div className="flex justify-between items-end mb-2">
          <span className="text-sm font-medium text-slate-600 dark:text-slate-400 uppercase tracking-wider">Booking Progress</span>
          <span className="text-sm font-bold text-primary">Step 2 of 3</span>
        </div>
        <div className="h-1.5 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
          <div className="h-full bg-primary w-2/3 rounded-full"></div>
        </div>
      </div>

      <main className="flex-1 overflow-y-auto">
        <h3 className="text-2xl font-bold px-6 pt-8 pb-4">Select Date & Time</h3>
        
        <div className="px-6 mb-8">
          <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4">
            <div className="flex items-center justify-between mb-4">
              <button className="size-8 flex items-center justify-center rounded-lg hover:bg-slate-800 text-slate-400">
                <ChevronLeft size={20} />
              </button>
              <p className="font-bold text-lg">October 2023</p>
              <button className="size-8 flex items-center justify-center rounded-lg hover:bg-slate-800 text-slate-400">
                <ChevronRight size={20} />
              </button>
            </div>
            <div className="grid grid-cols-7 gap-1 mb-2">
              {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => (
                <span key={d} className="text-center text-xs font-bold text-slate-400 uppercase">{d}</span>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1">
              {[...Array(3)].map((_, i) => <div key={`empty-${i}`} className="h-10"></div>)}
              {[...Array(20)].map((_, i) => {
                const day = (i + 1).toString();
                return (
                  <button 
                    key={day}
                    onClick={() => setSelectedDate(day)}
                    className={cn(
                      "h-10 flex items-center justify-center rounded-lg text-sm font-medium transition-all",
                      selectedDate === day ? "bg-primary text-white shadow-lg shadow-primary/20 font-bold" : "hover:bg-slate-800"
                    )}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="px-6 mb-24">
          <h4 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Clock className="text-primary" size={20} />
            Available Time Slots
          </h4>
          <div className="grid grid-cols-3 gap-3">
            {timeSlots.map(slot => (
              <button 
                key={slot}
                onClick={() => setSelectedTime(slot)}
                className={cn(
                  "py-3 px-2 text-sm font-medium rounded-xl border transition-all",
                  selectedTime === slot 
                    ? "border-2 border-primary bg-primary/10 text-primary font-bold" 
                    : "border-slate-800 bg-slate-900/50 hover:border-primary hover:text-primary"
                )}
              >
                {slot}
              </button>
            ))}
          </div>
          <p className="mt-4 text-xs text-slate-500 text-center italic">
            All times are in your local timezone (EST)
          </p>
        </div>
      </main>

      <div className="sticky bottom-0 w-full p-4 bg-background-dark border-t border-slate-800">
        <button 
          onClick={() => onContinue(`${selectedDate} de Outubro, 2023`, selectedTime)}
          className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 px-6 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-primary/30 transition-all active:scale-[0.98]"
        >
          <span>Continue to Summary</span>
          <ChevronRight size={20} />
        </button>
      </div>
    </motion.div>
  );
};

interface BookingSummaryScreenProps {
  service: Service;
  date: string;
  time: string;
  onBack: () => void;
  onConfirm: () => void;
}

const BookingSummaryScreen: React.FC<BookingSummaryScreenProps> = ({ service, date, time, onBack, onConfirm }) => {
  return (
    <motion.div 
      initial={{ x: '100%' }} 
      animate={{ x: 0 }} 
      exit={{ x: '100%' }}
      className="fixed inset-0 z-[60] bg-background-dark overflow-y-auto pb-10"
    >
      <div className="flex items-center bg-background-dark p-4 pb-2 justify-between">
        <button onClick={onBack} className="text-slate-100 flex size-12 shrink-0 items-center justify-start">
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-slate-100 text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-12">Resumo da Reserva</h2>
      </div>

      <div className="px-4 py-3">
        <div className="w-full bg-center bg-no-repeat bg-cover flex flex-col justify-end overflow-hidden bg-slate-200 dark:bg-slate-800 rounded-lg min-h-[180px]" style={{ backgroundImage: `url(${service.image})` }}></div>
      </div>

      <h2 className="text-[22px] font-bold leading-tight px-4 pb-3 pt-6">Serviço Selecionado</h2>
      <div className="flex items-center gap-4 px-4 min-h-[72px] py-2">
        <div className="text-primary flex items-center justify-center rounded-lg bg-primary/10 shrink-0 size-12">
          <Sprout size={24} />
        </div>
        <div className="flex flex-col justify-center">
          <p className="text-base font-medium leading-normal line-clamp-1">{service.name}</p>
          <p className="text-slate-500 dark:text-slate-400 text-sm font-normal leading-normal line-clamp-2">Minas Drones - Especialista em precisão</p>
        </div>
      </div>

      <h2 className="text-[22px] font-bold leading-tight px-4 pb-3 pt-6">Data e Horário</h2>
      <div className="flex items-center gap-4 px-4 py-2">
        <div className="text-primary flex items-center justify-center rounded-lg bg-primary/10 shrink-0 size-12">
          <CalendarIcon size={24} />
        </div>
        <div className="flex flex-col justify-center">
          <p className="text-base font-medium">{date}</p>
          <p className="text-slate-500 dark:text-slate-400 text-sm">{time}</p>
        </div>
      </div>

      <h2 className="text-[22px] font-bold leading-tight px-4 pb-3 pt-6">Localização</h2>
      <div className="flex items-center gap-4 px-4 py-2 mb-4">
        <div className="text-primary flex items-center justify-center rounded-lg bg-primary/10 shrink-0 size-12">
          <MapPin size={24} />
        </div>
        <div className="flex flex-col justify-center flex-1">
          <p className="text-base font-medium">Fazenda Santa Fé, Setor Sul</p>
          <p className="text-slate-500 dark:text-slate-400 text-sm">Belo Horizonte, MG</p>
        </div>
        <div className="rounded-lg overflow-hidden w-16 h-16 border border-slate-800">
          <img className="w-full h-full object-cover" src="https://picsum.photos/seed/map/100" alt="Map" referrerPolicy="no-referrer" />
        </div>
      </div>

      <div className="mx-4 p-4 rounded-xl bg-slate-800/50 border border-slate-800">
        <h3 className="font-bold mb-3">Detalhamento de Custos</h3>
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-slate-500 dark:text-slate-400">Serviço Base</span>
            <span>R$ {service.basePrice.toLocaleString('pt-BR')}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-500 dark:text-slate-400">Taxa de Deslocamento</span>
            <span>R$ 75,00</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-500 dark:text-slate-400">Processamento de Dados</span>
            <span>R$ 120,00</span>
          </div>
          <div className="h-px bg-slate-200 dark:bg-slate-700 my-2"></div>
          <div className="flex justify-between text-lg font-bold">
            <span>Total</span>
            <span className="text-primary">R$ {(service.basePrice + 75 + 120).toLocaleString('pt-BR')}</span>
          </div>
        </div>
      </div>

      <div className="p-4 mt-auto space-y-3">
        <button 
          onClick={onConfirm}
          className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl transition-colors"
        >
          Confirmar Reserva
        </button>
        <div className="flex gap-3">
          <button onClick={onBack} className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-100 font-semibold py-3 rounded-xl transition-colors flex items-center justify-center gap-2 border border-slate-700">
            <Settings size={18} />
            Editar
          </button>
          <button onClick={onBack} className="flex-1 bg-transparent hover:bg-red-500/10 text-red-500 font-semibold py-3 rounded-xl transition-colors flex items-center justify-center gap-2 border border-red-500/20">
            <Trash2 size={18} />
            Cancelar
          </button>
        </div>
      </div>
    </motion.div>
  );
};

interface BookingConfirmationScreenProps {
  onFinish: () => void;
}

const BookingConfirmationScreen: React.FC<BookingConfirmationScreenProps> = ({ onFinish }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="fixed inset-0 z-[70] bg-background-dark overflow-y-auto flex flex-col"
    >
      <header className="flex items-center p-4 pb-2 justify-between">
        <button onClick={onFinish} className="text-slate-100 flex size-12 shrink-0 items-center justify-start">
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-lg font-bold flex-1 text-center pr-12">Confirmação</h2>
      </header>

      <div className="px-4 py-6">
        <div className="flex flex-col items-center justify-center space-y-6">
          <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center shadow-[0_0_20px_rgba(37,140,244,0.4)]">
              <CheckCircle2 size={40} className="text-white" />
            </div>
          </div>
          <div className="text-center space-y-2">
            <h1 className="tracking-tight text-3xl font-bold leading-tight">Agendamento Confirmado!</h1>
            <p className="text-slate-600 dark:text-slate-400 text-base font-normal leading-normal max-w-sm mx-auto">
              Seu serviço foi agendado com sucesso. Nossa equipe entrará em contato em breve para os detalhes técnicos.
            </p>
          </div>
        </div>
      </div>

      <div className="p-4">
        <div className="flex flex-col items-stretch justify-start rounded-xl shadow-xl bg-slate-900 dark:bg-slate-800/50 border border-slate-700 overflow-hidden">
          <div className="w-full bg-center bg-no-repeat aspect-video bg-cover" style={{ backgroundImage: `url(${SERVICES[0].image})` }}></div>
          <div className="flex w-full min-w-72 grow flex-col items-stretch justify-center gap-4 p-5">
            <div>
              <p className="text-primary text-xs font-bold uppercase tracking-wider mb-1">Resumo do Agendamento</p>
              <p className="text-xl font-bold leading-tight tracking-tight">Mapeamento Topográfico Ultra-HD</p>
            </div>
            <div className="grid grid-cols-2 gap-4 border-t border-slate-700 pt-4">
              <div className="flex flex-col gap-1">
                <p className="text-slate-500 dark:text-slate-400 text-xs font-medium">Data</p>
                <div className="flex items-center gap-2">
                  <CalendarIcon size={14} className="text-primary" />
                  <p className="text-sm font-semibold">25 de Outubro, 2023</p>
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-slate-500 dark:text-slate-400 text-xs font-medium">Horário</p>
                <div className="flex items-center gap-2">
                  <Clock size={14} className="text-primary" />
                  <p className="text-sm font-semibold">09:00 AM</p>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-1 pt-2">
              <p className="text-slate-500 dark:text-slate-400 text-xs font-medium">Localização</p>
              <div className="flex items-center gap-2">
                <MapPin size={14} className="text-primary" />
                <p className="text-sm font-semibold">Fazenda Santa Fé, MG</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-auto p-4 flex flex-col gap-3">
        <button onClick={onFinish} className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl transition-colors">
          Voltar para o Início
        </button>
        <button onClick={onFinish} className="w-full bg-primary/10 hover:bg-primary/20 text-primary font-bold py-4 rounded-xl border border-primary/30 transition-colors flex items-center justify-center gap-2">
          <History size={20} />
          Ver Meus Agendamentos
        </button>
      </div>
      <div className="h-8"></div>
    </motion.div>
  );
};

interface MyBookingsScreenProps {
  onBack: () => void;
  onBookingClick: (b: Booking) => void;
}

const MyBookingsScreen: React.FC<MyBookingsScreenProps> = ({ onBack, onBookingClick }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="pb-24 min-h-screen bg-background-dark"
    >
      <header className="sticky top-0 z-10 bg-background-dark border-b border-primary/10">
        <div className="flex items-center p-4 justify-between">
          <button onClick={onBack} className="text-primary flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-primary/10 transition-colors">
            <ArrowLeft size={24} />
          </button>
          <h2 className="text-lg font-bold flex-1 text-center pr-10">Meus Agendamentos</h2>
        </div>
        <div className="px-4 py-2">
          <div className="flex w-full items-stretch rounded-xl h-11 bg-primary/5 dark:bg-primary/10 border border-primary/20">
            <div className="text-primary/60 flex items-center justify-center pl-4">
              <Search size={18} />
            </div>
            <input className="flex w-full border-none bg-transparent focus:ring-0 h-full placeholder:text-slate-500 dark:placeholder:text-slate-400 px-3 text-sm font-normal outline-none" placeholder="Pesquisar agendamentos..." />
          </div>
        </div>
        <div className="flex gap-2 p-4 overflow-x-auto no-scrollbar">
          <button className="flex h-9 shrink-0 items-center justify-center px-5 rounded-full bg-primary text-white text-sm font-semibold shadow-lg shadow-primary/20">Ativos</button>
          <button className="flex h-9 shrink-0 items-center justify-center px-5 rounded-full bg-primary/10 dark:bg-primary/20 text-primary text-sm font-semibold">Histórico</button>
        </div>
      </header>

      <main className="flex-1 px-4 py-2 space-y-6">
        <section>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold">Próximos Serviços</h3>
            <span className="text-xs text-primary font-medium">Ver todos</span>
          </div>
          <div className="space-y-4">
            {MOCK_BOOKINGS.slice(0, 2).map((booking) => (
              <div 
                key={booking.id} 
                onClick={() => onBookingClick(booking)}
                className="bg-slate-900 dark:bg-slate-800/50 p-4 rounded-xl border border-primary/10 shadow-sm flex gap-4 cursor-pointer"
              >
                <div className="size-20 rounded-lg overflow-hidden shrink-0 border border-primary/5">
                  <img className="w-full h-full object-cover" src={booking.service.image} alt={booking.service.name} referrerPolicy="no-referrer" />
                </div>
                <div className="flex flex-col justify-between flex-1">
                  <div>
                    <div className="flex justify-between items-start">
                      <h4 className="text-sm font-bold">{booking.service.name}</h4>
                      <span className={cn(
                        "text-[10px] font-bold px-2 py-0.5 rounded-full border uppercase",
                        booking.status === 'Confirmado' ? "bg-green-500/10 text-green-500 border-green-500/20" : "bg-primary/10 text-primary border-primary/20"
                      )}>
                        {booking.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-1">
                      <CalendarIcon size={12} />
                      {booking.date}
                    </p>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs font-semibold text-primary">{booking.time}</span>
                    <button className="text-primary text-xs font-bold flex items-center gap-1">
                      Detalhes <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h3 className="text-base font-bold mb-4">Serviços Concluídos</h3>
          <div className="space-y-4">
            <div className="bg-slate-800/30 p-4 rounded-xl border border-primary/5 flex gap-4 opacity-80">
              <div className="size-20 rounded-lg overflow-hidden shrink-0 grayscale">
                <img className="w-full h-full object-cover" src={SERVICES[2].image} alt="Past service" referrerPolicy="no-referrer" />
              </div>
              <div className="flex flex-col justify-between flex-1">
                <div>
                  <div className="flex justify-between items-start">
                    <h4 className="text-sm font-bold text-slate-700 dark:text-slate-300">Inspeção de Estrutura</h4>
                    <span className="bg-slate-500/10 text-slate-500 text-[10px] font-bold px-2 py-0.5 rounded-full border border-slate-500/20 uppercase">Concluído</span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-500 mt-1 flex items-center gap-1">
                    <CalendarIcon size={12} />
                    15 de Out, 2023
                  </p>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs font-semibold text-slate-400">Finalizado</span>
                  <button className="text-primary/60 text-xs font-bold flex items-center gap-1">
                    Recibo <FileText size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </motion.div>
  );
};

interface OrderDetailsScreenProps {
  order: Order;
  onBack: () => void;
}

const OrderDetailsScreen: React.FC<OrderDetailsScreenProps> = ({ order, onBack }) => {
  return (
    <motion.div 
      initial={{ x: '100%' }} 
      animate={{ x: 0 }} 
      exit={{ x: '100%' }}
      className="fixed inset-0 z-[60] bg-background-dark overflow-y-auto pb-24"
    >
      <header className="sticky top-0 z-50 bg-background-dark/80 backdrop-blur-md border-b border-slate-800">
        <div className="flex items-center p-4 justify-between max-w-2xl mx-auto w-full">
          <button onClick={onBack} className="text-primary flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-primary/10 cursor-pointer">
            <ArrowLeft size={24} />
          </button>
          <h2 className="text-lg font-bold flex-1 text-center">Detalhes do Pedido</h2>
          <button className="text-primary flex size-10 items-center justify-center rounded-full hover:bg-primary/10 transition-colors">
            <Share2 size={24} />
          </button>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight text-primary">Pedido #{order.id}</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm">Realizado em {order.date} • 09:30</p>
        </div>

        <div className="bg-slate-900 dark:bg-slate-900/50 border border-slate-800 rounded-xl p-6">
          <div className="grid grid-cols-[32px_1fr] gap-x-4">
            <div className="flex flex-col items-center">
              <div className="bg-primary text-white rounded-full p-1 flex items-center justify-center">
                <CheckCircle2 size={20} />
              </div>
              <div className="w-[2px] bg-primary h-10"></div>
            </div>
            <div className="pb-6">
              <p className="font-semibold text-primary">Pedido Realizado</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">15 Out, 09:30 - Confirmado com sucesso</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-primary text-white rounded-full p-1 flex items-center justify-center">
                <CheckCircle2 size={20} />
              </div>
              <div className="w-[2px] bg-primary h-10"></div>
            </div>
            <div className="pb-6">
              <p className="font-semibold text-primary">Enviado</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">16 Out, 14:20 - Transportadora: Loggi</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-primary/20 text-primary rounded-full p-1 flex items-center justify-center animate-pulse">
                <ShoppingCart size={20} />
              </div>
              <div className="w-[2px] bg-slate-300 dark:bg-slate-700 h-10"></div>
            </div>
            <div className="pb-6">
              <p className="font-semibold text-primary">Saiu para Entrega</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">Em trânsito para o seu endereço</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-slate-200 dark:bg-slate-800 text-slate-400 rounded-full p-1 flex items-center justify-center">
                <History size={20} />
              </div>
            </div>
            <div>
              <p className="font-semibold text-slate-400">Entregue</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">Pendente</p>
            </div>
          </div>
        </div>

        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4">
          <h3 className="font-bold mb-4 flex items-center gap-2">
            <ShoppingBag className="text-primary" size={20} />
            Itens do Pedido
          </h3>
          {order.items.map((item, i) => (
            <div key={i} className="flex gap-4">
              <div className="w-24 h-24 bg-slate-800 rounded-lg overflow-hidden flex-shrink-0">
                <img className="w-full h-full object-cover" src={item.product.image} alt={item.product.name} referrerPolicy="no-referrer" />
              </div>
              <div className="flex-1 flex flex-col justify-between py-1">
                <div>
                  <p className="font-bold text-lg leading-tight">{item.product.name}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">RC-N1 Remote Controller included</p>
                </div>
                <div className="flex justify-between items-end">
                  <p className="text-sm font-medium">Qtd: {item.quantity}</p>
                  <p className="font-bold text-primary">R$ {item.product.price.toLocaleString('pt-BR')}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4">
            <h3 className="font-bold mb-3 flex items-center gap-2 text-sm uppercase tracking-wider text-slate-500">
              <MapPin size={16} />
              Endereço de Entrega
            </h3>
            <p className="font-medium">João Silva</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">{order.address}</p>
          </div>
          <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4">
            <h3 className="font-bold mb-3 flex items-center gap-2 text-sm uppercase tracking-wider text-slate-500">
              <CreditCard size={16} />
              Pagamento
            </h3>
            <div className="flex items-center gap-3">
              <div className="bg-slate-800 p-2 rounded">
                <CreditCard size={20} />
              </div>
              <div>
                <p className="font-medium">Cartão de Crédito</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">Visa final •••• 8842</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 dark:bg-slate-900/50 border border-slate-800 rounded-xl p-4 space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-slate-500 dark:text-slate-400">Subtotal</span>
            <span>R$ {order.subtotal.toLocaleString('pt-BR')}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-500 dark:text-slate-400">Frete (Expresso)</span>
            <span className="text-green-500">Grátis</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-500 dark:text-slate-400">Desconto (CUPOM10)</span>
            <span className="text-red-500">- R$ {order.discount.toLocaleString('pt-BR')}</span>
          </div>
          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex justify-between items-center">
            <span className="font-bold">Total do Pedido</span>
            <span className="text-xl font-bold text-primary">R$ {(order.subtotal - order.discount).toLocaleString('pt-BR')}</span>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <button className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2 transition-all">
            <MapPin size={20} />
            Rastrear Objeto
          </button>
          <button className="w-full bg-slate-800 hover:bg-slate-700 text-slate-100 font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all border border-slate-800">
            <FileText size={20} />
            Baixar Nota Fiscal (PDF)
          </button>
        </div>
      </main>
    </motion.div>
  );
};

interface OrderSuccessScreenProps {
  onFinish: () => void;
}

const OrderSuccessScreen: React.FC<OrderSuccessScreenProps> = ({ onFinish }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="fixed inset-0 z-[60] bg-background-dark flex flex-col items-center justify-center p-6 text-center"
    >
      <div className="size-24 bg-emerald-500/10 rounded-full flex items-center justify-center mb-6">
        <CheckCircle2 className="text-emerald-500" size={48} />
      </div>
      <h1 className="text-3xl font-bold mb-2">Pedido Realizado!</h1>
      <p className="text-slate-500 dark:text-slate-400 mb-8 max-w-[280px]">
        Sua compra foi processada com sucesso. Você receberá um e-mail com os detalhes do pedido em breve.
      </p>
      
      <div className="w-full space-y-4">
        <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-4 text-left">
          <div className="flex justify-between items-center mb-3">
            <span className="text-xs text-slate-500 uppercase font-bold tracking-wider">Número do Pedido</span>
            <span className="text-sm font-bold text-primary">#MD-{(Math.random() * 100000).toFixed(0)}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-xs text-slate-500 uppercase font-bold tracking-wider">Previsão de Entrega</span>
            <span className="text-sm font-bold">3-5 dias úteis</span>
          </div>
        </div>
        
        <button 
          onClick={onFinish}
          className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 transition-all"
        >
          Voltar para o Início
        </button>
      </div>
    </motion.div>
  );
};

interface NotificationsScreenProps {
  onBack: () => void;
}

const NotificationsScreen: React.FC<NotificationsScreenProps> = ({ onBack }) => {
  const notifications = [
    { id: 1, title: 'Voo Confirmado', message: 'Seu agendamento para amanhã às 09:00 foi confirmado.', time: '2h atrás', type: 'booking' },
    { id: 2, title: 'Pedido Enviado', message: 'Seu drone DJI Mavic 3 Pro já está a caminho!', time: '5h atrás', type: 'order' },
    { id: 3, title: 'Nova Filmagem Disponível', message: 'O vídeo do projeto "Fazenda Santa Fé" já está pronto.', time: '1d atrás', type: 'video' },
  ];

  return (
    <motion.div 
      initial={{ x: '100%' }} 
      animate={{ x: 0 }} 
      exit={{ x: '100%' }}
      className="fixed inset-0 z-[60] bg-background-dark flex flex-col"
    >
      <header className="sticky top-0 z-50 bg-background-dark/80 backdrop-blur-md border-b border-slate-800">
        <div className="flex items-center p-4 justify-between">
          <button onClick={onBack} className="flex size-10 items-center justify-center rounded-full hover:bg-slate-800 transition-colors">
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-lg font-bold flex-1 text-center pr-10">Notificações</h1>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {notifications.map((n) => (
          <div key={n.id} className="bg-slate-900/50 border border-slate-800 rounded-2xl p-4 flex gap-4">
            <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              {n.type === 'booking' && <CalendarIcon className="text-primary" size={20} />}
              {n.type === 'order' && <ShoppingCart className="text-primary" size={20} />}
              {n.type === 'video' && <Play className="text-primary" size={20} />}
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start mb-1">
                <h3 className="font-bold text-sm">{n.title}</h3>
                <span className="text-[10px] text-slate-500">{n.time}</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">{n.message}</p>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

interface GenerateQuoteScreenProps {
  onBack: () => void;
  onGenerate: (data: any) => void;
}

const GenerateQuoteScreen: React.FC<GenerateQuoteScreenProps> = ({ onBack, onGenerate }) => {
  const [formData, setFormData] = useState({
    area: '',
    location: '',
    serviceType: SERVICES[0].name,
    description: ''
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const estimate = await generateQuoteEstimate(formData);
      onGenerate({ ...formData, estimate });
    } catch (error) {
      console.error(error);
      // Fallback
      onGenerate({ ...formData, estimate: { flightOperation: 1200, dataProcessing: 400, technicalReport: 200, total: 1800, availabilityMessage: "Disponibilidade imediata.", validityDays: 7 } });
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="pb-24 min-h-screen bg-background-dark"
    >
      <header className="sticky top-0 z-50 bg-background-dark/80 backdrop-blur-md border-b border-slate-800">
        <div className="flex items-center p-4 justify-between max-w-2xl mx-auto w-full">
          <button onClick={onBack} className="text-primary flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-primary/10">
            <ArrowLeft size={24} />
          </button>
          <h2 className="text-lg font-bold flex-1 text-center pr-10">Solicitar Orçamento</h2>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6">
        <div className="mb-8">
          <h1 className="text-2xl font-bold tracking-tight mb-2">Descreva seu Projeto</h1>
          <p className="text-slate-600 dark:text-slate-400">Nossa IA analisará seus requisitos para gerar uma estimativa precisa em segundos.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Tipo de Serviço</label>
            <select 
              value={formData.serviceType}
              onChange={(e) => setFormData({...formData, serviceType: e.target.value})}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 outline-none focus:border-primary transition-colors"
            >
              {SERVICES.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Área (Hectares/m²)</label>
              <input 
                type="text"
                placeholder="Ex: 50 ha"
                value={formData.area}
                onChange={(e) => setFormData({...formData, area: e.target.value})}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 outline-none focus:border-primary transition-colors"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Localização</label>
              <input 
                type="text"
                placeholder="Cidade/Estado"
                value={formData.location}
                onChange={(e) => setFormData({...formData, location: e.target.value})}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 outline-none focus:border-primary transition-colors"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Detalhes Adicionais</label>
            <textarea 
              rows={4}
              placeholder="Descreva o que você precisa... (Ex: Mapeamento para plantio de soja, inspeção de telhado com infiltração)"
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 outline-none focus:border-primary transition-colors resize-none"
              required
            />
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-primary hover:bg-primary/90 disabled:opacity-50 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2 transition-all"
          >
            {loading ? (
              <>
                <div className="size-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                <span>Analisando Requisitos...</span>
              </>
            ) : (
              <>
                <Sparkles size={20} />
                <span>Gerar Orçamento com IA</span>
              </>
            )}
          </button>
        </form>
      </main>
    </motion.div>
  );
};

interface ViewQuoteScreenProps {
  quoteData: any;
  onBack: () => void;
  onAccept: () => void;
}

const ViewQuoteScreen: React.FC<ViewQuoteScreenProps> = ({ quoteData, onBack, onAccept }) => {
  return (
    <motion.div 
      initial={{ x: '100%' }} 
      animate={{ x: 0 }} 
      exit={{ x: '100%' }}
      className="fixed inset-0 z-[60] bg-background-dark overflow-y-auto pb-24"
    >
      <header className="sticky top-0 z-50 bg-background-dark/80 backdrop-blur-md border-b border-slate-800">
        <div className="flex items-center p-4 justify-between max-w-2xl mx-auto w-full">
          <button onClick={onBack} className="text-primary flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-primary/10">
            <ArrowLeft size={24} />
          </button>
          <h2 className="text-lg font-bold flex-1 text-center pr-10">Orçamento Gerado</h2>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 text-center space-y-2">
          <div className="size-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-2">
            <FileText className="text-primary" size={32} />
          </div>
          <h1 className="text-xl font-bold">Estimativa de Projeto</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm">Válido por {quoteData.estimate.validityDays} dias</p>
        </div>

        <div className="space-y-4">
          <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4">
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-3">Resumo do Projeto</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-slate-400">Serviço</p>
                <p className="font-semibold">{quoteData.serviceType}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Área</p>
                <p className="font-semibold">{quoteData.area}</p>
              </div>
              <div className="col-span-2">
                <p className="text-xs text-slate-400">Localização</p>
                <p className="font-semibold">{quoteData.location}</p>
              </div>
            </div>
          </div>

          <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4">
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-3">Estimativa de Custos</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-slate-600 dark:text-slate-400">Operação de Voo</span>
                <span className="font-medium">R$ {quoteData.estimate.flightOperation.toLocaleString('pt-BR')}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-600 dark:text-slate-400">Processamento de Dados</span>
                <span className="font-medium">R$ {quoteData.estimate.dataProcessing.toLocaleString('pt-BR')}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-600 dark:text-slate-400">Relatório Técnico</span>
                <span className="font-medium">R$ {quoteData.estimate.technicalReport.toLocaleString('pt-BR')}</span>
              </div>
              <div className="pt-3 border-t border-slate-800 flex justify-between items-center">
                <span className="font-bold">Total Estimado</span>
                <span className="text-2xl font-bold text-primary">R$ {quoteData.estimate.total.toLocaleString('pt-BR')}</span>
              </div>
            </div>
          </div>

          <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 flex gap-3">
            <div className="size-10 bg-emerald-500/20 rounded-full flex items-center justify-center shrink-0">
              <CheckCircle2 className="text-emerald-500" size={20} />
            </div>
            <div>
              <p className="text-emerald-500 font-bold text-sm">Disponibilidade Imediata</p>
              <p className="text-emerald-500/80 text-xs">{quoteData.estimate.availabilityMessage}</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <button 
            onClick={onAccept}
            className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2 transition-all"
          >
            Aceitar e Agendar Agora
          </button>
          <button 
            onClick={onBack}
            className="w-full bg-slate-800 hover:bg-slate-700 text-slate-100 font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all border border-slate-800"
          >
            Salvar para Depois
          </button>
        </div>
      </main>
    </motion.div>
  );
};

// --- Main App ---

export default function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [quoteData, setQuoteData] = useState<any>(null);
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);

  const navigate = (s: Screen) => {
    setScreen(s);
    window.scrollTo(0, 0);
  };

  const handleProductClick = (p: Product) => {
    setSelectedProduct(p);
    setScreen('product-details');
  };

  const handleServiceClick = (s: Service) => {
    setSelectedService(s);
    setScreen('service-selection');
  };

  const handleVideoClick = (v: Video) => {
    setSelectedVideo(v);
    setScreen('video-player');
  };

  const handleServiceSelect = (s: Service) => {
    setSelectedService(s);
    setScreen('booking-date');
  };

  const handleDateTimeSelect = (date: string, time: string) => {
    setBookingDate(date);
    setBookingTime(time);
    setScreen('booking-summary');
  };

  const handleBookingClick = (b: Booking) => {
    setSelectedBooking(b);
    // For now, just show summary or a details screen
    setScreen('booking-summary');
  };

  const handleGenerateQuote = (data: any) => {
    setQuoteData(data);
    setScreen('view-quote');
  };

  const handleCheckout = () => {
    setCart([]);
    setScreen('order-success');
  };

  const addToCart = (p: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === p.id);
      if (existing) {
        return prev.map(item => item.product.id === p.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { product: p, quantity: 1 }];
    });
    setScreen('cart');
  };

  const updateCartQuantity = (id: string, q: number) => {
    setCart(prev => prev.map(item => item.product.id === id ? { ...item, quantity: q } : item));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.product.id !== id));
  };

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen max-w-md mx-auto relative bg-background-dark shadow-2xl">
      <AnimatePresence mode="wait">
        {screen === 'home' && (
          <HomeScreen key="home" onProductClick={handleProductClick} onServiceClick={handleServiceClick} onNavigate={navigate} cartCount={cartCount} />
        )}
        {screen === 'store' && (
          <StoreScreen key="store" onProductClick={handleProductClick} onNavigate={navigate} cartCount={cartCount} />
        )}
        {screen === 'videos' && (
          <VideosScreen key="videos" onVideoClick={handleVideoClick} onNavigate={navigate} cartCount={cartCount} />
        )}
        {screen === 'video-player' && selectedVideo && (
          <VideoPlayerScreen 
            key="video-player" 
            video={selectedVideo} 
            onBack={() => setScreen('videos')} 
          />
        )}
        {screen === 'product-details' && selectedProduct && (
          <ProductDetailsScreen 
            key="product-details" 
            product={selectedProduct} 
            onBack={() => setScreen('home')} 
            onAddToCart={addToCart}
          />
        )}
        {screen === 'cart' && (
          <CartScreen 
            key="cart" 
            items={cart} 
            onBack={() => setScreen('home')} 
            onUpdateQuantity={updateCartQuantity}
            onRemove={removeFromCart}
            onCheckout={handleCheckout}
          />
        )}
        {screen === 'order-success' && (
          <OrderSuccessScreen 
            key="order-success" 
            onFinish={() => setScreen('home')} 
          />
        )}
        {screen === 'notifications' && (
          <NotificationsScreen 
            key="notifications" 
            onBack={() => setScreen('home')} 
          />
        )}
        {screen === 'profile' && (
          <ProfileScreen key="profile" onNavigate={navigate} />
        )}
        {screen === 'service-selection' && (
          <ServiceSelectionScreen 
            key="service-selection" 
            onBack={() => setScreen('home')} 
            onSelect={handleServiceSelect}
          />
        )}
        {screen === 'booking-date' && (
          <BookingDateTimeScreen 
            key="booking-date" 
            onBack={() => setScreen('service-selection')} 
            onContinue={handleDateTimeSelect}
          />
        )}
        {screen === 'booking-summary' && selectedService && (
          <BookingSummaryScreen 
            key="booking-summary" 
            service={selectedService} 
            date={bookingDate} 
            time={bookingTime} 
            onBack={() => setScreen('booking-date')} 
            onConfirm={() => setScreen('booking-confirmation')}
          />
        )}
        {screen === 'booking-confirmation' && (
          <BookingConfirmationScreen 
            key="booking-confirmation" 
            onFinish={() => setScreen('home')} 
          />
        )}
        {screen === 'my-bookings' && (
          <MyBookingsScreen 
            key="my-bookings" 
            onBack={() => setScreen('profile')} 
            onBookingClick={handleBookingClick}
          />
        )}
        {screen === 'order-details' && (
          <OrderDetailsScreen 
            key="order-details" 
            order={MOCK_ORDERS[0]} 
            onBack={() => setScreen('profile')} 
          />
        )}
        {screen === 'generate-quote' && (
          <GenerateQuoteScreen 
            key="generate-quote" 
            onBack={() => setScreen('home')} 
            onGenerate={handleGenerateQuote}
          />
        )}
        {screen === 'view-quote' && quoteData && (
          <ViewQuoteScreen 
            key="view-quote" 
            quoteData={quoteData} 
            onBack={() => setScreen('generate-quote')} 
            onAccept={() => setScreen('booking-date')}
          />
        )}
        {/* Other screens will be added here */}
      </AnimatePresence>

      <BottomNav currentScreen={screen} onNavigate={navigate} />
    </div>
  );
}
