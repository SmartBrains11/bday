import { useEffect, useState } from 'react';
import { Heart, ArrowRight, ImagePlus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface Chapter {
  id: number;
  title: string;
  year?: string;
  text: string;
  illustration: string;
  image?: string;
  landscape?: boolean;
}

const chapters: Chapter[] = [
  {
    id: 1,
    title: 'Two Different Worlds',
    text: `Okapudu ee edaru chinnapilalu Different worlds ga undevallu okariki okaru telidu sambandam ldhu.

Different homes.
Different dreams.
Different little worlds.

Asala okaroju Kalustaru Chusukuntaru matladukuntaru ani teliyakundane Pedhavallu ayipoyaru.

enta peda world lo busy life lo chinna happiness vetukoni start ayina ee Journey,
enta baguntada ???.

Life Oka beautiful surprise ne Ichindi.`,
    illustration: '👧🏠👦',
    image: '/images/two-different-worlds.jpg',
  },
  {
    id: 2,
    title: 'The First Look',
    year: '2019',
    text: `Oka Normal day aa day aa abbayi life ni change chestadi ani Tanaki Telidu.

Volunteer ga work chedam anukunadu ala oka area ki ochadu "Dakkini Veedhi 22nd ward".

Oka ammayini chusadu
And then it happened.
Maybe it was love at first sight emo mana Hero ki.

chuste chusadu Aa ammaye ani fix ayipoyadu anta.... ela matladali telidu, asala em chyali telidu... kani matladali!! so chinaga start chesi

Vallu Life long undali ani anipinche anta love chesukune la chesesadu anta mari elano chusedm`,

    illustration: '👀💫',
    image: '/images/the-first-look.jpg',
  },
  {
    id: 3,
    title: 'The Silent Love',
    text: `He liked her.

Kani ela matladali telidu.. Aa Ammayiki ph ldhu aa abbayiki istam ani tanaki kuda telusu kani confirmation ldhu endhuku natey mana hero direct ga chpaldhu.....

Days turned into weeks.
Weeks turned into months.

Volunteer ga aa area ki ostadu chustadu hint istadu potadu kn=ani matladadu 
hoo ela hint ichadu meku telidu kada evariki doubt rakunda vala daddy mummy ph ki whatssapp status adi privacy lo pete vadu anta Mana Hero.

The girl noticed him, but tanu chpakunda ela adugutadi matladutadi soo mana hero matladaka aa ammayi matladaka alane ayedi aa story chala days varaku.

But somehow, vala love story already start ayipoyindi anta... .`,
    illustration: '🤫💕',
    image: '/images/talking-without-talking.jpg',
    landscape: true,
  },
  {
    id: 4,
    title: 'Talking Without Talking',
    text: `The girl was an artist.

Inka em chestadi Mana hero elago matladatle aa ammayi oka artist tanu vesina drawings photo tesi status petedi oka Hint ki .

Tanu aa abbayini notice chestundi anna hint kosam. inka tana kosam kota kota arts vesedi roju 

Mana hero kuda alane chusi ardam chesukune vadu oka roju Prema chpadaniki Tanu vesina art ni asala drawing rani mana hero vesi chuspinchadu anta kakapotey aa artwork 7 years avutunaa complete cheyaldhu anta le adi inko story em chestam ok chpaka avani undav ga.

He started expressing all his feelings through WhatsApp status.

Songs.
Messages.
relate aye whatsapp status lu.

All meant for her.

And the girl would see them from her father's phone.

They were communicating… without even speaking ala ayedi chala rojulu varaku.`,
    illustration: '🎨💬',
    image: '/images/talking-without-talking-true.jpg',
    landscape: true,
  },
  {
    id: 5,
    title: 'The Confession That Wasn\'t',
    text: `One day the girl asked him directly tanu ela lag chyaledhu apatiki tanaki istam ldhu just vadu elado chapadu adigesi yes ante no chpadam anukunadi.

'Do you like me? aa msg lu status lu ani nakena ani adigesinsi '

The boy got scared.

He said no !! ayyo mek anukunara kadhu kadhu ani velipyadu.

But kindaki velaka ade metulu meda untu inka musukulo gudulata endhuku ani.

He said softly,
'Yes… Meke bhayapadi mek chapldhu ani .
Adi kuda mala whatsapp status ee petadu mana hero'`,
    illustration: '😳💕',
    image: '/images/the-confession.jpg',
  },
  {
    id: 6,
    title: 'The Night That Changed Everything',
    text: `A day before Mother's Day, something magical happened.

They finally got the chance to talk.

For the first time.

aa Ammayi vala mummy ph mothersday ki art chedam ani telusundi serious ga chestundi apudu Mana hero online lo unadu inka endhuku ini days bhada matladi istam ldhu ani chpedam anukunadi
Mana hero mamulodu kadhu ga chinna starting conversation start chesi mrng 6 varaku matladutaneeee unaru

They spoke the entire night.

About life.
About dreams.
About feelings.

And even today, they still remember that night 
Ammayiki gurthu undi anta mari mana hero ki gurthu unda ????`,

    illustration: '🌙✨',
    image: '/images/The Night That Changed Everything.png',
    landscape: true,
  },
  {
    id: 7,
    title: 'The Cute Love Days',
    text: `The first love days started from then.

    So,ala ala start ayina relation koni days ki love ayindi anta... okaritho okaru matladukune vallu mana hero aa ammayikosam roju vala intiki vele vadu evariki telikudadu ani tanu vala inti pyna nunche chusedi 
    
mana hero chala cute fellow nannu bujji ani pillu roju love u chepu naku ani adigevadu anta adigi mari pilipinchukune vadu anta cute ga .
Epudu aa cuteness ekada dachesado ammayiki telidu anta kani apdu matram goppa muddu ga matlade vadu anta .`,
    illustration: '🥰💖',
    image: '/images/lovedays.png',
  },
  {
    id: 8,
    title: 'The Break',
    text: `They started talking.
They expressed their love.

But suddenly one day, things changed.

There was a breakup.

The girl was deeply hurt.

Even when he came back,
her heart wasn't the same anymore.`,
    illustration: '💔😢',
    image: '/images/Breakup.png',
    landscape: true,
  },
  {
    id: 9,
    title: 'Years Later',
    year: '2022',
    text: `Years passed.

In 2022, ammayi Degree chestundi elago kani mala edaru matladukodam start chesaru.
kani okaru antey okarikki istam ani opukoldhu mana hero chepina ammayi tanaki intrest ldhu anatu abadam chepindi

One day inka mana hero nuv natho oka day motam matladakunda undu apudu opukunta nen antey nek istam ldhu ani... ani antadu,
Danilo em undi undipodam naku elaga istam le ga ani anukuntadi aa ammayi 

'Adi easy ee anukunadi... Oka oka hour avutunte ardam ayindi aroju tana day chala late ga ayindi min kuda hr laga.'
Epudu ayipotada matladudama anukunadi....

Tanaki mana hero antey istam mala ekada vadili velipotado bhayam... nuv vere valani ista pada nak ok nene ni pelli ochi dagara undi chesta anedi 
Andhuke oka day unta ani kuda bet kasindi matladakunda kaniiii undalekapoyidi
kani chala pantam ela ayna undali 12 aye sariki msg chesesindi 

Undaledhu ani ardam ayipoyindi 
Chepesindi Nuv antey nak istam ani

'I couldn't stay without talking to you.
I love you... ani Final ga confess chesesindi'`,
    illustration: '🔄❤️',
    image: '/images/patchup.png',
    landscape: true,
  },
  {
    id: 10,
    title: 'The Love That Stayed',
    text: `And after all those years,
Inkem undi roju matladukodam godava padadam, alagadam, titukodam.
konchem love chala misunderstandings danikanna minchina undersatnding.

ammayi college manodu bussiness inkem undi aa ammayi clg ayaka oka 5 mins ee time undedi aa 5 mins kosam mana hero vele vadu aa ammayi intlo telikunda veledi kalisedi 

Ala aa Time pass cafe vala regular ga meeting chesi spot ayindi 

And aa love that kept growing until 2026.
aa Ammayi college ayaka Hyderbad job ki velindi aa madhyalo em saradaga ldhu andi mamula godavalu kadhu eni eno break up lu 
Hyderbad velaka sir ki ammayi meda love ochindi`,
    illustration: '👫💕',
    image: '/images/meeting.png',
    landscape: true,
  },
  {
    id: 11,
    title: 'The Promise',
    year: '2025',
    text: `The girl always loved him.

aa ammayiki mana hero antey chala istam kani epudu adigina intlo valani nuve opichu naku bhayam nuv mundu untey nen chusukunta nai anevadu.
Nijam ga chusukovalisina avasaram ldhu kanisam mata kuda nen chusukunta ane vadu kadhu so ammayiki hero meda namakam undedi kadhu kani istam ga so ala undi poyedi 
tana meda tanake doubt undedi hero ki aa ammayi vala intlo opinchali antey a ammayyi chala bhada padedii ala epudu namakam ivakapodam vala... 

Aa ammayi hyd ochaka tanaki oka roju problem ochindi March 14th hero birthday ayina koni days ke aa problem vala aa ammayiki hero ki inka godava avutadi vidipotaru anukuntadi aa ammayi 
Tanadi tappu lekuna ela prove chesukovalo telika bhayam tho kopam tho first time drink chestadi tanu unconcious ayipotadi 
Vere vala vala hero ki telustadi chala bhayapadatadu papam... Edichadu anta kuda....

Inka em undadu anukuntadi hero tana prblm ni clear chesi eni years epudu chpanidi first time chptadu 

Nek em kadhu em prblm ochina nen chusukunta .... Mi intlo kuda nene opista ani ....
Tana prblm marchipoyindi anta aa ammayi chala years nunchi wait chestuna word vinadi enta varaku chusukuntado telidu kani aa mata anadu adi challu tanaki 
chala happy avutadi 

Tana kosam 2 days lo hyd ostadu oka bujji gift ichadu inka aa ammayi vatiki pakana petukone padhukuntadi panda bomma, blue penguin bomma, Pink Unicorn bomma, rabbit bomma.

Tanaki abbayi antey enta istam unna nen unna anna namakam aa abbayi epudu ivale aroju aa mata anesariki aa ammayiki em avasaram ldhu anipinchindi...

Love you Sreevaru 💕 .`,
    illustration: '💍✨',
    image: '/images/promise.jpg',
    landscape: true,
  },
  {
    id: 12,
    title: 'Still Loving',
    year: '2026',
    text: `And even today, in 2026,

those butterflies are still there.

The girl loves him alot.

chala antey chala anta... inkem undi roju chatting lu godavallu manodu Hyd ostaduntaduuu 
aa taruvata em ayindi adagadu thats secreat :)

And their story…

is still being written.`,
    illustration: '⭐💫',
    image: '/images/hyd.png',
  },
];

function Journey() {
  const navigate = useNavigate();
  const [hearts, setHearts] = useState<Array<{ id: number; left: number; delay: number }>>([]);

  useEffect(() => {
    window.scrollTo(0, 0);
    const heartElements = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
    }));
    setHearts(heartElements);
  }, []);

  return (
    <div className="bg-gradient-to-b from-slate-950 via-slate-900 to-black text-white relative overflow-hidden min-h-screen">
      {/* Floating hearts background */}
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

      {/* Main content */}
      <div className="relative z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-20 pt-24 sm:pt-36">
          {/* Page header */}
          <div className="text-center mb-12 sm:mb-20">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-pink-300 to-rose-300 bg-clip-text text-transparent">
              Our Journey
            </h1>
            <p className="text-base sm:text-lg text-gray-400">A love story in chapters</p>
          </div>

          {/* Journey cards */}
          <div className="space-y-10 sm:space-y-16">
            {chapters.map((chapter, index) => (
              <div key={chapter.id} className="group">
                {/* Card container */}
                <div className="bg-gradient-to-br from-pink-900/30 to-rose-900/30 rounded-2xl sm:rounded-3xl backdrop-blur-sm border border-pink-500/20 transition-all duration-500 hover:border-pink-500/40 overflow-hidden">
                  {/* Flex layout: text left, image right — stacks on mobile, or stacks entirely if landscape */}
                  <div className={`flex flex-col ${chapter.landscape ? '' : 'md:flex-row'}`}>
                    {/* LEFT: Text content */}
                    <div className={`${chapter.landscape ? 'w-full' : 'md:w-1/2'} p-5 sm:p-6 md:p-8 order-2 ${chapter.landscape ? '' : 'md:order-1'} flex flex-col justify-center`}>
                      {/* Title and year */}
                      <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-1 sm:mb-2">
                        <span className="text-xs sm:text-sm font-bold text-pink-400 bg-pink-900/50 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full border border-pink-500/30">
                          Chapter {chapter.id}
                        </span>
                        {chapter.year && (
                          <span className="text-xs sm:text-sm font-bold text-white bg-pink-500/70 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full">
                            {chapter.year}
                          </span>
                        )}
                      </div>

                      <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-pink-300 mb-3 sm:mb-4 mt-2 sm:mt-3">
                        {chapter.title}
                      </h2>

                      <p className="text-sm sm:text-base text-gray-300 whitespace-pre-line leading-relaxed">
                        {chapter.text}
                      </p>
                    </div>

                    {/* RIGHT/TOP: Image holder — 50% width on desktop (or 100% if landscape), full on mobile */}
                    <div className={`w-full ${chapter.landscape ? '' : 'md:w-1/2'} order-1 ${chapter.landscape ? '' : 'md:order-2'} ${chapter.image ? '' : ''}`}>
                      <div className={`relative w-full overflow-hidden flex items-center justify-center ${chapter.image
                        ? (chapter.landscape ? 'h-auto bg-black/20' : 'aspect-[3/4] sm:aspect-[4/5] md:aspect-auto md:h-full md:min-h-[350px]')
                        : 'h-48 sm:h-56 md:h-full md:min-h-[280px]'
                        } bg-gradient-to-br from-pink-950/50 via-slate-800/60 to-rose-950/50`}>
                        {chapter.image ? (
                          <img
                            src={chapter.image}
                            alt={chapter.title}
                            className={`w-full ${chapter.landscape ? 'h-auto max-h-[85vh]' : 'h-full'} object-contain object-center transition-transform duration-700 group-hover:scale-105`}
                          />
                        ) : (
                          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 sm:gap-4">
                            {/* Decorative sparkles */}
                            <div className="absolute inset-0 opacity-[0.07]">
                              <div className="absolute top-4 left-6 text-2xl sm:text-3xl">✨</div>
                              <div className="absolute top-8 right-6 text-xl sm:text-2xl">💕</div>
                              <div className="absolute bottom-8 left-4 text-xl sm:text-2xl">🌸</div>
                              <div className="absolute bottom-4 right-8 text-2xl sm:text-3xl">✨</div>
                            </div>

                            {/* Emoji illustration */}
                            <div className="text-5xl sm:text-6xl md:text-7xl filter drop-shadow-lg animate-float-gentle z-10">
                              {chapter.illustration}
                            </div>

                            {/* Placeholder hint */}
                            <div className="flex items-center gap-1.5 sm:gap-2 text-pink-400/50 z-10 mt-1">
                              <ImagePlus size={14} className="sm:w-4 sm:h-4" />
                              <span className="text-[10px] sm:text-xs font-medium tracking-wide">Add your photo here</span>
                            </div>

                            {/* Subtle border dashed effect */}
                            <div className="absolute inset-3 sm:inset-4 border-2 border-dashed border-pink-500/10 rounded-xl pointer-events-none" />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Connector between cards */}
                {index < chapters.length - 1 && (
                  <div className="flex justify-center my-6 sm:my-10">
                    <div className="flex flex-col items-center gap-1">
                      <div className="h-6 sm:h-10 w-0.5 bg-gradient-to-b from-pink-500/60 to-pink-900/20 rounded-full" />
                      <Heart className="text-pink-500/30 fill-pink-500/30" size={10} />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Aesthetic Memory Gallery Spaces */}
          <div className="mt-20 sm:mt-28">
            <div className="text-center mb-10 sm:mb-14">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4 bg-gradient-to-r from-pink-300 to-rose-300 bg-clip-text text-transparent">
                Our Precious Moments
              </h2>
              <p className="text-sm sm:text-base text-gray-400 italic">Beautiful moments captured forever</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 sm:gap-10">
              {Array.from({ length: 10 }, (_, i) => i + 1).map((item, idx) => (
                <div
                  key={item}
                  className={`group relative bg-white/10 backdrop-blur-md rounded-lg p-3 sm:p-4 pb-14 sm:pb-20 shadow-2xl border border-white/20 transition-all duration-500 hover:scale-105 hover:z-10 ${idx % 2 === 0 ? '-rotate-2 hover:rotate-0' : 'rotate-2 hover:rotate-0'}`}
                >
                  {/* Polaroid Image Holder */}
                  <div className="relative aspect-[4/5] w-full bg-black/40 rounded-sm overflow-hidden flex flex-col items-center justify-center border border-white/5">
                    <img
                      src={`/images/${item}.jpg`}
                      alt={`Memory ${item}`}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>

                  {/* Handwritten Moment Space */}
                  <div className="absolute bottom-4 sm:bottom-6 left-0 right-0 px-4 text-center">
                    <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-pink-300/20 to-transparent mb-3"></div>
                    <p className="text-pink-100 font-mono text-xs sm:text-sm italic tracking-wide">
                      {item === 1 && "The first click together... ❤️"}
                      {item === 2 && "Prati sari cafe nunchi velipotunapudu same pic adi acharam ✨"}
                      {item === 3 && "That smile says it all! 😊"}
                      {item === 4 && "First time ni bday ki meet avadam📸"}
                      {item === 5 && "Okapudu Mandi lo memories 🎨"}
                      {item === 6 && "First Beach ❤️"}
                      {item === 7 && "Tirupati kakapoyina Hyd MIni TTD❤️"}
                      {item === 9 && "Mvie Nyt:)"}
                      {item === 9 && "Marchipoleni Bhada. 🎨❤️"}
                      {item === 10 && "Aroju em ayindo manam matladakunda untene better 📸✨"}
                    </p>
                  </div>

                  {/* Pin Decor */}
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-pink-500/80 border-2 border-pink-300/50 shadow-sm flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-white/50"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA button */}
          <div className="mt-16 sm:mt-24 flex justify-center pb-8 sm:pb-4">
            <button
              onClick={() => navigate('/memories')}
              className="group inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-semibold text-white bg-gradient-to-r from-pink-500 to-rose-500 rounded-full hover:from-pink-600 hover:to-rose-600 transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-pink-500/50"
            >
              Want to see all our memories?
              <ArrowRight className="ml-2 sm:ml-3 group-hover:translate-x-1 transition-transform duration-300" size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Journey;
