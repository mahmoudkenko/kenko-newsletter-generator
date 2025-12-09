
import React, { useRef } from 'react';
import { NewsletterSection } from '../types';
import { Rocket, TrendingUp, DollarSign, Lightbulb, Target, BookOpen, Quote as QuoteIcon, Calendar, MapPin, Upload, Image as ImageIcon } from 'lucide-react';

interface Props {
  data: NewsletterSection;
  language: 'en' | 'ar';
  onUploadImage?: (section: string, file: File) => void;
}

const LABELS = {
  en: {
    weeklyReport: "KenKo Weekly Report",
    innovationDeepDive: "MENA Innovation Deep Dive",
    footer: "KenKo Weekly Report • Built for Innovators",
    macroSnapshot: "Macro Snapshot",
    thisWeek: "This Week in MENA Innovation",
    fundingTracker: "Funding Tracker",
    keyRounds: "Key Rounds & Signals",
    startupSpotlight: "Startup Spotlight",
    risingStar: "Rising Star",
    techIn60: "Tech in 60 Seconds",
    whyItMatters: "Why It Matters",
    kenkoTakeaway: "KenKo Takeaway",
    opportunityBoard: "Opportunity Board",
    highLeverage: "High-Leverage Programs",
    deadline: "Deadline",
    skillOfWeek: "Skill of the Week",
    practicalSteps: "5 Practical Steps",
    kenkoTip: "KenKo Tip",
    theProblem: "The Problem",
    theSolution: "The Solution",
    traction: "Traction",
    whyKenko: "Why KenKo Chose Them",
    backedBy: "Backed by"
  },
  ar: {
    weeklyReport: "تقرير كينكو الأسبوعي",
    innovationDeepDive: "تعمق في ابتكارات الشرق الأوسط",
    footer: "تقرير كينكو الأسبوعي • صُنع للمبتكرين",
    macroSnapshot: "نظرة عامة على السوق",
    thisWeek: "ابتكارات هذا الأسبوع في المنطقة",
    fundingTracker: "تتبع التمويل",
    keyRounds: "جولات استثمارية وإشارات",
    startupSpotlight: "شركة تحت الضوء",
    risingStar: "نجم صاعد",
    techIn60: "التكنولوجيا في 60 ثانية",
    whyItMatters: "لماذا هذا مهم؟",
    kenkoTakeaway: "رؤية كينكو",
    opportunityBoard: "لوحة الفرص",
    highLeverage: "برامج عالية التأثير",
    deadline: "الموعد النهائي",
    skillOfWeek: "مهارة الأسبوع",
    practicalSteps: "5 خطوات عملية",
    kenkoTip: "نصيحة كينكو",
    theProblem: "المشكلة",
    theSolution: "الحل",
    traction: "الإنجازات والأرقام",
    whyKenko: "لماذا اختارتها كينكو",
    backedBy: "بدعم من"
  }
};

const UploadButton: React.FC<{ section: string; onUpload?: (section: string, file: File) => void }> = ({ section, onUpload }) => {
  const inputRef = useRef<HTMLInputElement>(null);
  
  if (!onUpload) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onUpload(section, e.target.files[0]);
    }
  };

  return (
    <div className="absolute top-2 right-2 z-50">
       <button 
         onClick={() => inputRef.current?.click()}
         className="bg-black/80 hover:bg-kenko-orange text-white hover:text-black p-2 rounded-full border border-white/20 transition-all opacity-50 hover:opacity-100"
         title="Upload Image"
       >
         <Upload size={16} />
       </button>
       <input 
         type="file" 
         ref={inputRef} 
         className="hidden" 
         accept="image/*" 
         onChange={handleChange} 
       />
    </div>
  );
};

const SectionImage: React.FC<{ url?: string; showPlaceholder?: boolean }> = ({ url, showPlaceholder = false }) => {
  if (!url && !showPlaceholder) return null;
  
  if (!url && showPlaceholder) {
    return (
      <div className="mb-6 rounded-xl overflow-hidden border-2 border-dashed border-zinc-800 bg-zinc-900/30 p-8 flex flex-col items-center justify-center">
        <ImageIcon className="w-12 h-12 text-zinc-700 mb-2" />
        <p className="text-zinc-600 text-sm">Image placeholder - Upload or regenerate to add visual</p>
      </div>
    );
  }
  
  return (
    <div className="mb-6 rounded-xl overflow-hidden border border-zinc-800 shadow-xl">
      <img src={url} alt="Section visual" className="w-full h-auto object-cover max-h-[400px]" />
    </div>
  );
};

const NewsletterView: React.FC<Props> = ({ data, language, onUploadImage }) => {
  const isRTL = language === 'ar';
  const fontClass = isRTL ? 'font-arabic' : 'font-brand';
  const txt = LABELS[language];
  const dir = isRTL ? 'rtl' : 'ltr';

  // Helper for Start/End alignment
  const textStart = isRTL ? 'text-right' : 'text-left';
  const borderStart = isRTL ? 'border-r-4 pr-6' : 'border-l-4 pl-6';

  return (
    <div dir={dir} className={`bg-kenko-black rounded-3xl overflow-hidden shadow-2xl border border-zinc-800 ${fontClass} text-gray-300 w-full`}>
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-kenko-orange to-kenko-red p-1">
        <div className="bg-kenko-black p-8 md:p-12 relative overflow-hidden">
           {/* Background Graphic */}
           <div className={`absolute top-0 ${isRTL ? 'left-0' : 'right-0'} p-4 opacity-10 transform ${isRTL ? '-scale-x-100' : ''}`}>
              <Rocket size={200} />
           </div>
           
           <div className="relative z-10">
             <h3 className={`text-kenko-orange font-bold uppercase tracking-widest text-sm mb-2 ${textStart}`}>{txt.weeklyReport}</h3>
             <h1 className={`text-4xl md:text-5xl font-bold text-white mb-4 ${textStart}`}>{txt.innovationDeepDive}</h1>
             <div className={`flex items-center gap-2 text-gray-400 ${isRTL ? 'flex-row' : ''}`}>
               <Calendar size={18} />
               <span>{data.weekOf}</span>
             </div>
           </div>
        </div>
      </div>

      <div className="p-8 md:p-12 space-y-16">
        
        {/* Intro */}
        {data.introText && (
          <p className={`text-xl text-white font-light italic ${borderStart} border-kenko-orange ${textStart}`}>
            {data.introText}
          </p>
        )}

        {/* 1. Macro Snapshot */}
        <section className="relative group/section">
          <SectionHeader icon={<TrendingUp />} title={txt.macroSnapshot} subtitle={txt.thisWeek} isRTL={isRTL} />
          <UploadButton section="macroSnapshot" onUpload={onUploadImage} />
          <SectionImage url={data.macroSnapshot.imageUrl} />
          
          <div className="grid gap-6 mt-6">
            {data.macroSnapshot.items.map((item, idx) => {
              const CardWrapper = item.sourceUrl ? 'a' : 'div';
              const cardProps = item.sourceUrl ? { href: item.sourceUrl, target: '_blank', rel: 'noopener noreferrer' } : {};
              return (
                <CardWrapper key={idx} {...cardProps} className={`bg-zinc-900/50 border border-zinc-800 p-5 rounded-xl hover:border-kenko-orange/50 transition-all ${item.sourceUrl ? 'cursor-pointer hover:scale-[1.02] hover:shadow-xl' : ''} ${textStart} block`}>
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <Badge color="orange">{item.country}</Badge>
                    <Badge color="red">{item.category}</Badge>
                  </div>
                  <h4 className={`text-white font-bold text-lg mb-1 ${textStart}`}>{item.headline}</h4>
                  <p className={`text-sm text-gray-400 ${textStart}`}>{item.description}</p>
                </CardWrapper>
              );
            })}
          </div>
        </section>

        {/* 2. Funding Tracker */}
        <section className="relative group/section">
          <SectionHeader icon={<DollarSign />} title={txt.fundingTracker} subtitle={txt.keyRounds} isRTL={isRTL} />
          <UploadButton section="fundingTracker" onUpload={onUploadImage} />
          <SectionImage url={data.fundingTracker.imageUrl} />

          <div className="space-y-6 mt-6">
            {data.fundingTracker.items.map((item, idx) => {
              const CardWrapper = item.sourceUrl ? 'a' : 'div';
              const cardProps = item.sourceUrl ? { href: item.sourceUrl, target: '_blank', rel: 'noopener noreferrer' } : {};
              return (
                <CardWrapper key={idx} {...cardProps} className={`bg-zinc-900 rounded-xl ${isRTL ? 'border-r-4' : 'border-l-4'} border-kenko-coral p-5 transition-all ${item.sourceUrl ? 'cursor-pointer hover:scale-[1.01] hover:shadow-xl hover:border-kenko-orange' : ''} block`}>
                   <div className="flex flex-wrap justify-between items-start gap-4 mb-3">
                      <div className={textStart}>
                        <h3 className="text-xl font-bold text-white flex items-center gap-2">
                           {item.name} <span className="text-zinc-500 font-normal text-base">|</span> <span className="text-zinc-500 font-normal text-base">{item.country}</span>
                        </h3>
                        <div className={`flex gap-2 mt-1 text-sm text-kenko-orange ${isRTL ? 'flex-row' : ''}`}>
                           <span>{item.amount}</span> • <span>{item.stage}</span> • <span>{item.sector}</span>
                        </div>
                      </div>
                      <div className="bg-black/40 px-3 py-1 rounded text-xs text-gray-400 border border-zinc-800">
                        {txt.backedBy}: {item.investors}
                      </div>
                   </div>
                   <p className={`text-sm text-gray-300 leading-relaxed ${textStart}`}>{item.description}</p>
                </CardWrapper>
              );
            })}
          </div>
        </section>

        {/* 3. Startup Spotlight */}
        <section className="relative group/section">
          <SectionHeader icon={<Lightbulb />} title={txt.startupSpotlight} subtitle={txt.risingStar} isRTL={isRTL} />
          <UploadButton section="startupSpotlight" onUpload={onUploadImage} />

          {data.startupSpotlight.sourceUrl ? (
            <a href={data.startupSpotlight.sourceUrl} target="_blank" rel="noopener noreferrer" className="block mt-6 bg-gradient-to-br from-zinc-900 to-black border border-zinc-800 rounded-2xl p-6 md:p-8 relative overflow-hidden group cursor-pointer hover:border-kenko-orange/50 transition-all hover:scale-[1.01]">
              <div className={`absolute top-0 ${isRTL ? 'left-0 -ml-16' : 'right-0 -mr-16'} w-32 h-32 bg-kenko-orange/10 rounded-full blur-3xl -mt-16 group-hover:bg-kenko-orange/20 transition-all duration-700 pointer-events-none`}></div>
              
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-6">
                   <div className="h-12 w-12 bg-kenko-white rounded-lg flex items-center justify-center text-black font-bold text-xl shrink-0">
                     {data.startupSpotlight.name.charAt(0)}
                   </div>
                   <div className={textStart}>
                     <h3 className="text-3xl font-bold text-white">{data.startupSpotlight.name}</h3>
                     <div className="flex items-center gap-1 text-sm text-gray-400">
                       <MapPin size={14} /> {data.startupSpotlight.country}
                     </div>
                   </div>
                </div>
                <SectionImage url={data.startupSpotlight.imageUrl} />
          ) : (
            <div className="mt-6 bg-gradient-to-br from-zinc-900 to-black border border-zinc-800 rounded-2xl p-6 md:p-8 relative overflow-hidden group">
              <div className={`absolute top-0 ${isRTL ? 'left-0 -ml-16' : 'right-0 -mr-16'} w-32 h-32 bg-kenko-orange/10 rounded-full blur-3xl -mt-16 group-hover:bg-kenko-orange/20 transition-all duration-700 pointer-events-none`}></div>
              
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-6">
                   <div className="h-12 w-12 bg-kenko-white rounded-lg flex items-center justify-center text-black font-bold text-xl shrink-0">
                     {data.startupSpotlight.name.charAt(0)}
                   </div>
                   <div className={textStart}>
                     <h3 className="text-3xl font-bold text-white">{data.startupSpotlight.name}</h3>
                     <div className="flex items-center gap-1 text-sm text-gray-400">
                       <MapPin size={14} /> {data.startupSpotlight.country}
                     </div>
                   </div>
                </div>
                <SectionImage url={data.startupSpotlight.imageUrl} />

                <div className="grid md:grid-cols-2 gap-8 mt-6">
                  <div className={`space-y-4 ${textStart}`}>
                     <SpotlightField label={txt.theProblem} value={data.startupSpotlight.problem} />
                     <SpotlightField label={txt.theSolution} value={data.startupSpotlight.solution} />
                     <SpotlightField label={txt.traction} value={data.startupSpotlight.traction} />
                  </div>
                  <div className={`space-y-4 ${textStart}`}>
                    <div className="bg-zinc-950 border border-zinc-800 p-4 rounded-xl">
                      <h5 className="text-kenko-orange font-bold text-sm mb-2 uppercase">{txt.whyKenko}</h5>
                      <p className="text-sm">{data.startupSpotlight.whyChosen}</p>
                    </div>
                     <div className="bg-kenko-orange/10 border border-kenko-orange/30 p-4 rounded-xl">
                      <h5 className="text-kenko-white font-bold text-sm mb-2 uppercase flex items-center gap-2">
                         <Target size={16} /> {txt.kenkoTakeaway}
                      </h5>
                      <p className="text-sm text-kenko-orange">{data.startupSpotlight.takeaway}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          {data.startupSpotlight.sourceUrl ? '</a>' : '</div>'}
        </section>

        {/* 4. Tech Trends */}
        <section className="relative group/section">
          <SectionHeader icon={<Rocket />} title={txt.techIn60} subtitle={data.techTrends.topic} isRTL={isRTL} />
          <UploadButton section="techTrends" onUpload={onUploadImage} />
          <SectionImage url={data.techTrends.imageUrl} />
          
          {data.techTrends.sourceUrl ? (
            <a href={data.techTrends.sourceUrl} target="_blank" rel="noopener noreferrer" className={`block mt-6 border-t border-b border-zinc-800 py-6 ${textStart} hover:border-kenko-orange/50 transition-all cursor-pointer`}>
              <h3 className="text-xl font-bold text-white mb-2">{data.techTrends.whatHappened}</h3>
              
              <div className="grid md:grid-cols-2 gap-6 mt-4">
                 <div>
                    <span className="text-xs uppercase tracking-wider text-gray-500 font-bold">{txt.whyItMatters}</span>
                    <p className="mt-1">{data.techTrends.whyItMatters}</p>
                 </div>
                 <div>
                    <span className="text-xs uppercase tracking-wider text-kenko-coral font-bold">{txt.kenkoTakeaway}</span>
                    <p className="mt-1 text-white">{data.techTrends.kenkoTakeaway}</p>
                 </div>
              </div>
            </a>
          ) : (
            <div className={`mt-6 border-t border-b border-zinc-800 py-6 ${textStart}`}>
              <h3 className="text-xl font-bold text-white mb-2">{data.techTrends.whatHappened}</h3>
              
              <div className="grid md:grid-cols-2 gap-6 mt-4">
                 <div>
                    <span className="text-xs uppercase tracking-wider text-gray-500 font-bold">{txt.whyItMatters}</span>
                    <p className="mt-1">{data.techTrends.whyItMatters}</p>
                 </div>
                 <div>
                    <span className="text-xs uppercase tracking-wider text-kenko-coral font-bold">{txt.kenkoTakeaway}</span>
                    <p className="mt-1 text-white">{data.techTrends.kenkoTakeaway}</p>
                 </div>
              </div>
            </div>
          )}
        </section>

        {/* 5. Opportunity Board */}
        <section>
          <SectionHeader icon={<Target />} title={txt.opportunityBoard} subtitle={txt.highLeverage} isRTL={isRTL} />
          
          <div className="grid md:grid-cols-2 gap-4 mt-6">
            {data.opportunityBoard.items.map((op, idx) => {
              const CardWrapper = op.sourceUrl ? 'a' : 'div';
              const cardProps = op.sourceUrl ? { href: op.sourceUrl, target: '_blank', rel: 'noopener noreferrer' } : {};
              return (
                <CardWrapper key={idx} {...cardProps} className={`bg-zinc-900 p-5 rounded-xl border border-zinc-800 flex flex-col justify-between hover:-translate-y-1 transition-transform duration-300 ${op.sourceUrl ? 'cursor-pointer hover:border-kenko-orange hover:shadow-xl' : ''} ${textStart} block`}>
                   <div>
                     <div className="flex justify-between items-start mb-2">
                       <span className="text-xs font-bold text-kenko-orange border border-kenko-orange/30 px-2 py-0.5 rounded-full">{op.type}</span>
                       <span className="text-xs text-gray-500">{txt.deadline}: {op.deadline}</span>
                     </div>
                     <h4 className="text-white font-bold text-lg leading-tight mb-2">{op.name}</h4>
                     <p className="text-sm text-gray-400 line-clamp-2">{op.description}</p>
                   </div>
                </CardWrapper>
              );
            })}
          </div>
        </section>

        {/* 6. Skill of the Week */}
        <section>
          <SectionHeader icon={<BookOpen />} title={txt.skillOfWeek} subtitle={data.skillOfWeek.title} isRTL={isRTL} />
          <div className="mt-6 bg-zinc-900 p-6 md:p-8 rounded-2xl border-2 border-dashed border-zinc-800">
            <div className={`grid md:grid-cols-3 gap-8 ${textStart}`}>
               <div className="md:col-span-2">
                  <h4 className="text-white font-bold text-lg mb-4">{txt.practicalSteps}</h4>
                  <ul className="space-y-3">
                    {data.skillOfWeek.steps.map((step, i) => (
                      <li key={i} className="flex gap-3 text-sm">
                        <span className="bg-zinc-800 text-kenko-orange font-bold w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-xs">
                          {i + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
               </div>
               <div className="bg-black p-4 rounded-xl border border-zinc-800 h-fit">
                 <h5 className="text-kenko-coral font-bold text-sm mb-2">{txt.kenkoTip}</h5>
                 <p className="text-sm italic">"{data.skillOfWeek.kenkoTip}"</p>
               </div>
            </div>
          </div>
        </section>

        {/* 7. Quote */}
        <section className="flex justify-center py-8">
          <div className="text-center max-w-2xl">
            <QuoteIcon className="w-8 h-8 text-kenko-orange mx-auto mb-4 opacity-50" />
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">"{data.quote.text}"</h2>
            <p className="text-kenko-coral font-medium">— {data.quote.author}</p>
          </div>
        </section>

      </div>
      
      {/* Footer */}
      <div className="bg-black border-t border-zinc-900 p-8 text-center text-xs text-gray-600 font-bold uppercase tracking-widest">
         {txt.footer}
      </div>
    </div>
  );
};

const SectionHeader: React.FC<{ icon: React.ReactNode; title: string; subtitle: string; isRTL: boolean }> = ({ icon, title, subtitle, isRTL }) => (
  // Force flex alignment based on direction
  <div className={`flex items-center gap-4 mb-2 ${isRTL ? 'flex-row text-right' : 'flex-row text-left'}`}>
    <div className="p-2 bg-gradient-to-br from-kenko-orange to-kenko-red rounded-lg text-black shrink-0">
      {React.cloneElement(icon as React.ReactElement<any>, { size: 20 })}
    </div>
    <div>
      <h2 className="text-2xl font-bold text-white leading-none">{title}</h2>
      <p className="text-gray-500 text-sm mt-1">{subtitle}</p>
    </div>
  </div>
);

const Badge: React.FC<{ color: 'orange' | 'red'; children: React.ReactNode }> = ({ color, children }) => {
  const styles = color === 'orange' 
    ? 'bg-kenko-orange/10 text-kenko-orange border-kenko-orange/20'
    : 'bg-kenko-coral/10 text-kenko-coral border-kenko-coral/20';
    
  return (
    <span className={`text-xs px-2 py-0.5 rounded border font-bold uppercase tracking-wide ${styles}`}>
      {children}
    </span>
  );
};

const SpotlightField: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div>
    <span className="text-xs text-gray-500 uppercase tracking-wider font-bold block mb-1">{label}</span>
    <p className="text-sm leading-snug">{value}</p>
  </div>
);

export default NewsletterView;