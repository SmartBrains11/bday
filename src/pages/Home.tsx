import { useNavigate } from 'react-router-dom';
import { Heart, ArrowDown } from 'lucide-react';
import { useEffect, useState } from 'react';

function Home() {
  const navigate = useNavigate();
  const [hearts, setHearts] = useState<Array<{ id: number; left: number; delay: number }>>([]);

  useEffect(() => {
    const heartElements = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
    }));
    setHearts(heartElements);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-black text-white relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {hearts.map((heart) => (
          <div
            key={heart.id}
            className="absolute animate-float-heart opacity-20"
            style={{
              left: `${heart.left}%`,
              animationDelay: `${heart.delay}s`,
            }}
          >
            <Heart className="text-pink-400 fill-pink-400" size={24} />
          </div>
        ))}
      </div>

      <section className="min-h-screen flex flex-col items-center justify-center relative px-4 sm:px-6 z-10 pt-16 sm:pt-20">
        <div className="text-center max-w-2xl mx-auto animate-fade-in w-full">
          <div className="mb-6 sm:mb-8 flex justify-center">
            <div className="relative">
              <Heart className="text-pink-300 fill-pink-300 animate-pulse w-14 h-14 sm:w-20 sm:h-20" />
              <div className="absolute inset-0 animate-pulse opacity-30">
                <Heart className="text-pink-400 fill-pink-400 w-14 h-14 sm:w-20 sm:h-20" />
              </div>
            </div>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-pink-200 via-pink-300 to-rose-300 bg-clip-text text-transparent leading-tight px-2">
            Happiest Birthday
            <br />
            My Love(Bangaram)❤️
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl text-pink-200 mb-4 sm:mb-6 font-light px-4">
            This is not just a website. Edi Mana Love Story.
          </p>

          <div className="bg-gradient-to-br from-pink-900/30 to-rose-900/30 rounded-2xl p-5 sm:p-8 backdrop-blur-sm border border-pink-500/20 mb-8 sm:mb-12 mx-2 sm:mx-0">
            <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
              Prati moment, Prati smile, Prati Fight, ani Mana Gurthu chesukundam.
              <br />
              Asala Nuvu na life lo inta important avutav anukole na bakkodaaa.
            </p>
          </div>

          <button
            onClick={() => navigate('/journey')}
            className="group relative inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-semibold text-white bg-gradient-to-r from-pink-500 to-rose-500 rounded-full hover:from-pink-600 hover:to-rose-600 transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-pink-500/50"
          >
            Start Our Story
            <ArrowDown className="ml-2 sm:ml-3 group-hover:translate-y-1 transition-transform duration-300" size={18} />
          </button>

          <div className="mt-10 sm:mt-16 flex justify-center">
            <div className="animate-bounce">
              <ArrowDown className="text-pink-400" size={28} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
