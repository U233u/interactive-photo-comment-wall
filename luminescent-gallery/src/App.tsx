import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Plus, 
  Menu, 
  Heart, 
  Share2, 
  X, 
  MapPin, 
  Send, 
  LayoutGrid, 
  Activity, 
  User,
  Bookmark,
  Image as ImageIcon
} from 'lucide-react';
import { cn } from './lib/utils';
import { GalleryItem, Comment, User as UserType } from './types';
import { MOCK_ITEMS } from './constants';

// --- Components ---

const TopAppBar = ({ onSearch }: { onSearch: (q: string) => void }) => (
  <header className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-lg border-b border-black/5 shadow-sm flex justify-between items-center px-6 py-4">
    <div className="flex items-center gap-4">
      <Menu className="text-on-surface cursor-pointer active:scale-95 duration-200" size={24} />
      <h1 className="text-2xl font-extrabold text-primary tracking-tighter font-headline">Gallery</h1>
    </div>
    <div className="hidden md:flex flex-1 max-w-xl mx-8">
      <div className="relative w-full">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" size={20} />
        <input 
          onChange={(e) => onSearch(e.target.value)}
          className="w-full bg-surface-container-low border-none rounded-full py-2.5 pl-12 pr-4 focus:ring-2 focus:ring-primary/20 text-on-surface placeholder:text-outline font-medium" 
          placeholder="Search art, photography, creators..." 
          type="text"
        />
      </div>
    </div>
    <div className="flex items-center gap-3">
      <button className="flex items-center gap-2 bg-primary text-on-primary px-6 py-2.5 rounded-full font-headline font-bold tracking-tight shadow-lg shadow-primary/20 active:scale-95 duration-200">
        <Plus size={20} />
        Upload
      </button>
    </div>
  </header>
);

const FilterBar = ({ active, onSelect }: { active: string, onSelect: (c: string) => void }) => {
  const categories = ['All Media', 'Digital Art', 'Photography', 'Abstract', 'Illustration'];
  return (
    <div className="flex items-center gap-3 mb-8 overflow-x-auto pb-2 no-scrollbar">
      {categories.map(cat => (
        <button
          key={cat}
          onClick={() => onSelect(cat)}
          className={cn(
            "px-5 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all",
            active === cat 
              ? "bg-primary text-on-primary shadow-md shadow-primary/20" 
              : "bg-surface-container-low text-on-surface hover:bg-surface-container"
          )}
        >
          {cat}
        </button>
      ))}
    </div>
  );
};

const BulletComment = ({ comment, delay = 0, track = 0 }: { comment: Comment, delay?: number, track?: number }) => {
  const duration = 15 + Math.random() * 10;
  return (
    <div 
      className="bullet-comment-animation absolute left-0 flex items-center gap-3 px-4 py-2 rounded-full glass-card border border-white/10 shadow-lg"
      style={{ 
        top: `${15 + track * 15}%`, 
        animationDuration: `${duration}s`,
        animationDelay: `${delay}s`
      }}
    >
      <img src={comment.userAvatar} className="w-6 h-6 rounded-full object-cover" alt={comment.userName} referrerPolicy="no-referrer" />
      <span className="text-on-surface text-sm font-medium">{comment.text}</span>
    </div>
  );
};

const GalleryCard = ({ item, onClick }: { item: GalleryItem, onClick: () => void }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div 
      layout
      className="masonry-item group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
    >
      <div className="relative overflow-hidden rounded-2xl bg-surface-container shadow-xl shadow-on-surface/5 transition-transform duration-500 hover:scale-[1.02] cursor-zoom-in">
        <img 
          className="w-full object-cover" 
          src={item.imageUrl} 
          alt={item.title} 
          referrerPolicy="no-referrer"
        />
        
        {/* Glass Metadata Bar */}
        <div className={cn(
          "absolute bottom-4 left-4 right-4 transition-all duration-300",
          isHovered ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
        )}>
          <div className="bg-white/60 backdrop-blur-md rounded-2xl p-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <img src={item.author.avatar} className="w-8 h-8 rounded-full bg-primary-container" alt={item.author.name} referrerPolicy="no-referrer" />
              <span className="text-xs font-bold text-on-surface">{item.author.handle}</span>
            </div>
            <Heart className="text-primary" size={20} fill={isHovered ? "currentColor" : "none"} />
          </div>
        </div>
      </div>

      {/* Floating Bullet Comments (Preview) */}
      {isHovered && item.comments.length > 0 && (
        <div className="absolute top-10 -right-4 pointer-events-none z-10">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-tertiary-container/90 text-on-tertiary-container text-xs font-bold px-4 py-1.5 rounded-full shadow-lg backdrop-blur-sm whitespace-nowrap"
          >
            {item.comments[0].text}
          </motion.div>
        </div>
      )}
    </motion.div>
  );
};

const Lightbox = ({ item, onClose, onAddComment }: { item: GalleryItem, onClose: () => void, onAddComment: (text: string) => void }) => {
  const [commentText, setCommentText] = useState('');

  const handleSend = () => {
    if (commentText.trim()) {
      onAddComment(commentText);
      setCommentText('');
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 md:p-8"
    >
      <button 
        onClick={onClose}
        className="absolute top-6 left-6 w-12 h-12 flex items-center justify-center rounded-full glass-card text-on-surface hover:scale-105 active:scale-95 transition-all z-[110]"
      >
        <X size={24} />
      </button>

      <div className="absolute top-6 right-6 flex items-center gap-3 z-[110]">
        <button className="px-6 py-3 rounded-full glass-card text-on-surface font-headline font-bold flex items-center gap-2 hover:bg-white/90 transition-all shadow-xl">
          <Heart className="text-secondary" size={20} fill="currentColor" />
          <span>{(item.likes / 1000).toFixed(1)}k</span>
        </button>
        <button className="w-12 h-12 flex items-center justify-center rounded-full glass-card text-on-surface hover:scale-105 active:scale-95 transition-all">
          <Share2 size={24} />
        </button>
      </div>

      <div className="relative w-full h-full max-w-6xl flex flex-col items-center justify-center">
        <div className="relative w-full h-full md:h-[80vh] overflow-hidden rounded-2xl shadow-2xl">
          <img 
            src={item.imageUrl} 
            className="w-full h-full object-contain bg-black/20" 
            alt={item.title} 
            referrerPolicy="no-referrer"
          />
          
          {/* Bullet Chat Overlay */}
          <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden py-20">
            {item.comments.map((c, i) => (
              <BulletComment key={c.id} comment={c} delay={i * 2} track={c.track % 5} />
            ))}
          </div>

          <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
          <div className="absolute bottom-10 left-10 z-20">
            <h1 className="font-headline font-extrabold text-3xl md:text-5xl text-white tracking-tighter drop-shadow-lg">
              {item.title}
            </h1>
            {item.location && (
              <p className="font-body text-white/80 mt-2 flex items-center gap-2">
                <MapPin size={16} />
                {item.location}
              </p>
            )}
          </div>
        </div>

        {/* Comment Input */}
        <div className="w-full max-w-2xl mt-8 flex items-center gap-3 glass-card p-2 pl-6 rounded-full border border-white/10 shadow-2xl">
          <div className="flex-1 flex items-center gap-3">
            <ImageIcon className="text-outline" size={20} />
            <input 
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              className="w-full bg-transparent border-none focus:ring-0 text-on-surface placeholder:text-outline font-body text-sm md:text-base" 
              placeholder="Add a floating comment..." 
              type="text"
            />
          </div>
          <button 
            onClick={handleSend}
            className="bg-primary text-white p-3 rounded-full font-headline font-bold text-sm hover:shadow-lg hover:shadow-primary/30 transition-all active:scale-95 flex items-center justify-center"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const BottomNav = () => (
  <nav className="fixed bottom-0 left-0 right-0 z-50 rounded-t-[2rem] bg-white/80 backdrop-blur-xl border-t border-black/5 shadow-2xl flex justify-around items-center px-4 pb-6 pt-3">
    <button className="flex flex-col items-center justify-center text-primary bg-primary/10 rounded-full px-5 py-2 active:scale-90 transition-transform">
      <LayoutGrid size={24} />
      <span className="text-[10px] font-semibold uppercase tracking-widest mt-1">Explore</span>
    </button>
    <button className="flex flex-col items-center justify-center text-outline hover:text-primary transition-all active:scale-90">
      <Search size={24} />
      <span className="text-[10px] font-semibold uppercase tracking-widest mt-1">Search</span>
    </button>
    <button className="flex flex-col items-center justify-center text-outline hover:text-primary transition-all active:scale-90">
      <Activity size={24} />
      <span className="text-[10px] font-semibold uppercase tracking-widest mt-1">Activity</span>
    </button>
    <button className="flex flex-col items-center justify-center text-outline hover:text-primary transition-all active:scale-90">
      <User size={24} />
      <span className="text-[10px] font-semibold uppercase tracking-widest mt-1">Profile</span>
    </button>
  </nav>
);

// --- Main App ---

export default function App() {
  const [items, setItems] = useState<GalleryItem[]>(MOCK_ITEMS);
  const [category, setCategory] = useState('All Media');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const filteredItems = items.filter(item => {
    const matchesCategory = category === 'All Media' || item.category === category;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         item.author.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAddComment = (text: string) => {
    if (!selectedItem) return;

    const newComment: Comment = {
      id: Math.random().toString(36).substr(2, 9),
      userId: 'currentUser',
      userName: 'You',
      userAvatar: 'https://i.pravatar.cc/150?u=me',
      text,
      timestamp: Date.now(),
      track: Math.floor(Math.random() * 5)
    };

    const updatedItems = items.map(item => 
      item.id === selectedItem.id 
        ? { ...item, comments: [...item.comments, newComment] }
        : item
    );

    setItems(updatedItems);
    setSelectedItem({ ...selectedItem, comments: [...selectedItem.comments, newComment] });
  };

  return (
    <div className="min-h-screen pb-32">
      <TopAppBar onSearch={setSearchQuery} />
      
      <main className="pt-28 px-4 md:px-8 max-w-[1600px] mx-auto">
        <FilterBar active={category} onSelect={setCategory} />
        
        <div className="masonry-grid">
          {filteredItems.map(item => (
            <GalleryCard 
              key={item.id} 
              item={item} 
              onClick={() => setSelectedItem(item)} 
            />
          ))}
        </div>
      </main>

      <AnimatePresence>
        {selectedItem && (
          <Lightbox 
            item={selectedItem} 
            onClose={() => setSelectedItem(null)} 
            onAddComment={handleAddComment}
          />
        )}
      </AnimatePresence>

      <BottomNav />

      {/* Background Ambient Light */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/4 -right-1/4 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px]" />
        <div className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] bg-secondary/5 rounded-full blur-[120px]" />
      </div>
    </div>
  );
}
