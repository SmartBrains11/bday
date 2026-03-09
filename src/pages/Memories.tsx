import { useEffect, useState, useCallback } from 'react';
import { Heart, RefreshCw, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface Memory {
  id: number;
  title: string;
  caption: string;
  emoji: string;
}

const memoryPairs: Memory[] = [
  { id: 1, title: 'First Meeting', caption: 'The moment that changed everything.👀', emoji: '👀' },
  { id: 2, title: 'Late Night Talks', caption: 'Hours of conversation that felt like minutes.🌙', emoji: '🌙' },
  { id: 3, title: 'Your Art', caption: 'Every drawing you made, I saw your soul.🎨', emoji: '🎨' },
  { id: 4, title: 'The Promise', caption: 'When butterflies filled my heart.💍', emoji: '💍' },
  { id: 5, title: 'Our Photo', caption: 'Capturing our smiles forever.📸', emoji: '📸' },
  { id: 6, title: 'Forever', caption: 'To infinity and beyond.⭐', emoji: '⭐' },
];

interface CardState {
  index: number;
  id: number;
  emoji: string;
  isFlipped: boolean;
  isMatched: boolean;
}

function Memories() {
  const navigate = useNavigate();
  const [cards, setCards] = useState<CardState[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<number>(0);
  const [hearts, setHearts] = useState<Array<{ id: number; left: number; delay: number }>>([]);
  const [showLoveNote, setShowLoveNote] = useState(false);

  const [activePopup, setActivePopup] = useState<{emoji: string, text: string} | null>(null);

  const initializeGame = useCallback(() => {
    const duplicatedCards = [...memoryPairs, ...memoryPairs]
      .sort(() => Math.random() - 0.5)
      .map((memory, index) => ({
        index,
        id: memory.id,
        emoji: memory.emoji,
        isFlipped: false,
        isMatched: false,
      }));
    setCards(duplicatedCards);
    setFlippedCards([]);
    setMatchedPairs(0);
    setShowLoveNote(false);
    setActivePopup(null);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    const heartElements = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
    }));
    setHearts(heartElements);
    initializeGame();
  }, [initializeGame]);

  const handleCardClick = (index: number) => {
    if (flippedCards.length === 2 || cards[index].isFlipped || cards[index].isMatched) return;

    const newCards = [...cards];
    newCards[index].isFlipped = true;
    setCards(newCards);

    const newFlippedCards = [...flippedCards, index];
    setFlippedCards(newFlippedCards);

    if (newFlippedCards.length === 2) {
      const [firstIndex, secondIndex] = newFlippedCards;
      
      if (cards[firstIndex].id === cards[secondIndex].id) {
        // MATCH FOUND
        setTimeout(() => {
          const matchedCards = [...cards];
          matchedCards[firstIndex].isMatched = true;
          matchedCards[secondIndex].isMatched = true;
          setCards(matchedCards);
          setFlippedCards([]);
          
          // SHOW POPUP MESSAGE MODAL
          const memory = memoryPairs.find(m => m.id === cards[firstIndex].id);
          if (memory) {
            setActivePopup({ emoji: memory.emoji, text: memory.caption });
          }

          const newMatchedCount = matchedPairs + 1;
          setMatchedPairs(newMatchedCount);
          if (newMatchedCount === memoryPairs.length) {
            setTimeout(() => setShowLoveNote(true), 1500);
          }
        }, 600);
      } else {
        // NO MATCH - Flip back
        setTimeout(() => {
          const resetCards = [...cards];
          resetCards[firstIndex].isFlipped = false;
          resetCards[secondIndex].isFlipped = false;
          setCards(resetCards);
          setFlippedCards([]);
        }, 1200);
      }
    }
  };

  return (
    <div className="bg-gradient-to-b from-slate-950 via-slate-900 to-black text-white relative overflow-hidden min-h-screen">
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {hearts.map((heart) => (
          <div
            key={heart.id}
            className="absolute animate-float-heart opacity-15"
            style={{
              left: `${heart.left}%`,
              animationDelay: `${heart.delay}s`,
            }}
          >
            <Heart className="text-pink-400 fill-pink-400" size={20} />
          </div>
        ))}
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 py-12 sm:py-20 pt-24">
        <div className="flex justify-between items-center mb-12">
          <button 
            onClick={() => navigate('/')}
            className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors"
          >
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-3xl sm:text-5xl font-bold bg-gradient-to-r from-pink-300 to-rose-300 bg-clip-text text-transparent">
            Memory Match ❤️
          </h1>
          <button 
            onClick={initializeGame}
            className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors"
          >
            <RefreshCw size={24} />
          </button>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 gap-4 sm:gap-8 mb-12">
          {cards.map((card, index) => (
            <div
              key={index}
              onClick={() => handleCardClick(index)}
              className="aspect-square cursor-pointer perspective-1000 group relative"
            >
              <div className={`relative w-full h-full transition-all duration-700 preserve-3d ${(card.isFlipped || card.isMatched) ? 'rotate-y-180' : ''}`}>
                
                {/* FRONT FACE: WHAT THE USER SEES AT FIRST (NO ICON VISIBLE) */}
                <div className="absolute inset-0 bg-gradient-to-br from-pink-600 to-rose-700 rounded-xl sm:rounded-2xl border-4 border-white/20 shadow-2xl flex flex-col items-center justify-center backface-hidden group-hover:scale-105 transition-transform duration-300 z-20">
                    <div className="bg-white/10 p-3 rounded-full border border-white/20 backdrop-blur-sm shadow-inner mb-2">
                        <Heart className="text-white fill-white/80" size={32} />
                    </div>
                    <span className="text-[10px] sm:text-xs font-bold text-white/60 tracking-widest uppercase">Reveal</span>
                    {/* Subtle pattern */}
                    <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(circle_at_center,_white_1px,_transparent_1px)] [background-size:20px_20px]"></div>
                </div>
                
                {/* REVERSE FACE: WHAT THE USER SEES AFTER FLIPPING (ICON REVEALED) */}
                <div className={`absolute inset-0 bg-white rounded-xl sm:rounded-2xl border-4 ${card.isMatched ? 'border-pink-400 shadow-[0_0_20px_rgba(236,72,153,0.5)]' : 'border-slate-100'} flex flex-col items-center justify-center rotate-y-180 backface-hidden shadow-inner overflow-hidden z-10`}>
                   <div className="flex flex-col items-center justify-center gap-2">
                       <span className="text-4xl sm:text-6xl filter drop-shadow-sm transform group-hover:scale-110 transition-transform">{card.emoji}</span>
                       {card.isMatched && (
                           <div className="mt-2 bg-pink-100 px-3 py-1 rounded-full border border-pink-200 animate-bounce-in">
                               <Heart className="text-pink-500 fill-pink-500" size={14} />
                           </div>
                       )}
                   </div>
                   {/* Background pattern */}
                   <div className="absolute inset-0 opacity-5 pointer-events-none bg-[linear-gradient(45deg,#000_25%,transparent_25%,transparent_50%,#000_50%,#000_75%,transparent_75%,transparent_100%)] [background-size:10px_10px]"></div>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* REVERSE/POPUP MODAL: SHOWS ON MATCH */}
        {activePopup && (
           <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in bg-black/70 backdrop-blur-md" onClick={() => setActivePopup(null)}>
              <div className="bg-white p-6 sm:p-10 rounded-[2.5rem] border-8 border-pink-100 shadow-[0_0_60px_rgba(0,0,0,0.5)] max-w-sm w-full text-center relative animate-bounce-in overflow-hidden" onClick={e => e.stopPropagation()}>
                {/* Decorative background circle */}
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-pink-50 rounded-full blur-2xl opacity-50"></div>
                
                <div className="text-8xl mb-6 transform hover:rotate-12 transition-transform">{activePopup.emoji}</div>
                <h3 className="text-3xl font-black text-pink-600 mb-4 font-sans tracking-tight">It's a Match! 💋</h3>
                <div className="bg-pink-50/50 p-4 rounded-2xl border border-pink-100 mb-8">
                    <p className="text-slate-700 text-lg sm:text-xl font-serif italic italic leading-relaxed">{activePopup.text}</p>
                </div>
                
                <button 
                  onClick={() => setActivePopup(null)}
                  className="w-full py-4 bg-gradient-to-r from-pink-500 to-rose-600 text-white font-black text-xl rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-xl shadow-pink-500/30"
                >
                  KEEP PLAYING
                </button>
              </div>
           </div>
        )}

        {showLoveNote && (
          <div className="mt-16 animate-fade-in relative z-20">
            <div className="bg-gradient-to-br from-pink-500/30 to-rose-600/30 backdrop-blur-2xl rounded-[2.5rem] p-10 sm:p-14 border-2 border-pink-300/40 shadow-2xl text-center relative overflow-hidden">
              <h2 className="text-3xl sm:text-5xl font-bold text-white mb-8 filter drop-shadow-lg">
                Perfect Match! ❤️
              </h2>
              
              <div className="space-y-6 text-pink-50 text-xl font-serif italic leading-relaxed">
                <p>"Every hidden memory you unlocked is a proof of our love."</p>
                <p className="text-white not-italic font-sans font-black text-3xl sm:text-4xl uppercase tracking-widest bg-pink-500/20 py-4 rounded-xl border border-white/10">
                  I Love You, Bangaram! 💋
                </p>
                <p className="text-pink-200 text-2xl">Pelli chesko ra... 😉</p>
              </div>
              
              <div className="mt-12 flex flex-col sm:flex-row justify-center gap-6">
                <button
                  onClick={initializeGame}
                  className="px-10 py-4 rounded-full border-2 border-white/50 text-white font-bold hover:bg-white/10 transition-all active:scale-95 flex items-center justify-center gap-3"
                >
                  <RefreshCw size={22} /> Play Again
                </button>
                <button
                  onClick={() => navigate('/love-letter')}
                  className="px-10 py-4 rounded-full bg-white text-pink-600 font-black text-lg hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] transition-all active:scale-95 flex items-center justify-center gap-3"
                >
                  <Heart className="fill-pink-600" size={24} /> Read Letter
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Memories;
