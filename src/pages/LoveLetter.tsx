import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface Star {
  id: number;
  left: number;
  top: number;
  size: number;
  duration: number;
  delay: number;
}

function LoveLetter() {
  const navigate = useNavigate();
  const [stars, setStars] = useState<Star[]>([]);

  useEffect(() => {
    window.scrollTo(0, 0);
    const starElements = Array.from({ length: 80 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: Math.random() * 2 + 1,
      duration: Math.random() * 8 + 4,
      delay: Math.random() * 5,
    }));
    setStars(starElements);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-amber-900 relative overflow-hidden pt-16 sm:pt-20">
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 top-16 sm:top-20">
        {stars.map((star) => (
          <div
            key={star.id}
            className="absolute rounded-full bg-white animate-twinkle"
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animationDuration: `${star.duration}s`,
              animationDelay: `${star.delay}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
        <div className="flex justify-center mb-6 sm:mb-8">
          <div className="text-4xl sm:text-5xl filter drop-shadow-lg">💋</div>
        </div>

        <div className="bg-gradient-to-br from-amber-50 via-yellow-25 to-amber-50 rounded-2xl sm:rounded-3xl shadow-2xl p-6 sm:p-10 md:p-16 border-4 sm:border-8 border-amber-900/20 relative overflow-hidden">
          <div className="absolute inset-0 opacity-20 pointer-events-none">
            <div className="absolute top-6 right-8 sm:top-8 sm:right-12 text-4xl sm:text-6xl transform rotate-12 opacity-30">
              💋
            </div>
            <div className="absolute bottom-16 left-8 sm:bottom-20 sm:left-16 text-3xl sm:text-5xl transform -rotate-20 opacity-25">
              💋
            </div>
            <div className="absolute top-1/2 right-12 sm:right-20 text-3xl sm:text-4xl transform rotate-45 opacity-20 hidden sm:block">
              💋
            </div>
          </div>

          <div className="relative z-10">
            <div className="text-center mb-8 sm:mb-12">
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold mb-3 sm:mb-4 text-red-600" style={{ fontFamily: 'cursive' }}>
                A Love Letter
              </h1>
              <p className="text-sm sm:text-lg text-amber-700/60 italic" style={{ fontFamily: 'cursive' }}>
                To my dearest one (Mogudaaa...)
              </p>
            </div>

            <div className="space-y-5 sm:space-y-8 text-base sm:text-lg leading-7 sm:leading-8">
              <p
                className="text-amber-900 indent-6 sm:indent-8 leading-relaxed"
                style={{ fontFamily: 'Georgia, serif', letterSpacing: '0.5px' }}
              >
                Ahhh Anta munde rasesa ipudu chpadaniki em ldhu ala ani apedama antey chala undi
                Ee website Na point of view nanna evarena mana love story adigite nen simple ga na pov lo ela chptaanu anade ee website neku adigite nuv okati chptav nuv em experience chesav ani nak adigite edi na nunchi na point of View "
                asala anukoldhu ra nuvu naku inta important avutav ani evado time pass ki status lu pedutunadu anukuna apestadu le anukuna Apudu endhuku petavo telidu epudu ayte namutuna challa I LOVE YOU BANGARAM
              </p>

              <p
                className="text-amber-900 indent-6 sm:indent-8 leading-relaxed"
                style={{ fontFamily: 'Georgia, serif', letterSpacing: '0.5px' }}
              >
                Inka chepadaniki em ldhu musukoni nan pelli chesko nen em chepte adi vinnu bagu padu Love chey roju love u chepu formality ga kadhu true ga
                Naku daily Vc chey nuv gym ki po healthy ga undu nan baga unchu Inka em undi em le love u tata ..
              </p>

              <p
                className="text-amber-900 indent-6 sm:indent-8 leading-relaxed"
                style={{ fontFamily: 'Georgia, serif', letterSpacing: '0.5px' }}
              >
                love youuuuu Pelli chesko ra...
              </p>

              <p
                className="text-amber-900 indent-6 sm:indent-8 leading-relaxed"
                style={{ fontFamily: 'Georgia, serif', letterSpacing: '0.5px' }}
              >
                Istam unna lekuna nanne pelli chesko ldha em chestani telusu ga .... Warning :)
              </p>
            </div>

            <div className="mt-10 sm:mt-16 pt-8 sm:pt-12 border-t-2 border-amber-900/20">
              <p className="text-right text-amber-900 mb-4 sm:mb-6" style={{ fontFamily: 'cursive', fontSize: 'clamp(1.1rem, 3vw, 1.5rem)' }}>
                Forever yours,
              </p>
              <div className="text-right">
                <p className="text-xl sm:text-2xl text-red-500 mb-2">💋</p>
                <p className="text-lg sm:text-xl font-semibold text-amber-900" style={{ fontFamily: 'cursive' }}>
                  Bujji
                </p>
              </div>
            </div>
          </div>

          <div className="absolute bottom-3 right-6 sm:bottom-4 sm:right-8 text-3xl sm:text-4xl opacity-30 transform rotate-12">
            💋
          </div>
          <div className="absolute top-16 left-4 sm:top-20 sm:left-6 text-3xl sm:text-5xl opacity-20 transform -rotate-12">
            💋
          </div>
        </div>

        <div className="mt-10 sm:mt-16 text-center pb-8 sm:pb-0">
          <button
            onClick={() => navigate('/')}
            className="inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-semibold text-white bg-gradient-to-r from-pink-500 to-rose-500 rounded-full hover:from-pink-600 hover:to-rose-600 transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-pink-500/50"
          >
            Back to Home
          </button>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Tangerine:wght@400;700&display=swap');

        @keyframes twinkle {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }

        .animate-twinkle {
          animation: twinkle linear infinite;
        }

        @keyframes drift {
          0% { transform: translateY(0px); }
          100% { transform: translateY(-100vh); }
        }

        .animate-drift {
          animation: drift 100s linear infinite;
        }
      `}</style>
    </div>
  );
}

export default LoveLetter;
