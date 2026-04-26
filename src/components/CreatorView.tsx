import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Copy, Check, ArrowRight } from 'lucide-react';
import { GiftData, encodeGift } from '../lib/types';

export function CreatorView() {
  const [formData, setFormData] = useState<Omit<GiftData, 'theme'> & { theme: GiftData['theme'] }>({
    to: '',
    message: '',
    sender: '',
    isAnonymous: false,
    theme: 'pink',
  });
  
  const [generatedLink, setGeneratedLink] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.to || !formData.message) return;
    
    const hash = encodeGift(formData);
    const url = `${window.location.origin}${window.location.pathname}#gift=${hash}`;
    setGeneratedLink(url);
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(generatedLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy', err);
    }
  };

  const themes: { id: GiftData['theme']; label: string; bg: string; activeBorder: string; hover: string; text: string }[] = [
    { id: 'pink', label: 'Sweet Pink', bg: 'bg-[#FFEBEE]', activeBorder: 'border-[#FF3366]', hover: 'hover:border-[#FF3366]', text: 'text-[#FF3366]' },
    { id: 'purple', label: 'Neon Purple', bg: 'bg-[#F3E5F5]', activeBorder: 'border-[#9C27B0]', hover: 'hover:border-[#9C27B0]', text: 'text-[#9C27B0]' },
    { id: 'blue', label: 'Dreamy Blue', bg: 'bg-[#E3F2FD]', activeBorder: 'border-[#3399FF]', hover: 'hover:border-[#3399FF]', text: 'text-[#3399FF]' },
  ];

  return (
    <div className="w-full max-w-xl mx-auto py-12 px-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-[40px] border-4 border-black p-8 sm:p-10 relative flex flex-col shadow-[8px_8px_0px_0px_#FF3366]"
      >
        <div className="absolute -top-4 -right-4 bg-[#FFD700] border-2 border-black px-4 py-2 rounded-full font-black text-xs rotate-6">
          CREATE A SPARK
        </div>

        <div className="mb-8">
          <h2 className="text-4xl font-black tracking-tighter leading-none mb-2 text-[#2D2D2D]">GIFT YOUR <span className="text-[#FF3366]">CRUSH</span></h2>
          <p className="text-gray-500 font-bold uppercase text-[10px] tracking-widest">Choose a vibe and let us do the rest</p>
        </div>

        <form onSubmit={handleGenerate} className="space-y-6 relative flex-1">
          <div className="space-y-2">
            <label className="font-bold text-xs uppercase tracking-widest text-[#2D2D2D] block ml-1">Pour qui ?</label>
            <input 
              type="text"
              required
              placeholder="Le nom de la personne"
              className="w-full bg-[#F8F9FA] border-2 border-transparent focus:border-[#FF3366] rounded-2xl px-4 py-4 text-[#2D2D2D] font-bold placeholder:font-normal placeholder:text-gray-400 focus:outline-none transition-all"
              value={formData.to}
              onChange={(e) => setFormData({...formData, to: e.target.value})}
            />
          </div>

          <div className="space-y-2">
            <label className="font-bold text-xs uppercase tracking-widest text-[#2D2D2D] block ml-1">Ton message secret</label>
            <textarea 
              required
              placeholder="Avoue-lui tout..."
              rows={4}
              className="w-full bg-[#F8F9FA] border-2 border-transparent focus:border-[#FF3366] rounded-2xl px-4 py-4 text-[#2D2D2D] font-bold placeholder:font-normal placeholder:text-gray-400 focus:outline-none transition-all resize-none"
              value={formData.message}
              onChange={(e) => setFormData({...formData, message: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="font-bold text-xs uppercase tracking-widest text-[#2D2D2D] block ml-1">De la part de</label>
              <input 
                type="text"
                placeholder="Ton nom (optionnel)"
                disabled={formData.isAnonymous}
                className="w-full bg-[#F8F9FA] border-2 border-transparent focus:border-[#FF3366] rounded-2xl px-4 py-4 text-[#2D2D2D] font-bold placeholder:font-normal placeholder:text-gray-400 focus:outline-none transition-all disabled:opacity-50"
                value={formData.sender}
                onChange={(e) => setFormData({...formData, sender: e.target.value})}
              />
            </div>

            <div className="flex flex-col justify-center gap-2 pt-0 sm:pt-6">
              <label className="flex items-center gap-3 cursor-pointer group w-fit">
                <input
                  type="checkbox"
                  className="hidden"
                  checked={formData.isAnonymous}
                  onChange={(e) => setFormData({...formData, isAnonymous: e.target.checked})}
                />
                <div className={`relative w-12 h-6 transition-colors rounded-full border-2 border-black ${formData.isAnonymous ? 'bg-[#FF3366]' : 'bg-[#E0E0E0]'}`}>
                  <div className={`absolute left-0.5 top-0.5 w-4 h-4 rounded-full bg-white transition-transform ${formData.isAnonymous ? 'translate-x-6' : 'translate-x-0'}`}/>
                </div>
                <span className="font-bold text-xs uppercase tracking-widest text-gray-500 group-hover:text-[#2D2D2D] transition-colors">
                  Anonyme
                </span>
              </label>
            </div>
          </div>

          <div className="space-y-2 pt-2">
            <label className="font-bold text-xs uppercase tracking-widest text-[#2D2D2D] block ml-1">Couleur de l'ambiance</label>
            <div className="grid grid-cols-3 gap-3">
              {themes.map(t => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setFormData({...formData, theme: t.id})}
                  className={`h-16 rounded-2xl flex flex-col items-center justify-center gap-1 transition-all border-2 ${t.bg} ${formData.theme === t.id ? t.activeBorder : 'border-transparent ' + t.hover}`}
                >
                  <span className={`text-xs font-black uppercase ${t.text}`}>{t.label}</span>
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={!formData.to || !formData.message}
            className="w-full mt-8 bg-[#FF3366] text-white py-5 rounded-[24px] font-black text-xl uppercase shadow-[0px_8px_0px_0px_#B91C44] transition-all active:translate-y-2 active:shadow-[0px_0px_0px_0px_#B91C44] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            <span>Créer le cadeau</span>
            <Sparkles className="w-5 h-5" />
          </button>
        </form>

        <AnimatePresence>
          {generatedLink && (
            <motion.div 
              initial={{ opacity: 0, height: 0, marginTop: 0 }}
              animate={{ opacity: 1, height: 'auto', marginTop: 32 }}
              exit={{ opacity: 0, height: 0, marginTop: 0 }}
              className="overflow-hidden"
            >
              <div className="bg-[#FFF0F3] border-2 border-[#FF3366] rounded-3xl p-6 space-y-4">
                <h3 className="font-black text-[#FF3366] uppercase text-lg">
                  Ton lien magique est prêt !
                </h3>
                <p className="text-xs text-gray-600 font-medium leading-relaxed">
                  Copie ce lien et envoie-le à ton crush. Quand iel cliquera dessus, iel devra déverrouiller le message.
                </p>
                
                <div className="flex gap-2">
                  <div className="flex-1 overflow-x-auto bg-white border-2 border-black rounded-xl p-3 text-xs font-bold text-[#2D2D2D] whitespace-nowrap scrollbar-hide">
                    {generatedLink}
                  </div>
                  <button
                    onClick={copyToClipboard}
                    className="bg-black hover:bg-gray-800 transition-colors p-3 rounded-xl text-white shrink-0 shadow-[0_4px_0_0_#2D2D2D] active:translate-y-1 active:shadow-none"
                    title={copied ? "Copié !" : "Copier le lien"}
                  >
                    {copied ? <Check className="w-4 h-4 text-[#FFD700]" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
                
                <a 
                  href={generatedLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex justify-center items-center gap-2 w-full text-xs text-[#FF3366] hover:text-[#B91C44] font-black uppercase tracking-widest mt-4 py-2 transition-colors"
                >
                  Tester le cadeau 
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </motion.div>
    </div>
  );
}
