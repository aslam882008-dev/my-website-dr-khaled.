
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, Award, BookOpen, GraduationCap, Star, ChevronLeft, MapPin, Phone, Mail, X, ZoomIn } from "lucide-react";
import { Link } from "react-router-dom";

const StomachLogo = ({ className = "w-12 h-12", color1 = "#9C7BEA", color2 = "#BFA8E6" }: { className?: string; color1?: string; color2?: string }) => (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={color1} />
                <stop offset="100%" stopColor={color2} />
            </linearGradient>
        </defs>
        <motion.path
            d="M50 20C30 20 20 40 20 60C20 80 40 90 60 80C80 70 85 45 70 30C65 25 55 20 50 20Z"
            stroke="url(#logoGradient)"
            strokeWidth="3"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
        />
    </svg>
);

export default function DoctorBio() {
    const [selectedCert, setSelectedCert] = useState<{ title: string; img: string } | null>(null);

    return (
        <div className="min-h-screen bg-medical-bg font-sans selection:bg-medical-blue/10 selection:text-medical-blue overflow-x-hidden text-right" dir="rtl">
            {/* Header / Navbar */}
            <nav className="fixed top-0 inset-x-0 z-50 px-6 md:px-16 py-6 flex justify-between items-center bg-medical-bg/80 backdrop-blur-2xl border-b border-white/5 shadow-sm">
                <Link to="/" className="flex items-center gap-4 group cursor-pointer">
                    <img 
                        src="https://lh3.googleusercontent.com/d/1ODTav3D3teommV_1uyHRCN9ShZHDs--R" 
                        alt="Logo" 
                        className="w-10 h-10 md:w-12 md:h-12 object-contain"
                        referrerPolicy="no-referrer"
                    />
                    <div className="flex flex-col">
                        <span className="text-2xl font-black tracking-tight text-white group-hover:text-medical-cyan transition-colors leading-none">د. خالد الأمير</span>
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">Surgical Excellence</span>
                    </div>
                </Link>
                <Link to="/" className="flex items-center gap-2 text-white font-bold hover:text-medical-cyan transition-colors">
                    <ArrowLeft size={20} className="rotate-180" />
                    <span>العودة للرئيسية</span>
                </Link>
            </nav>

            <main className="pt-32 pb-24 px-6 md:px-20">
                <div className="max-w-7xl mx-auto">
                    {/* Hero Section of Bio */}
                    <div className="grid lg:grid-cols-2 gap-20 items-start">
                        {/* Image Column */}
                        <motion.div 
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            className="relative"
                        >
                            <div className="absolute -inset-10 bg-medical-primary/20 rounded-full blur-[100px] -z-10" />
                            <div className="rounded-[4rem] overflow-hidden border border-white/10 shadow-2xl bg-medical-bg-alt aspect-[4/5] relative group">
                                <img 
                                    src="https://lh3.googleusercontent.com/d/1QFBMzaSZiz2P4E_GlSNW23DMyRRbRtsM" 
                                    alt="دكتور خالد الأمير" 
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                                    referrerPolicy="no-referrer"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-medical-bg via-transparent to-transparent opacity-60" />
                            </div>
                            
                            {/* Floating Stats */}
                            <motion.div 
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 }}
                                className="absolute -bottom-10 -right-10 p-10 bg-medical-bg-alt/90 backdrop-blur-2xl border border-white/10 rounded-[3rem] shadow-2xl text-center"
                            >
                                <div className="text-4xl font-black text-white mb-1 tracking-tight">15+</div>
                                <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none">عاماً من الخبرة</div>
                            </motion.div>
                        </motion.div>

                        {/* Info Column */}
                        <motion.div 
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="space-y-12"
                        >
                            <div>
                                <div className="inline-flex items-center gap-3 px-6 py-2 bg-medical-cyan/10 text-medical-cyan rounded-full text-[11px] font-black uppercase tracking-[0.2em] border border-medical-cyan/20 mb-8 mt-4">
                                    <Star size={14} className="text-medical-cyan" />
                                    الأكفأ في جراحات السمنة
                                </div>
                                <h1 className="text-5xl md:text-7xl font-black text-white leading-tight tracking-tight mb-6">
                                    دكتور <br/>
                                    <span className="text-gradient">خالد الأمير</span>
                                </h1>
                                <p className="text-2xl font-bold text-slate-300 leading-relaxed">
                                    استشاري جراحات السمنة المفرطة والمناظير
                                </p>
                            </div>

                            <p className="text-xl text-slate-400 font-medium leading-relaxed bg-white/5 p-8 rounded-[2.5rem] border border-white/10">
                                يُعد د. خالد الأمير من الأطباء المتخصصين في مجال جراحات السمنة المفرطة وجراحات المناظير، حيث يمتلك خبرة إكلينيكية وجراحية تمتد لأكثر من 10 سنوات في هذا المجال، مع سجل حافل من العمليات الناجحة باستخدام أحدث التقنيات الجراحية المعتمدة عالميًا.
                            </p>

                            <div className="space-y-8">
                                <div className="p-8 rounded-[2.5rem] bg-white/5 border border-white/10 flex items-start gap-6 hover:bg-white/10 transition-colors cursor-default">
                                    <div className="w-14 h-14 rounded-2xl bg-medical-cyan/10 flex items-center justify-center border border-medical-cyan/20 shrink-0">
                                        <GraduationCap className="text-medical-cyan" size={28} />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-white mb-4">المؤهلات العلمية</h3>
                                        <ul className="space-y-4">
                                            <li className="text-slate-400 font-medium leading-relaxed flex items-center gap-3">
                                                <div className="w-1.5 h-1.5 rounded-full bg-medical-cyan shrink-0" />
                                                ماجستير الجراحة العامة والمناظير – جامعة عين شمس
                                            </li>
                                            <li className="text-slate-400 font-medium leading-relaxed flex items-center gap-3">
                                                <div className="w-1.5 h-1.5 rounded-full bg-medical-cyan shrink-0" />
                                                دكتوراه الجراحة العامة والمناظير – جامعة بني سويف
                                            </li>
                                            <li className="text-slate-400 font-medium leading-relaxed flex items-center gap-3">
                                                <div className="w-1.5 h-1.5 rounded-full bg-medical-cyan shrink-0" />
                                                خريج كلية الطب – جامعة القاهرة (القصر العيني)
                                            </li>
                                        </ul>
                                    </div>
                                </div>

                                <div className="p-8 rounded-[2.5rem] bg-white/5 border border-white/10 flex items-start gap-6 hover:bg-white/10 transition-colors cursor-default">
                                    <div className="w-14 h-14 rounded-2xl bg-medical-secondary/10 flex items-center justify-center border border-medical-secondary/20 shrink-0">
                                        <Award className="text-medical-secondary" size={28} />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-white mb-4">العضويات المهنية</h3>
                                        <ul className="space-y-4">
                                            <li className="text-slate-400 font-medium flex items-center gap-3">
                                                <div className="w-1.5 h-1.5 rounded-full bg-medical-secondary shrink-0" />
                                                عضو الجمعية المصرية لجراحات مناظير البطن
                                            </li>
                                            <li className="text-slate-400 font-medium flex items-center gap-3">
                                                <div className="w-1.5 h-1.5 rounded-full bg-medical-secondary shrink-0" />
                                                عضو الجمعية المصرية للجراحين
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            <p className="text-lg text-slate-300 font-bold leading-relaxed border-r-4 border-medical-accent/50 pr-6 py-2">
                                يتميز الدكتور خالد الأمير باهتمامه الدقيق بسلامة المريض، واستخدام أحدث أساليب الجراحة الحديثة التي تساعد على تقليل المضاعفات وتسريع فترة التعافي، مع تقديم متابعة طبية متكاملة قبل وبعد العمليات لضمان أفضل النتائج.
                            </p>
                        </motion.div>
                    </div>

                    {/* Certificates Section */}
                    <section className="mt-40">
                        <div className="text-center mb-20">
                            <div className="inline-flex items-center gap-3 px-6 py-2 bg-medical-cyan/10 text-medical-cyan rounded-full text-[11px] font-black uppercase tracking-[0.2em] border border-medical-cyan/20 mb-6">
                                <BookOpen size={14} className="text-medical-cyan" />
                                الاعتمادات الدولية
                            </div>
                            <h2 className="text-4xl md:text-6xl font-black text-white">الشهادات والاعتمادات</h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                            {[
                                { title: "شهادة تقدير وتفوق", issuer: "التميز في الجراحة", img: "https://lh3.googleusercontent.com/d/12OFbXbgiR6BNj1yvtKImZlZvzw-Oa0t4" },
                                { title: "شهادة اعتماد طبية", issuer: "اعتمادات الجراحة", img: "https://lh3.googleusercontent.com/d/1gfDB1M7jm0XrTQtJuYw1YjAemzTDQNLc" },
                                { title: "شهادة في الجراحة المتقدمة", issuer: "اعتماد الجراحة العامة", img: "https://lh3.googleusercontent.com/d/1g8DW6SDGILDIdr3vcnsgUFIqHcOFzW8M" },
                                { title: "دورة جراحات المناظير المتقدمة", issuer: "شهادة معتمدة في المناظير", img: "https://lh3.googleusercontent.com/d/1X3TxIZM7FcWRm0mKW6Wim7m8KVM7LdkQ" },
                                { title: "حضور مؤتمر الجمعية المصرية", issuer: "بالتعاون مع الاتحاد الدولي IFSO", img: "https://lh3.googleusercontent.com/d/1rP45jx81utRaTi8chLNRiHfSpvtNF6Vk" },
                                { title: "عضوية الجمعية المصرية", issuer: "جراحات مناظير البطن", img: "https://lh3.googleusercontent.com/d/1VnENUrVqZu4TnS8i21DgoMmztYiBY0Zk" },
                            ].map((cert, i) => (
                                <motion.div 
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    whileHover={{ y: -10 }}
                                    className="group cursor-pointer"
                                    onClick={() => setSelectedCert(cert)}
                                >
                                    <div className="relative rounded-[2.5rem] overflow-hidden border border-white/10 bg-medical-bg-alt aspect-[4/3] mb-6">
                                        <img src={cert.img} alt={cert.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-60" />
                                        <div className="absolute inset-0 bg-medical-bg/20 group-hover:bg-transparent transition-colors" />
                                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                            <div className="px-6 py-3 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-white font-bold flex items-center gap-2">
                                                <ZoomIn size={18} />
                                                عرض الشهادة بالكامل
                                            </div>
                                        </div>
                                    </div>
                                    <h4 className="text-xl font-bold text-white mb-1 group-hover:text-medical-cyan transition-colors">{cert.title}</h4>
                                    <p className="text-slate-500 text-sm font-bold uppercase tracking-widest">{cert.issuer}</p>
                                </motion.div>
                            ))}
                        </div>
                    </section>
                </div>
            </main>

            {/* Simple Footer for Bio Page */}
            <footer className="py-20 px-6 md:px-20 border-t border-white/5 bg-medical-bg-alt">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
                    <div className="flex items-center gap-4">
                        <StomachLogo className="w-12 h-12" color1="#5A4FCF" color2="#F08A8A" />
                        <span className="text-2xl font-black text-white">د. خالد الأمير</span>
                    </div>
                    <div className="flex items-center gap-8">
                        <a href="tel:+20100000000" className="text-slate-400 hover:text-white transition-colors flex items-center gap-2">
                             <Phone size={18} />
                             <span className="font-bold">01000000000</span>
                        </a>
                        <a href="mailto:info@drkhaled.com" className="text-slate-400 hover:text-white transition-colors flex items-center gap-2">
                             <Mail size={18} />
                             <span className="font-bold">info@drkhaled.com</span>
                        </a>
                    </div>
                </div>
            </footer>

            {/* Certificate Modal */}
            <AnimatePresence>
                {selectedCert && (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-medical-bg/95 backdrop-blur-xl"
                        onClick={() => setSelectedCert(null)}
                    >
                        <motion.button 
                            className="absolute top-10 left-10 p-4 bg-white/10 rounded-full text-white hover:bg-white/20 transition-colors z-[110]"
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                        >
                            <X size={32} />
                        </motion.button>
                        
                        <motion.div 
                            initial={{ scale: 0.9, y: 20, opacity: 0 }}
                            animate={{ scale: 1, y: 0, opacity: 1 }}
                            exit={{ scale: 0.9, y: 20, opacity: 0 }}
                            className="relative max-w-5xl w-full max-h-[85vh] rounded-[3rem] overflow-hidden shadow-2xl border border-white/10 bg-medical-bg-alt"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <img 
                                src={selectedCert.img} 
                                alt={selectedCert.title} 
                                className="w-full h-full object-contain"
                                referrerPolicy="no-referrer"
                            />
                            <div className="absolute bottom-0 inset-x-0 p-8 bg-gradient-to-t from-black/80 to-transparent">
                                <h3 className="text-2xl font-bold text-white mb-2">{selectedCert.title}</h3>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
