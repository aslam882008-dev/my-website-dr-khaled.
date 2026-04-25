import { motion, useScroll, useTransform, useSpring, useInView, AnimatePresence } from "motion/react";
import { 
    User, Activity, ArrowRight, MessageCircle, Star, Scissors, Check, Heart, Trophy, Clock, 
    Phone, Mail, MapPin, Instagram, Facebook, Youtube, Scale, Thermometer, Sparkles, 
    ClipboardList, AlertTriangle, ChevronRight, ChevronLeft, Stethoscope, BriefcaseMedical, TrendingDown, X,
    Navigation
} from "lucide-react";
import { useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";

// --- Custom Components & Hooks ---

export const LogoImage = ({ className = "w-12 h-12", animated = true }: { className?: string; animated?: boolean }) => (
    <motion.div
        initial={animated ? { opacity: 0, scale: 0.8, filter: "brightness(0.5) blur(10px)" } : {}}
        animate={animated ? {
            opacity: 1,
            scale: [1, 1.03, 1],
            y: [0, -4, 0],
            filter: "brightness(1) blur(0px)",
        } : {}}
        transition={animated ? {
            opacity: { duration: 1.2, ease: "easeOut" },
            scale: { duration: 5, repeat: Infinity, ease: "easeInOut" },
            y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
            filter: { duration: 1.5, ease: "easeOut" }
        } : {}}
        className={`${className} relative`}
    >
        <img 
            src="https://lh3.googleusercontent.com/d/1k3sgyr5_tHQOTVj7SRIsD1Hqt2X26ufh" 
            alt="د. خالد الأمير" 
            className="w-full h-full object-contain relative z-10"
            referrerPolicy="no-referrer"
        />
        {animated && (
            <motion.div 
                className="absolute inset-0 bg-medical-cyan/20 blur-3xl rounded-full z-0"
                animate={{ 
                    scale: [0.8, 1.2, 0.8],
                    opacity: [0.2, 0.4, 0.2] 
                }}
                transition={{ 
                    duration: 4, 
                    repeat: Infinity, 
                    ease: "easeInOut" 
                }}
            />
        )}
    </motion.div>
);

const Counter = ({ value, duration = 2 }: { value: number; duration?: number }) => {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    useEffect(() => {
        if (isInView) {
            let start = 0;
            const end = value;
            if (start === end) return;
            let totalMiliseconds = duration * 1000;
            let incrementTime = totalMiliseconds / end;
            let timer = setInterval(() => {
                start += 1;
                setCount(start);
                if (start === end) clearInterval(timer);
            }, incrementTime);
            return () => clearInterval(timer);
        }
    }, [isInView, value, duration]);

    return <span ref={ref}>{count}</span>;
};

// --- Sub-components ---

const MedicalReport = ({ data, onBack, onBook }: { data: any; onBack: () => void; onBook: () => void }) => (
    <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-4xl mx-auto bg-medical-bg-alt rounded-[3rem] overflow-hidden shadow-2xl text-medical-text border border-white/10"
    >
        <div className="bg-gradient-to-r from-medical-primary to-medical-secondary p-12 text-white flex flex-col md:flex-row justify-between items-center gap-8 relative overflow-hidden">
            <div className="absolute inset-0 bg-white/10 opacity-10" />
            <div className="text-right relative z-10">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-[10px] font-black text-white border border-white/20 uppercase tracking-widest mb-4">
                    Medical Intelligence Report
                </div>
                <h3 className="text-4xl font-black mb-2 tracking-tighter text-white">تقرير حالتك الصحية</h3>
                <p className="text-white/80 font-bold tracking-widest text-xs uppercase opacity-60">Advanced Obesity Analysis System</p>
            </div>
            <div className="relative z-10">
                <div className="w-24 h-24 rounded-3xl bg-white/20 backdrop-blur-md p-4 shadow-2xl border border-white/20 flex items-center justify-center">
                    <LogoImage className="w-16 h-16" />
                </div>
            </div>
        </div>

        <div className="p-10 md:p-16 grid md:grid-cols-2 gap-12 bg-medical-bg-alt">
            <div className="space-y-10">
                <div className="p-10 rounded-[2.5rem] bg-white/5 border border-white/10 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:scale-110 transition-transform">
                        <Scale size={80} className="text-medical-cyan" />
                    </div>
                    <div className="flex items-center gap-4 mb-6 relative z-10">
                        <Activity className="text-medical-cyan" size={28} />
                        <h4 className="text-xl font-black text-white uppercase tracking-tight">كتلة الجسم (BMI)</h4>
                    </div>
                    <div className="relative z-10">
                        <div className="text-7xl font-black text-medical-cyan mb-2 tracking-tighter">{data.bmi}</div>
                        <div className={`inline-block px-5 py-2 rounded-xl text-xs font-black uppercase tracking-[0.2em] ${
                            data.bmi < 18.5 ? 'bg-blue-900/40 text-blue-300' :
                            data.bmi < 25 ? 'bg-green-900/40 text-green-300' :
                            data.bmi < 30 ? 'bg-amber-900/40 text-amber-300' :
                            'bg-red-900/40 text-red-300'
                        }`}>
                            {data.classification}
                        </div>
                    </div>
                </div>

                <div className="p-10 rounded-[2.5rem] bg-white/5 border border-white/10">
                    <div className="flex items-center gap-4 mb-6">
                        <AlertTriangle className="text-medical-accent" size={28} />
                        <h4 className="text-xl font-black text-white uppercase tracking-tight">تحليل المخاطر</h4>
                    </div>
                    <div className="flex items-center gap-2 mb-6">
                         {[1, 2, 3, 4, 5].map((s) => (
                             <div key={s} className={`h-2 flex-1 rounded-full ${s <= data.riskScore ? 'bg-medical-accentShadow' : 'bg-white/10'} ${s <= data.riskScore ? 'bg-medical-accent' : ''}`} />
                         ))}
                    </div>
                    <p className="text-medical-text-muted text-sm leading-relaxed font-medium">{data.riskAnalysis}</p>
                </div>
            </div>

            <div className="p-12 rounded-[3.5rem] bg-gradient-to-br from-medical-cyan/5 to-transparent border border-white/10 relative overflow-hidden flex flex-col">
                <div className="flex items-center gap-4 mb-10">
                    <div className="w-14 h-14 rounded-2xl bg-medical-cyan/10 flex items-center justify-center border border-medical-cyan/20">
                        <Stethoscope size={28} className="text-medical-cyan" />
                    </div>
                    <h4 className="text-2xl font-black text-white tracking-tight">الخيار الطبي المقترح</h4>
                </div>
                <div className="p-8 rounded-[2.5rem] bg-white/5 border border-white/10 shadow-xl mb-10 flex-1">
                    <div className="text-[10px] font-black text-medical-cyan uppercase tracking-[0.3em] mb-3">الخيار الأكثر أماناً</div>
                    <div className="text-4xl font-black text-white mb-6 tracking-tighter">{data.recommendation}</div>
                    <p className="text-medical-text-muted text-sm leading-relaxed font-medium">بناءً على تحليلات الذكاء الاصطناعي ومعطياتك الحيوية، هذا الإجراء هو الأمثل لتحقيق أهدافك الصحية بأعلى درجات الأمان.</p>
                </div>
                
                <div className="space-y-5 px-4">
                    {[
                        "أمان تام بنسبة ١٠٠٪ باستخدام المناظير",
                        "فترة استشفاء قياسية لا تتعدى ٤٨ ساعة",
                        "نتائج دائمة ومضمونة طبياً"
                    ].map((text, i) => (
                        <div key={i} className="flex items-center gap-4">
                            <div className="w-6 h-6 rounded-full bg-medical-cyan/10 flex items-center justify-center border border-medical-cyan/20">
                                <Check className="text-medical-cyan" size={14} />
                            </div>
                            <span className="text-sm font-bold text-medical-text-muted">{text}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>

        <div className="p-12 bg-medical-bg-alt border-t border-white/10">
             <div className="flex flex-col md:flex-row items-center justify-between gap-12 bg-white/5 p-10 rounded-[3rem] border border-white/10 shadow-sm">
                <div className="text-right flex-1">
                    <h4 className="text-xl font-black text-white mb-6 uppercase tracking-wider">التوقعات والنتائج</h4>
                    <div className="grid grid-cols-2 gap-10">
                        <div className="text-right">
                            <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">الوزن المستهدف</div>
                            <div className="text-4xl font-black text-medical-cyan tracking-tighter uppercase whitespace-nowrap">
                                {data.targetWeight || (data.weight - Math.round(data.weight * 0.35))} كجم
                            </div>
                        </div>
                        <div className="text-right">
                            <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">إجمالي الفقد</div>
                            <div className="text-4xl font-black text-medical-accent tracking-tighter uppercase whitespace-nowrap">
                                <Counter value={data.expectedLoss || Math.round(data.weight * 0.35)} /> كجم
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col gap-4 w-full md:w-auto">
                    <motion.button 
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={onBook}
                        className="btn-primary px-16"
                    >
                        احجز استشارتك الآن
                    </motion.button>
                    <button onClick={onBack} className="text-slate-500 text-[10px] font-black uppercase tracking-[0.3em] hover:text-white transition-colors">إعادة التحليل مرة أخرى</button>
                </div>
             </div>
        </div>
    </motion.div>
);

const AIConsultation = () => {
    const [step, setStep] = useState(0);
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        weight: "",
        height: "",
        age: "",
        diseases: [] as string[]
    });
    const [report, setReport] = useState<any>(null);

    const steps = [
        { title: "البيانات الأساسية", icon: Scale, fields: ["weight", "height", "age"] },
        { title: "الملف الصحي", icon: ClipboardList, fields: ["diseases"] }
    ];

    const calculateBMI = () => {
        const h = parseFloat(formData.height) / 100;
        const w = parseFloat(formData.weight);
        if (!h || !w) return 0;
        return parseFloat((w / (h * h)).toFixed(1));
    };

    const handleAnalyze = async () => {
        setLoading(true);
        const bmiValue = calculateBMI();
        
        // Simulating a brief analysis time for better UX
        await new Promise(resolve => setTimeout(resolve, 1500));

        const w = parseFloat(formData.weight);
        const h = parseFloat(formData.height);
        
        // Scientific calculation for obesity analysis
        const idealWeight = h - 100;
        const excessWeight = Math.max(0, w - idealWeight);
        const expectedLoss = Math.round(excessWeight * 0.75); 
        const targetWeight = w - expectedLoss;

        let classification = "وزن طبيعي";
        let riskScore = 1;
        let riskAnalysis = "صحتك جيدة، استمر في الحفاظ على نمط حياة صحي.";
        let recommendation = "متابعة غذائية";

        if (bmiValue >= 40) {
            classification = "سمنة مفرطة (درجة ثالثة)";
            riskScore = 5;
            riskAnalysis = "هناك خطورة عالية للإصابة بأمراض السكر والضغط والقلب. التدخل الجراحي ضروري.";
            recommendation = "تحويل مسار المعدة";
        } else if (bmiValue >= 35) {
            classification = "سمنة مفرطة (درجة ثانية)";
            riskScore = 4;
            riskAnalysis = "السمنة تؤثر بشكل ملحوظ على مفاصلك ونشاطك اليومي. ننصح بالتدخل الجراحي.";
            recommendation = "تكميم المعدة بالمنظار";
        } else if (bmiValue >= 30) {
            classification = "سمنة (درجة أولى)";
            riskScore = 3;
            riskAnalysis = "بداية مرحلة السمنة المرضية. المبادرة بالعلاج تقيك من مضاعفات مستقبلية.";
            recommendation = "تكميم المعدة أو ساسي";
        } else if (bmiValue >= 25) {
            classification = "وزن زائد";
            riskScore = 2;
            riskAnalysis = "وزنك يتجاوز المعدل الطبيعي. قد يكون بالون المعدة خياراً جيداً لك.";
            recommendation = "بالون المعدة أو كبسولة";
        }

        setReport({
            bmi: bmiValue,
            classification,
            riskScore,
            riskAnalysis,
            recommendation,
            weight: w,
            expectedLoss,
            targetWeight
        });
        setLoading(false);
    };

    if (report) return (
        <section className="py-32 px-6 md:px-20 bg-medical-section overflow-hidden">
            <MedicalReport 
                data={report} 
                onBack={() => { setReport(null); setStep(0); }} 
                onBook={() => window.open('https://wa.me/201003323219', '_blank')} 
            />
        </section>
    );

    return (
        <section id="consultation" className="py-32 px-6 md:px-20 bg-medical-bg relative overflow-hidden">
            <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_70%_30%,_rgba(110,193,228,0.1)_0%,_transparent_100%)] pointer-events-none" />
            
            <div className="max-w-4xl mx-auto relative z-10">
                <SectionHeading 
                    center
                    badge="العيادة الذكية"
                    title={<>ابدأ رحلتك بذكاء..<br/><span className="text-gradient">نظام الاستشارة الرقمي</span></>}
                    desc="نظام متطور يحلل حالتك الطبية بدقة متناهية ليضع لك خارطة طريق صحية مبنية على بيانات علمية دقيقة."
                />

                <div className="mt-20 glass-card rounded-[3rem] p-10 md:p-16 relative">
                    <AnimatePresence mode="wait">
                        {loading ? (
                            <motion.div 
                                key="loading"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="flex flex-col items-center justify-center py-20 text-center"
                            >
                                <div className="w-24 h-24 rounded-full border-4 border-medical-cyan/20 border-t-medical-cyan animate-spin mb-8" />
                                <h3 className="text-2xl font-black text-medical-primary mb-2">جاري معالجة بياناتك..</h3>
                                <p className="text-slate-400 font-bold tracking-widest uppercase text-xs">Processing your medical profile</p>
                            </motion.div>
                        ) : (
                            <motion.div 
                                key={step}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-12"
                            >
                                <div className="flex items-center gap-6 pb-8 border-b border-white/5">
                                    <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                                        {step === 0 ? <Scale className="text-medical-cyan" size={32} /> : <ClipboardList className="text-medical-accent" size={32} />}
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-black text-white">{steps[step].title}</h3>
                                        <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">Step {step + 1} of {steps.length}</p>
                                    </div>
                                </div>

                                {step === 0 ? (
                                    <div className="grid md:grid-cols-2 gap-10">
                                        <div className="space-y-4">
                                            <label className="block text-xs font-black text-slate-500 uppercase tracking-widest text-right">الوزن (كجم)</label>
                                            <input 
                                                type="number"
                                                value={formData.weight}
                                                onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                                                placeholder="مثلاً: 120"
                                                className="w-full h-16 bg-white/5 border border-white/10 rounded-2xl px-6 text-xl text-white focus:border-medical-cyan outline-none transition-all placeholder:text-slate-700"
                                            />
                                        </div>
                                        <div className="space-y-4">
                                            <label className="block text-xs font-black text-slate-500 uppercase tracking-widest text-right">الطول (سم)</label>
                                            <input 
                                                type="number"
                                                value={formData.height}
                                                onChange={(e) => setFormData({ ...formData, height: e.target.value })}
                                                placeholder="مثلاً: 175"
                                                className="w-full h-16 bg-white/5 border border-white/10 rounded-2xl px-6 text-xl text-white focus:border-medical-cyan outline-none transition-all placeholder:text-slate-700"
                                            />
                                        </div>
                                        <div className="space-y-4 md:col-span-2">
                                            <label className="block text-xs font-black text-slate-500 uppercase tracking-widest text-right">السن</label>
                                            <input 
                                                type="number"
                                                value={formData.age}
                                                onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                                                placeholder="مثلاً: 35"
                                                className="w-full h-16 bg-white/5 border border-white/10 rounded-2xl px-6 text-xl text-white focus:border-medical-cyan outline-none transition-all placeholder:text-slate-700"
                                            />
                                        </div>
                                    </div>
                                ) : (
                                    <div className="space-y-8">
                                        <h4 className="text-white font-bold text-center">هل تعاني من أي من الأمراض التالية؟</h4>
                                        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                                            {['السكر', 'الضغط', 'القلب', 'التنفس'].map((disease) => (
                                                <button 
                                                    key={disease}
                                                    onClick={() => {
                                                        const newDiseases = formData.diseases.includes(disease) 
                                                            ? formData.diseases.filter(d => d !== disease) 
                                                            : [...formData.diseases.filter(d => d !== 'لا يوجد'), disease];
                                                        setFormData({ ...formData, diseases: newDiseases });
                                                    }}
                                                    className={`p-6 rounded-[1.5rem] border transition-all text-sm font-bold ${
                                                        formData.diseases.includes(disease) 
                                                        ? 'bg-medical-cyan/10 border-medical-cyan text-medical-cyan shadow-lg shadow-medical-cyan/10' 
                                                        : 'bg-white/5 border-white/10 text-slate-500 hover:border-medical-cyan/30'
                                                    }`}
                                                >
                                                    {disease}
                                                </button>
                                            ))}
                                            <button 
                                                onClick={() => setFormData({ ...formData, diseases: formData.diseases.includes('لا يوجد') ? [] : ['لا يوجد'] })}
                                                className={`p-6 rounded-[1.5rem] border transition-all text-sm font-bold md:col-span-1 ${
                                                    formData.diseases.includes('لا يوجد') 
                                                    ? 'bg-green-500/10 border-green-500 text-green-300 shadow-lg shadow-green-500/10' 
                                                    : 'bg-white/5 border-white/10 text-slate-500 hover:border-medical-cyan/30'
                                                }`}
                                            >
                                                لا يوجد (صحة جيدة)
                                            </button>
                                        </div>
                                    </div>
                                )}

                                <div className="flex justify-between items-center pt-10 border-t border-white/5">
                                    <button 
                                        onClick={() => step > 0 && setStep(step - 1)}
                                        className={`text-slate-500 font-bold hover:text-white transition-colors ${step === 0 ? 'invisible' : ''}`}
                                    >
                                        رجوع
                                    </button>
                                    <motion.button 
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={() => step < steps.length - 1 ? setStep(step + 1) : handleAnalyze()}
                                        disabled={!formData.weight || !formData.height || !formData.age}
                                        className="px-12 py-5 bg-gradient-to-r from-medical-secondary to-medical-accent text-white rounded-full font-black text-lg disabled:opacity-30 flex items-center gap-3 shine-effect shadow-[0_0_30px_rgba(90,79,207,0.3)]"
                                    >
                                        {step === steps.length - 1 ? 'إنشاء التقرير' : 'التالي'}
                                        <ChevronRight size={20} className="rotate-180" />
                                    </motion.button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                <div className="mt-12 flex justify-center items-center gap-4 text-slate-500 text-[10px] font-bold uppercase tracking-[0.3em]">
                   <Sparkles size={14} className="text-medical-gold" />
                   هذا النظام يساعد في التقييم الأولي ويخضع لتقدير الطبيب المتخصص
                </div>
            </div>
        </section>
    );
};

const Navbar = () => (
    <nav className="fixed top-0 inset-x-0 z-50 px-6 md:px-16 py-6 flex justify-between items-center bg-medical-bg/80 backdrop-blur-2xl border-b border-white/5 shadow-sm">
        <div className="flex items-center gap-4 group cursor-pointer">
            <LogoImage className="w-12 h-12 md:w-16 md:h-16" />
            <div className="flex flex-col">
                <span className="text-2xl font-black tracking-tight text-white group-hover:text-medical-cyan transition-colors leading-none">د. خالد الأمير</span>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">Surgical Excellence</span>
            </div>
        </div>
        <div className="hidden md:flex items-center gap-10 text-sm font-bold text-slate-400">
            {['نبذة عني', 'الخدمات', 'قصص نجاح'].map((item, idx) => (
                <a key={idx} href={`#${['about', 'procedures', 'results'][idx]}`} className="hover:text-white transition-colors relative group">
                    {item}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-medical-accent transition-all group-hover:w-full" />
                </a>
            ))}
            <motion.a 
                href="tel:01003323219"
                whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(90,79,207,0.4)" }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-gradient-to-r from-medical-secondary to-medical-accent text-white rounded-full text-xs font-black uppercase tracking-wider transition-all shadow-lg flex items-center justify-center gap-2"
            >
                <Phone size={16} />
                اتصل بنا
            </motion.a>
        </div>
        <div className="md:hidden">
             <button className="p-2"><Activity size={24} className="text-medical-cyan" /></button>
        </div>
    </nav>
);

const SectionHeading = ({ badge, title, desc, center = false }: any) => (
    <div className={`space-y-6 ${center ? 'text-center' : ''} mb-12`}>
        <div className={`inline-flex items-center gap-3 px-6 py-2 bg-medical-cyan/10 text-medical-cyan rounded-full text-[11px] font-black uppercase tracking-[0.2em] border border-medical-cyan/20 ${center ? 'mx-auto' : ''}`}>
            <Sparkles size={14} className="text-medical-cyan" />
            {badge}
        </div>
        <h2 className="text-4xl md:text-7xl font-black text-white leading-tight tracking-tight">
            {title}
        </h2>
        {desc && <div className="text-slate-400 max-w-2xl text-lg font-medium leading-relaxed mx-auto">{desc}</div>}
    </div>
);

// --- Home Component ---

export default function Home() {
    const [currentCase, setCurrentCase] = useState(0);
    const [sliderPos, setSliderPos] = useState(50);
    const [selectedImage, setSelectedImage] = useState<string | null>(null);
    const [bookingData, setBookingData] = useState({
        name: "",
        phone: "",
        procedure: "تكميم المعدة بالمنظار",
        notes: ""
    });

    const handleWhatsAppBooking = (e: React.FormEvent) => {
        e.preventDefault();
        const text = `حجز جديد من الموقع:
*الاسم:* ${bookingData.name}
*الهاتف:* ${bookingData.phone}
*العملية:* ${bookingData.procedure}
*الملاحظات:* ${bookingData.notes}`;
        
        const encodedText = encodeURIComponent(text);
        window.open(`https://wa.me/201003323219?text=${encodedText}`, "_blank");
    };

    const transformations = [
        {
            before: "https://lh3.googleusercontent.com/d/1Xv5S6ldss8Hoj_QbyAjbmjpQtKrYI-FC",
            after: "https://lh3.googleusercontent.com/d/1zsK-jK0IbpQbzF7KYyuAohAPkQ42f7oW",
            beforeWeight: "١٥٠ كجم",
            afterWeight: "١١٥ كجم",
            loss: "فقد ٣٥ كجم في ٥ شهور"
        },
        {
            before: "https://lh3.googleusercontent.com/d/13mWVv-WFEdiACGDJxWI8Bh0WswW16fuq",
            after: "https://lh3.googleusercontent.com/d/19EgKj7YADRUu4KhjgubCserZhQ5jjh8j",
            beforeWeight: "١٤٥ كجم",
            afterWeight: "٩٠ كجم",
            loss: "تحول مذهل"
        },
        {
            before: "https://lh3.googleusercontent.com/d/1mWQRx4RiiN2EVdsdaBXMDjCJalu-E80m",
            after: "https://lh3.googleusercontent.com/d/1r47Aemc4bTynO7x0jKYI6454H5UASJpr",
            beforeWeight: "١٣٥ كجم",
            afterWeight: "٨٠ كجم",
            loss: "نتائج قياسية"
        },
        {
            before: "https://lh3.googleusercontent.com/d/1uj8APXPkX_7vm-cgARpDxxUeTnDYdjO_",
            after: "https://lh3.googleusercontent.com/d/1zpipjaDPcmHrG4ItEjhQxTSYh2wRgstg",
            beforeWeight: "١٢٨ كجم",
            afterWeight: "٧٥ كجم",
            loss: "حياة جديدة"
        }
    ];
    const [selectedProcedure, setSelectedProcedure] = useState<any>(null);

    const procedureDetails = {
        "تكميم المعدة": {
            title: "عملية تكميم المعدة بالمنظار",
            subtitle: "الخيار الأول عالمياً لعلاج السمنة",
            description: "تعتمد عملية تكميم المعدة (Gastric Sleeve) على استئصال حوالي 75% إلى 80% من حجم المعدة وتحويلها إلى شكل أنبوب أو 'كم'. هذا الإجراء يقلل من كمية الطعام التي يمكن للمريض تناولها، كما يقلل من إفراز هرمون الجريلين (هرمون الجوع).",
            benefits: [
                "فقدان الوزن السريع والمستدام (تصل لـ 70% من الوزن الزائد).",
                "تحسن ملحوظ في الأمراض المصاحبة مثل السكري والضغط.",
                "لا تتطلب زرع أجسام غريبة في الجسم.",
                "الحفاظ على الامتصاص الطبيعي للأجزاء المفيدة من الطعام."
            ],
            process: [
                { step: "التخدير والمنظار", detail: "تتم العملية تحت تخدير كلي باستخدام المنظار الجراحي المتطور." },
                { step: "القص والتدبيس", detail: "يتم قص المعدة طولياً باستخدام أحدث الدباسات الأمريكية لضمان الأمان." },
                { step: "اختبار التسريب", detail: "يتم إجراء اختبار دقيق للتأكد من سلامة خط التدبيس بنسبة 100%." }
            ],
            recovery: "فترة الإقامة في المستشفى لا تتعدى 24 ساعة، والعودة للحياة الطبيعية خلال 3-5 أيام."
        },
        "تحويل المسار": {
            title: "عملية تحويل المسار المصغر",
            subtitle: "الحل السحري لمرضى السكري",
            description: "تعتمد على تقليل حجم المعدة مع تجاوز جزء من الأمعاء الدقيقة، مما يقلل من كمية الطعام المتناولة ويحد من امتصاص السعرات الحرارية والسكريات.",
            benefits: [
                "أقوى الخيارات لعلاج مرض السكري من الدرجة الثانية.",
                "نتائج ممتازة لمن يعانون من ارتجاع المريء.",
                "فقدان وزن مثالي لذوي الأوزان المفرطة جداً.",
                "إمكانية تعديل العملية أو الرجوع عنها مستقبلاً."
            ],
            process: [
                { step: "تصغير المعدة", detail: "إنشاء جيب صغير في الجزء العلوي من المعدة." },
                { step: "توصيلة الأمعاء", detail: "توصيل جيب المعدة بالأمعاء مباشرة لتجاوز جزء الامتصاص." }
            ],
            recovery: "إقامة 24 ساعة بالمستشفى، وعودة للنشاط اليومي خلال أسبوع."
        },
        "جراحات المناظير": {
            title: "المنظار الجراحي المتقدم",
            subtitle: "دقة متناهية وأقل فترة ألم",
            description: "استخدام أحدث تقنيات المناظير لإجراء كافة العمليات الجراحية بأعلى دقة ممكنة من خلال فتحات لا تتعدى السنتيمترات البسيطة.",
            benefits: [
                "ألم أقل بكثير مقارنة بالجراحات التقليدية.",
                "لا تترك ندبات جراحية واضحة (الناحية التجميلية).",
                "تقليل خطر حدوث النزيف أو العدوى بشكل كبير.",
                "خروج المريض من المستشفى في وقت أسرع."
            ],
            process: [
                { step: "الكاميرا عالية الدقة", detail: "رؤية مكبرة للأعضاء الداخلية تصل لـ 4K." },
                { step: "أدوات متناهية الصغر", detail: "العمل بدقة شديدة داخل تجويف البطن." }
            ],
            recovery: "العودة للعمل وممارسة الرياضة الخفيفة في وقت قياسي."
        }
    };

    return (
        <div className="relative min-h-screen bg-medical-bg font-sans selection:bg-medical-blue/10 selection:text-medical-blue overflow-x-hidden" dir="rtl">
            <Navbar />

            {/* 1. Hero Section */}
            <section className="relative min-h-screen flex items-center justify-center pt-32 pb-20 px-6 md:px-20 overflow-hidden animated-gradient">
                <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_70%_30%,_rgba(59,46,110,0.15)_0%,_transparent_100%)] pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_70%,_rgba(240,138,138,0.15)_0%,_transparent_100%)] pointer-events-none" />
                
                <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-16 items-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, x: 80 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                        className="order-2 lg:order-1 text-right"
                    >
                        <motion.div 
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                            className="mb-12 flex flex-col items-end"
                        >
                            <LogoImage className="w-32 h-32 md:w-64 md:h-64 mb-6" />
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.8, duration: 1 }}
                                className="relative group"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-medical-cyan/10 to-medical-secondary/10 blur-xl opacity-50" />
                                <p className="relative text-white font-bold text-sm md:text-xl tracking-wider py-3 px-8 border-r-4 border-medical-cyan bg-white/5 backdrop-blur-md rounded-l-xl shadow-xl">
                                    خبرة أكثر من 10 سنوات في جراحات السمنة والمناظير
                                </p>
                            </motion.div>
                        </motion.div>
            
            <div className="inline-flex items-center gap-3 px-6 py-2 bg-medical-cyan/10 backdrop-blur-md rounded-full text-xs font-bold text-medical-cyan border border-medical-cyan/20 mb-8 uppercase tracking-widest">
                           <Sparkles size={16} />
                           Advanced Surgical Care
                        </div>
                        
                        <div className="relative mb-8">
                             <motion.h1 
                                 initial={{ opacity: 0, y: 30 }}
                                 animate={{ opacity: 1, y: 0 }}
                                 transition={{ delay: 0.2, duration: 0.8 }}
                                 className="text-6xl md:text-9xl font-black text-white leading-[1.1] tracking-tighter"
                             >
                                 دكتور<br/>
                                 <span className="text-gradient">خالد الأمير</span>
                             </motion.h1>
                        </div>

                        <motion.h2 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.4, duration: 1 }}
                            className="text-xl md:text-3xl font-light text-slate-400 mt-8 max-w-xl ml-auto leading-relaxed"
                        >
                            <span className="text-white font-bold block mb-2 text-2xl">استشاري جراحات السمنة المفرطة والمناظير</span>
                            <span className="text-medical-cyan font-black text-4xl mb-6 block drop-shadow-sm">صحتك هي أولويتنا</span>
                            رؤية طبية متطورة من خلال <br/>
                            <span className="text-white font-bold inline-block border-b-2 border-medical-accent/30 pb-1">جراحات السمنة المتقدمة</span>
                        </motion.h2>

                        <motion.div 
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6, duration: 0.8 }}
                            className="flex flex-wrap items-center justify-end gap-6 mt-16"
                        >
                            <motion.button 
                                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(90,79,207,0.4)" }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => document.getElementById('consultation')?.scrollIntoView({ behavior: 'smooth' })}
                                className="btn-primary"
                            >
                                ابدأ رحلتك الآن
                            </motion.button>
                            <motion.a 
                                href="tel:01003323219"
                                whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.05)" }}
                                whileTap={{ scale: 0.95 }}
                                className="px-10 py-5 bg-white/5 text-white border border-white/10 rounded-full font-bold text-lg shadow-2xl backdrop-blur-md transition-all flex items-center justify-center gap-3 group"
                            >
                                <Phone size={22} className="text-medical-cyan" />
                                اتصل بنا الآن
                            </motion.a>
                        </motion.div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                        className="order-1 lg:order-2 flex justify-center lg:justify-end relative"
                    >
                        <div className="relative group w-full max-w-[600px]">
                            {/* Enhanced Glow Effects */}
                            <div className="absolute -inset-20 bg-medical-primary/20 rounded-full blur-[120px] -z-10 animate-pulse" />
                            <div className="absolute -inset-10 bg-gradient-to-br from-medical-primary/30 to-medical-accent/30 rounded-[5rem] blur-3xl -z-10" />
                            
                            <motion.div 
                                whileHover={{ y: -20, rotate: -1, scale: 1.02 }}
                                className="rounded-[5rem] overflow-hidden border border-white/20 shadow-2xl aspect-[4/5] relative bg-medical-bg-alt transition-all duration-1000 ease-out"
                            >
                                <img 
                                    src="https://lh3.googleusercontent.com/d/1ld6hcMRBbfqN5CwozlG6czXIKXpbjx5T" 
                                    alt="دكتور خالد الأمير" 
                                    className="w-full h-full object-cover object-top opacity-100 group-hover:scale-110 transition-transform duration-[2000ms] ease-out shadow-[inset_0_0_100px_rgba(0,0,0,0.5)]"
                                    referrerPolicy="no-referrer"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-medical-bg via-transparent to-transparent opacity-80" />
                                
                                <div className="absolute bottom-12 inset-x-0 text-center px-10">
                                    <motion.div 
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 1 }}
                                        className="inline-block px-6 py-2 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full mb-4"
                                    >
                                        <p className="text-[10px] font-black uppercase tracking-[0.4em] text-white">Elite Surgical Precision</p>
                                    </motion.div>
                                    <h3 className="text-3xl font-black text-white tracking-tighter">د. خالد الأمير</h3>
                                </div>
                            </motion.div>

                            {/* Floating Badge */}
                            <motion.div 
                                animate={{ 
                                    y: [0, -15, 0],
                                    rotate: [0, 5, 0]
                                }}
                                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute -top-10 -right-10 p-8 bg-medical-bg-alt/80 shadow-2xl rounded-[3rem] border border-white/10 backdrop-blur-3xl hidden md:block"
                            >
                                <Star className="text-medical-accent mb-2 mx-auto fill-medical-accent shadow-glow" size={32} />
                                <p className="text-[10px] font-black text-white uppercase tracking-widest leading-relaxed">جراحات آمنة<br/>بأحدث التقنيات</p>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* 1.5 AI Consultation System */}
            <AIConsultation />

            {/* 2. Doctor Section */}
            <section id="about" className="py-32 px-6 md:px-20 bg-medical-bg relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_#3B2E6E_0%,_transparent_100%)] opacity-10 pointer-events-none" />
                <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-24 items-center">
                    <motion.div 
                        initial={{ opacity: 0, x: 100 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        className="relative group"
                    >
                        <motion.div 
                            animate={{ scale: [1, 1.1, 1] }} 
                            transition={{ duration: 10, repeat: Infinity }}
                            className="absolute -inset-10 bg-medical-primary/10 rounded-full blur-[100px]" 
                        />
                        <div className="relative rounded-[4rem] overflow-hidden border border-white/10 shadow-2xl bg-medical-bg-alt">
                            <img 
                                src="https://lh3.googleusercontent.com/d/1ld6hcMRBbfqN5CwozlG6czXIKXpbjx5T" 
                                alt="Dr. Khaled Elamir" 
                                className="w-full aspect-[4/5] object-cover group-hover:scale-110 transition-transform duration-1000"
                                referrerPolicy="no-referrer"
                            />
                        </div>
                        {/* Status Batch */}
                        <motion.div 
                            whileHover={{ scale: 1.1, rotate: 5 }}
                            className="absolute -bottom-10 -right-10 p-12 bg-medical-bg-alt/90 shadow-2xl rounded-[3rem] border border-white/10 text-center backdrop-blur-2xl"
                        >
                            <div className="text-5xl font-black text-white mb-2 tracking-tighter">
                                <Counter value={15} />+
                            </div>
                            <div className="text-[11px] text-slate-400 font-black uppercase tracking-[0.2em] leading-none">عاماً من الخبرة</div>
                        </motion.div>
                    </motion.div>

                    <div className="space-y-12">
                        <SectionHeading 
                            badge="التميز الطبي"
                            title={<>دكتور تثق به..<br/><span className="text-gradient">قصة نجاح تبدأ بك</span></>}
                            desc={(
                                <div className="space-y-4 text-right">
                                    <div className="space-y-2 mb-6">
                                        <div className="flex items-center gap-3 justify-end text-white font-bold">
                                            <span>استشاري جراحات السمنه المفرطه والمناظير</span>
                                            <div className="w-1.5 h-1.5 rounded-full bg-medical-cyan" />
                                        </div>
                                        <div className="flex items-center gap-3 justify-end text-slate-300 text-sm">
                                            <span>ماجستير الجراحه العامه والمناظير جامعه عين شمس</span>
                                            <div className="w-1.2 h-1.2 rounded-full bg-medical-accent" />
                                        </div>
                                        <div className="flex items-center gap-3 justify-end text-slate-300 text-sm">
                                            <span>دكتوراه الجراحه العامه والمناظير جامعه بني سويف</span>
                                            <div className="w-1.2 h-1.2 rounded-full bg-medical-accent" />
                                        </div>
                                    </div>
                                    <p className="opacity-80">جراحات السمنة ليست مجرد إجراء طبي، بل هي نقطة تحول في حياتك. بفضل خبرة تتجاوز 15 عاماً في جراحات المناظير المتقدمة، نضمن لك أعلى معايير الأمان العالمية وأفضل النتائج المستدامة.</p>
                                </div>
                            )}
                        />
                        
                        <div className="grid md:grid-cols-2 gap-10">
                            {[
                                { val: 5000, label: "عملية ناجحة", color: "primary" },
                                { val: 20, label: "مؤتمر دولي", color: "accent" }
                            ].map((stat, i) => (
                                <motion.div 
                                    key={i}
                                    className="p-10 rounded-[2.5rem] bg-white/5 border border-white/10 group hover:border-medical-cyan/20 transition-colors relative overflow-hidden"
                                >
                                    <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-white/5 to-transparent rounded-full -mr-10 -mt-10" />
                                    <div className="text-5xl font-black text-white mb-3">
                                        <Counter value={stat.val} />+
                                    </div>
                                    <div className="text-xs text-slate-500 font-black uppercase tracking-[0.3em]">{stat.label}</div>
                                </motion.div>
                            ))}
                        </div>

                        <div className="pt-8">
                            <Link to="/doctor-bio">
                                <motion.button 
                                    whileHover={{ x: -10 }}
                                    className="flex items-center gap-6 text-white font-black group px-2 text-right"
                                >
                                    <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-gradient-to-r group-hover:from-medical-secondary group-hover:to-medical-accent group-hover:border-transparent group-hover:text-white transition-all duration-500 shadow-xl">
                                        <ArrowRight size={24} className="rotate-180" />
                                    </div>
                                    <span className="text-xl tracking-tight underline underline-offset-8 decoration-white/20 group-hover:decoration-white transition-all">اقرأ السيرة الذاتية الكاملة</span>
                                </motion.button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. Procedures Section */}
            <section id="procedures" className="py-32 px-6 md:px-20 bg-medical-bg-alt overflow-hidden relative">
                <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_100%_0%,_rgba(110,193,228,0.1)_0%,_transparent_50%)] pointer-events-none" />
                <div className="max-w-7xl mx-auto relative z-10">
                    <SectionHeading 
                        center
                        badge="خدماتنا المميزة"
                        title="حلول جراحية للمستقبل"
                        desc="نستخدم أحدث ما توصل إليه العلم في جراحات المناظير لضمان أعلى مستويات الدقة وسرعة التعافي."
                    />

                    <div className="grid md:grid-cols-3 gap-10 mt-28">
                        {[
                            { title: "تكميم المعدة", desc: "الحل الأكثر فعالية لتقليل حجم المعدة والشعور بالشبع السريع.", icon: Scissors },
                            { title: "تحويل المسار", desc: "الخيار الأمثل لمرضى السكري والوزن الزائد لتقليل امتصاص السكريات.", icon: Activity },
                            { title: "جراحات المناظير", desc: "تقنيات متطورة بأقل فتحات جراحية لضمان أقل ألم وأسرع تعافي.", icon: Heart }
                        ].map((proc, i) => (
                            <motion.div 
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.2 }}
                                whileHover={{ y: -15, scale: 1.02 }}
                                className="p-12 glass-card group relative overflow-hidden transition-all duration-700 bg-white/5 border border-white/10"
                            >
                                <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:opacity-10 group-hover:scale-125 transition-all duration-700">
                                    <LogoImage className="w-40 h-40" animated={false} />
                                </div>
                                <motion.div 
                                    whileHover={{ rotate: 360 }}
                                    transition={{ duration: 0.8 }}
                                    className="w-20 h-20 rounded-[1.5rem] bg-white/5 flex items-center justify-center mb-10 group-hover:bg-gradient-to-br group-hover:from-medical-secondary group-hover:to-medical-accent group-hover:text-white transition-all border border-white/10"
                                >
                                    <proc.icon size={36} className="text-medical-cyan group-hover:text-white transition-colors" />
                                </motion.div>
                                <h3 className="text-3xl font-black text-white mb-6 tracking-tight">{proc.title}</h3>
                                <p className="text-slate-400 text-base leading-relaxed mb-10 opacity-80 group-hover:opacity-100 transition-opacity">{proc.desc}</p>
                                <motion.div 
                                    whileHover={{ gap: "1.5rem" }}
                                    onClick={() => setSelectedProcedure((procedureDetails as any)[proc.title])}
                                    className="flex items-center gap-3 text-xs font-black text-medical-cyan cursor-pointer"
                                >
                                    <span className="uppercase tracking-[0.2em]">تفاصيل العملية</span>
                                    <ArrowRight size={18} className="rotate-180" />
                                </motion.div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. Results Slider */}
            <section id="results" className="py-32 px-6 md:px-20 bg-medical-bg-alt relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,_rgba(90,79,207,0.05)_0%,_transparent_100%)] pointer-events-none" />
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-20 items-center">
                        <div className="space-y-12">
                            <SectionHeading 
                                badge="نتائج ملهمة"
                                title={<>تحولات جذرية..<br/><span className="text-gradient">قصص نجاح واقعية</span></>}
                                desc="نفخر بمشاركة قصص نجاح حقيقية لمرضانا الذين استعادوا صحتهم وحيويتهم بعد رحلة بدأت بقرار شجاع."
                            />
                            <div className="space-y-8">
                                {[
                                    "خسارة وزن تصل لـ ٧٥٪ خلال السنة الأولى",
                                    "تخلص تام من مرض السكري والضغط",
                                    "استعادة الثقة بالنفس والنشاط البدني"
                                ].map((item, idx) => (
                                    <div key={idx} className="flex items-center gap-6 text-slate-400 group">
                                        <div className="w-8 h-8 rounded-full bg-medical-cyan/10 text-medical-cyan flex items-center justify-center border border-medical-cyan/20 group-hover:scale-110 transition-transform">
                                            <Check size={18} />
                                        </div>
                                        <span className="font-bold tracking-tight text-lg group-hover:text-white transition-colors">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="relative">
                            <div className="relative aspect-[4/5] rounded-[4rem] overflow-hidden shadow-2xl border border-white/10 group bg-medical-bg">
                                {/* Before */}
                                <div className="absolute inset-0 cursor-zoom-in" onClick={() => setSelectedImage(transformations[currentCase].before)}>
                                    <img 
                                        src={transformations[currentCase].before} 
                                        alt="Before" 
                                        className="w-full h-full object-cover grayscale opacity-30 bg-medical-bg-alt transition-transform duration-700 group-hover:scale-105" 
                                        referrerPolicy="no-referrer" 
                                    />
                                    <div className="absolute bottom-10 right-10 p-6 bg-medical-bg-alt/80 backdrop-blur-md rounded-3xl border border-white/10 shadow-2xl z-10 pointer-events-none">
                                        <span className="text-[10px] text-slate-500 font-black uppercase tracking-[0.3em] block mb-1" dir="rtl">قبل العملية</span>
                                        <span className="text-4xl font-black text-white tracking-tighter">{transformations[currentCase].beforeWeight}</span>
                                    </div>
                                </div>
                                {/* After */}
                                <div 
                                    className="absolute inset-0 overflow-hidden cursor-zoom-in" 
                                    style={{ clipPath: `inset(0 0 0 ${sliderPos}%)` }}
                                    onClick={(e) => {
                                        // prevent clicking if we are sliding
                                        if (e.target instanceof HTMLInputElement) return;
                                        setSelectedImage(transformations[currentCase].after);
                                    }}
                                >
                                    <img 
                                        src={transformations[currentCase].after} 
                                        alt="After" 
                                        className="w-full h-full object-cover bg-medical-bg-alt" 
                                        referrerPolicy="no-referrer" 
                                    />
                                    <div className="absolute bottom-10 left-10 p-6 bg-gradient-to-r from-medical-secondary to-medical-accent backdrop-blur-md rounded-3xl border border-white/20 shadow-2xl z-10 pointer-events-none">
                                        <span className="text-[10px] text-white/70 font-black uppercase tracking-[0.3em] block mb-1" dir="rtl">بعد العملية</span>
                                        <div className="flex flex-col items-end">
                                            <span className="text-4xl font-black text-white tracking-tighter">{transformations[currentCase].afterWeight}</span>
                                            <span className="text-[10px] text-white font-bold bg-white/20 px-3 py-1 rounded-full mt-2">{transformations[currentCase].loss}</span>
                                        </div>
                                    </div>
                                </div>
                                {/* Slider Handle */}
                                <div 
                                    className="absolute inset-y-0 w-1 bg-white/20 cursor-ew-resize flex items-center justify-center shadow-lg pointer-events-none"
                                    style={{ left: `${sliderPos}%` }}
                                >
                                    <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-medical-primary shadow-[0_0_20px_rgba(255,255,255,0.4)] pointer-events-auto">
                                        <ArrowRight size={20} className="translate-x-0.5" />
                                        <ArrowRight size={20} className="rotate-180 -translate-x-0.5" />
                                    </div>
                                </div>
                                <input 
                                    type="range" 
                                    min="0" max="100" 
                                    value={sliderPos}
                                    onChange={(e) => setSliderPos(Number(e.target.value))}
                                    className="absolute inset-0 opacity-0 cursor-ew-resize z-20"
                                />
                            </div>

                            {transformations.length > 1 && (
                                <div className="absolute -bottom-10 inset-x-0 flex justify-center gap-4">
                                    {transformations.map((_, i) => (
                                        <button 
                                            key={i} 
                                            onClick={() => setCurrentCase(i)}
                                            className={`w-3 h-3 rounded-full transition-all ${currentCase === i ? "bg-medical-cyan w-8" : "bg-white/20 hover:bg-white/40"}`}
                                        />
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* 5. Gallery Section */}
            <section className="py-32 px-6 md:px-20 bg-medical-bg-alt">
                <div className="max-w-7xl mx-auto">
                    <SectionHeading 
                        center
                        badge="معرض العيادة"
                        title="لحظات التغيير"
                    />
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-20">
                        {[
                            "13mWVv-WFEdiACGDJxWI8Bh0WswW16fuq",
                            "19EgKj7YADRUu4KhjgubCserZhQ5jjh8j",
                            "1mWQRx4RiiN2EVdsdaBXMDjCJalu-E80m",
                            "1r47Aemc4bTynO7x0jKYI6454H5UASJpr",
                            "1uj8APXPkX_7vm-cgARpDxxUeTnDYdjO_",
                            "1zpipjaDPcmHrG4ItEjhQxTSYh2wRgstg",
                            "1Xv5S6ldss8Hoj_QbyAjbmjpQtKrYI-FC",
                            "1zsK-jK0IbpQbzF7KYyuAohAPkQ42f7oW"
                        ].map((id, i) => (
                            <motion.div 
                                key={id}
                                whileHover={{ scale: 1.05 }}
                                onClick={() => setSelectedImage(`https://lh3.googleusercontent.com/d/${id}`)}
                                className="relative rounded-[2rem] overflow-hidden group shadow-lg aspect-[4/5] bg-medical-bg cursor-zoom-in"
                            >
                                <img 
                                    src={`https://lh3.googleusercontent.com/d/${id}`} 
                                    alt={`Gallery ${i}`} 
                                    className="w-full h-full object-contain bg-medical-bg-alt transition-transform duration-700 group-hover:scale-110"
                                    referrerPolicy="no-referrer"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-medical-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 5.5 Customer Reviews Section */}
            <section className="py-32 px-6 md:px-20 bg-medical-bg">
                <div className="max-w-7xl mx-auto">
                    <SectionHeading 
                        center
                        badge="آراء العملاء"
                        title="ماذا يقول مرضانا؟"
                        desc="فخورون بآراء مرضانا الذين شاركونا تجربتهم مع الدكتور خالد الأمير."
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-20">
                        {[
                            "1077lmNGhvJGUQjr4HEysTr5kYjuIVaoH",
                            "16XzNilZy0rAsRSYkZn-tpU5oLncObhY1",
                            "1aJUyfCFh1n3XsrUPMfXjm1SPajegpLmw",
                            "1g7Wmedi7b-gUiZR0lE0Xxithfvg-QX09",
                            "1hj3blopIx98j25jnxAsh2XLdWB7jFDNe",
                            "1j-VezHLOXqpVE92Z561fTV9xf44dY-fu",
                            "1lKsB8iKbgIobutqPHYwQybKvkjSNRaiy",
                            "1oqrXVsVcilSTg7h4zPwuCQZSfXaB89no",
                            "1qh8Gl6kGenyJUa1xzvkgfBYLaYR_SCo1",
                            "1vIfjw2_jqesTAwEn24cWzAtRdmwZgPVf"
                        ].map((id, i) => (
                            <motion.div 
                                key={id}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                whileHover={{ scale: 1.02 }}
                                onClick={() => setSelectedImage(`https://lh3.googleusercontent.com/d/${id}`)}
                                className="relative rounded-3xl overflow-hidden shadow-xl bg-white/5 border border-white/10 group cursor-zoom-in"
                            >
                                <img 
                                    src={`https://lh3.googleusercontent.com/d/${id}`} 
                                    alt={`Review ${i}`} 
                                    className="w-full h-auto object-cover transition-all duration-500 group-hover:brightness-110"
                                    referrerPolicy="no-referrer"
                                />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 6. Booking Form */}
            <section id="booking" className="py-32 px-6 md:px-20 bg-medical-bg relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,_rgba(110,193,228,0.1)_0%,_transparent_100%)] pointer-events-none" />
                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="grid lg:grid-cols-2 gap-24 items-center">
                        <div className="space-y-12 text-right" dir="rtl">
                            <SectionHeading 
                                badge="احجز موعدك"
                                title="ابدأ رحلة التغيير اليوم"
                                desc="فريقنا الطبي جاهز للرد على استفساراتك ومساعدتك في اختيار الإجراء الأنسب لك."
                            />
                            
                            <div className="space-y-8">
                                <a 
                                    href="tel:01003323219"
                                    className="flex items-center gap-8 justify-start p-8 rounded-[3rem] bg-white/5 border border-white/10 hover:border-medical-cyan/30 transition-all group"
                                >
                                    <div className="w-16 h-16 rounded-3xl bg-medical-cyan/10 flex items-center justify-center text-medical-cyan group-hover:scale-110 transition-transform">
                                        <Phone size={28} />
                                    </div>
                                    <div className="text-right">
                                        <p className="text-slate-500 font-bold text-sm uppercase tracking-widest mb-1">اتصل بنا</p>
                                        <p className="text-white text-2xl font-black" dir="ltr">01003323219</p>
                                    </div>
                                </a>
                                <a 
                                    href="https://wa.me/201003323219"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-8 justify-start p-8 rounded-[3rem] bg-white/5 border border-white/10 hover:border-medical-secondary/30 transition-all group"
                                >
                                    <div className="w-16 h-16 rounded-3xl bg-medical-secondary/10 flex items-center justify-center text-medical-secondary group-hover:scale-110 transition-transform">
                                        <MessageCircle size={28} />
                                    </div>
                                    <div className="text-right">
                                        <p className="text-slate-500 font-bold text-sm uppercase tracking-widest mb-1">راسلنا واتساب</p>
                                        <p className="text-white text-xl font-black" dir="ltr">01003323219</p>
                                    </div>
                                </a>
                            </div>
                        </div>

                        <div className="bg-medical-bg-alt/50 backdrop-blur-xl p-10 md:p-16 rounded-[4rem] border border-white/10 shadow-2xl relative" dir="rtl">
                            <form className="space-y-8" onSubmit={handleWhatsAppBooking}>
                                <div className="grid md:grid-cols-2 gap-8">
                                    <div className="space-y-3 text-right">
                                        <label className="text-xs font-black text-slate-500 uppercase tracking-widest mr-4">الاسم بالكامل</label>
                                        <input 
                                            type="text" 
                                            required
                                            value={bookingData.name}
                                            onChange={(e) => setBookingData({...bookingData, name: e.target.value})}
                                            placeholder="أدخل اسمك" 
                                            className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 text-white focus:border-medical-cyan outline-none transition-all font-bold placeholder:text-slate-700 text-right" 
                                        />
                                    </div>
                                    <div className="space-y-3 text-right">
                                        <label className="text-xs font-black text-slate-500 uppercase tracking-widest mr-4">رقم الهاتف</label>
                                        <input 
                                            type="tel" 
                                            required
                                            value={bookingData.phone}
                                            onChange={(e) => setBookingData({...bookingData, phone: e.target.value})}
                                            placeholder="أدخل رقمك" 
                                            className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 text-white focus:border-medical-cyan outline-none transition-all font-bold placeholder:text-slate-700 text-right" 
                                        />
                                    </div>
                                </div>
                                <div className="space-y-3 text-right">
                                    <label className="text-xs font-black text-slate-500 uppercase tracking-widest mr-4">نوع الإجراء</label>
                                    <select 
                                        value={bookingData.procedure}
                                        onChange={(e) => setBookingData({...bookingData, procedure: e.target.value})}
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 text-white focus:border-medical-cyan outline-none transition-all font-bold text-right appearance-none"
                                    >
                                        <option className="bg-medical-bg">تكميم المعدة بالمنظار</option>
                                        <option className="bg-medical-bg">تحويل المسار</option>
                                        <option className="bg-medical-bg">ساسي (SASI)</option>
                                        <option className="bg-medical-bg">جراحات المناظير</option>
                                    </select>
                                </div>
                                <div className="space-y-3 text-right">
                                    <label className="text-xs font-black text-slate-500 uppercase tracking-widest mr-4">ملاحظات إضافية</label>
                                    <textarea 
                                        rows={3}
                                        value={bookingData.notes}
                                        onChange={(e) => setBookingData({...bookingData, notes: e.target.value})}
                                        placeholder="اكتب أي ملاحظات أو استفسارات هنا..." 
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 text-white focus:border-medical-cyan outline-none transition-all font-bold placeholder:text-slate-700 text-right resize-none"
                                    ></textarea>
                                </div>
                                <button type="submit" className="w-full py-6 bg-gradient-to-r from-medical-primary to-medical-secondary text-white rounded-3xl font-black text-lg shadow-[0_20px_40px_rgba(46,45,114,0.3)] hover:shadow-primary/50 transition-all hover:-translate-y-1">
                                    إرسال الطلب الآن
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* 7. Locations Section */}
            <section className="py-32 px-6 md:px-20 bg-medical-bg-alt relative overflow-hidden">
                <div className="max-w-7xl mx-auto relative z-10">
                    <SectionHeading 
                        center
                        badge="مقراتنا"
                        title="أين تجدنا؟"
                        desc="نتشرف باستقبالكم في فروعنا المجهزة بأحدث التقنيات."
                    />
                    
                    <div className="grid md:grid-cols-2 gap-12 mt-20">
                        {/* Branch 1 */}
                        <motion.div 
                            whileHover={{ y: -10 }}
                            className="p-12 rounded-[4rem] bg-white/5 border border-white/10 hover:border-medical-cyan/50 transition-all group relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 w-64 h-64 bg-medical-cyan/5 rounded-full -translate-y-32 translate-x-32 blur-3xl pointer-events-none" />
                            <div className="relative z-10 text-right">
                                <div className="w-24 h-24 rounded-[2rem] bg-medical-cyan/10 flex items-center justify-center text-medical-cyan mb-8 mr-auto">
                                    <MapPin size={48} />
                                </div>
                                <h3 className="text-3xl font-black text-white mb-4">فرع وسط البلد</h3>
                                <div className="flex items-center gap-3 justify-end text-medical-cyan font-bold mb-6">
                                    القاهرة
                                    <div className="w-2 h-2 rounded-full bg-medical-cyan animate-pulse" />
                                </div>
                                <p className="text-slate-400 text-xl leading-relaxed mb-10 font-medium">
                                    عند الغرفة التجارية عمارة رقم ٢١ الدور الثاني عيادة مودة
                                </p>
                                <a 
                                    href="https://maps.app.goo.gl/dWzq12my8avpqw818?g_st=ipc" 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-4 px-10 py-5 bg-medical-cyan text-medical-bg rounded-2xl font-black transition-all hover:shadow-[0_20px_40px_rgba(110,193,228,0.3)] hover:-translate-y-1 group/btn"
                                >
                                    <Navigation size={22} className="group-hover/btn:rotate-12 transition-transform" />
                                    انتقل للموقع الآن
                                </a>
                            </div>
                        </motion.div>

                        {/* Branch 2 */}
                        <motion.div 
                            whileHover={{ y: -10 }}
                            className="p-12 rounded-[4rem] bg-white/5 border border-white/10 hover:border-medical-secondary/50 transition-all group relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 w-64 h-64 bg-medical-secondary/5 rounded-full -translate-y-32 translate-x-32 blur-3xl pointer-events-none" />
                            <div className="relative z-10 text-right">
                                <div className="w-24 h-24 rounded-[2rem] bg-medical-secondary/10 flex items-center justify-center text-medical-secondary mb-8 mr-auto">
                                    <MapPin size={48} />
                                </div>
                                <h3 className="text-3xl font-black text-white mb-4">فرع التجمع الخامس</h3>
                                <div className="flex items-center gap-3 justify-end text-medical-secondary font-bold mb-6">
                                    القاهرة الجديدة
                                    <div className="w-2 h-2 rounded-full bg-medical-secondary animate-pulse" />
                                </div>
                                <p className="text-slate-400 text-xl leading-relaxed mb-10 font-medium">
                                    مول الـ CMC خلف المستشفى الجوي الدور الثالث عيادة رقم ٣٢٨
                                </p>
                                <a 
                                    href="https://maps.app.goo.gl/SVpxf82AtVc5odPe9?g_st=ic" 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-4 px-10 py-5 bg-medical-secondary text-medical-bg rounded-2xl font-black transition-all hover:shadow-[0_20px_40px_rgba(240,138,138,0.3)] hover:-translate-y-1 group/btn"
                                >
                                    <Navigation size={22} className="group-hover/btn:rotate-12 transition-transform" />
                                    انتقل للموقع الآن
                                </a>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-24 px-6 md:px-20 border-t border-white/5 bg-medical-bg-alt relative overflow-hidden">
                <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-16 relative z-10 text-right" dir="rtl">
                    <div className="md:col-span-1 space-y-8">
                        <div className="flex items-center gap-4 justify-end">
                            <span className="text-3xl font-black text-white">د. خالد الأمير</span>
                            <LogoImage className="w-14 h-14" animated={false} />
                        </div>
                        <p className="text-slate-400 max-w-sm leading-relaxed font-medium text-lg">
                            استشاري جراحات السمنة والمناظير. نسعى لتغيير حياة مرضانا من خلال جراحات آمنة ونتائج مبنية على العلم والخبرة.
                        </p>
                        <div className="flex items-center gap-4 justify-end">
                            <a href="https://www.facebook.com/share/1AchxGLBaA/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-medical-cyan hover:border-transparent transition-all">
                                <Facebook size={18} />
                            </a>
                            <a href="https://www.instagram.com/dr.khaledelamir?igsh=MWZrYjNwbWs1MDE1Zg==" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-medical-cyan hover:border-transparent transition-all">
                                <Instagram size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-medical-cyan hover:border-transparent transition-all">
                                <Youtube size={18} />
                            </a>
                        </div>
                    </div>

                    <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="p-8 rounded-[3rem] bg-white/5 border border-white/10 hover:border-medical-cyan/50 transition-all group/card">
                            <div className="flex items-center gap-4 mb-6 justify-end">
                                <div>
                                    <h4 className="text-white font-black text-xl">فرع وسط البلد</h4>
                                    <p className="text-medical-cyan text-xs font-bold mt-1 uppercase tracking-widest">القاهرة</p>
                                </div>
                                <div className="w-14 h-14 rounded-2xl bg-medical-cyan/10 flex items-center justify-center text-medical-cyan group-hover/card:bg-medical-cyan group-hover/card:text-medical-bg transition-colors">
                                    <MapPin size={28} />
                                </div>
                            </div>
                            <p className="text-slate-400 text-sm mb-8 leading-relaxed font-medium">
                                عند الغرفة التجارية عمارة رقم ٢١ الدور الثاني عيادة مودة
                            </p>
                            <a 
                                href="https://maps.app.goo.gl/dWzq12my8avpqw818?g_st=ipc" 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="w-full py-4 rounded-2xl bg-white/10 text-white text-sm font-black flex items-center justify-center gap-3 hover:bg-medical-cyan hover:text-medical-bg transition-all group"
                            >
                                <Navigation size={18} className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                                عرض الموقع على الخريطة
                            </a>
                        </div>

                        <div className="p-8 rounded-[3rem] bg-white/5 border border-white/10 hover:border-medical-secondary/50 transition-all group/card">
                            <div className="flex items-center gap-4 mb-6 justify-end">
                                <div>
                                    <h4 className="text-white font-black text-xl">فرع التجمع الخامس</h4>
                                    <p className="text-medical-secondary text-xs font-bold mt-1 uppercase tracking-widest">القاهرة الجديدة</p>
                                </div>
                                <div className="w-14 h-14 rounded-2xl bg-medical-secondary/10 flex items-center justify-center text-medical-secondary group-hover/card:bg-medical-secondary group-hover/card:text-medical-bg transition-colors">
                                    <MapPin size={28} />
                                </div>
                            </div>
                            <p className="text-slate-400 text-sm mb-8 leading-relaxed font-medium">
                                مول الـ CMC خلف المستشفى الجوي الدور الثالث عيادة رقم ٣٢٨
                            </p>
                            <a 
                                href="https://maps.app.goo.gl/SVpxf82AtVc5odPe9?g_st=ic" 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="w-full py-4 rounded-2xl bg-white/10 text-white text-sm font-black flex items-center justify-center gap-3 hover:bg-medical-secondary hover:text-medical-bg transition-all group"
                            >
                                <Navigation size={18} className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                                عرض الموقع على الخريطة
                            </a>
                        </div>
                    </div>

                    <div className="space-y-8">
                        <h4 className="font-black text-white uppercase tracking-widest text-sm">روابط سريعة</h4>
                        <ul className="space-y-4">
                            {[
                                { name: 'من نحن', id: '#about' },
                                { name: 'خدماتنا', id: '#procedures' },
                                { name: 'قصص النجاح', id: '#results' },
                                { name: 'تواصل معنا', id: '#booking' }
                            ].map((link) => (
                                <li key={link.name}>
                                    <a href={link.id} className="text-slate-500 hover:text-medical-cyan transition-colors text-base font-bold flex items-center justify-end gap-2 group">
                                        {link.name}
                                        <ChevronLeft size={16} className="opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
                <div className="max-w-7xl mx-auto pt-16 mt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-center text-sm">
                     <p className="text-slate-600 font-black uppercase tracking-widest">
                        &copy; ٢٠٢٦ عيادات د. خالد الأمير. كل الحقوق محفوظة.
                     </p>
                    <p className="text-medical-cyan/30 font-black uppercase tracking-widest">
                        High-End Obesity Care Excellence
                    </p>
                </div>
            </footer>

            {/* Procedure Details Modal */}
            <AnimatePresence>
                {selectedProcedure && (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center p-6 md:p-12 bg-medical-bg/95 backdrop-blur-xl"
                        onClick={() => setSelectedProcedure(null)}
                    >
                        <motion.div 
                            initial={{ scale: 0.9, y: 50, opacity: 0 }}
                            animate={{ scale: 1, y: 0, opacity: 1 }}
                            exit={{ scale: 0.9, y: 50, opacity: 0 }}
                            className="relative max-w-5xl w-full max-h-[90vh] bg-medical-bg-alt rounded-[4rem] overflow-y-auto border border-white/10 shadow-2xl p-10 md:p-20 scrollbar-hide"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button 
                                onClick={() => setSelectedProcedure(null)}
                                className="absolute top-10 left-10 p-4 bg-white/5 hover:bg-white/10 rounded-full text-slate-400 hover:text-white transition-all border border-white/10 group"
                            >
                                <X size={32} className="group-hover:rotate-90 transition-transform duration-500" />
                            </button>

                            <div className="space-y-12 text-right">
                                <div className="space-y-6">
                                    <div className="inline-flex items-center gap-3 px-6 py-2 bg-medical-cyan/10 text-medical-cyan rounded-full text-xs font-black uppercase tracking-widest border border-medical-cyan/20">
                                        تفاصيل الإجراء الطبي
                                    </div>
                                    <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter leading-none">
                                        {selectedProcedure.title}
                                    </h2>
                                    <p className="text-2xl font-bold text-medical-cyan">{selectedProcedure.subtitle}</p>
                                </div>

                                <div className="p-10 rounded-[3rem] bg-white/5 border border-white/10 text-xl text-slate-300 leading-relaxed font-medium">
                                    {selectedProcedure.description}
                                </div>

                                <div className="grid md:grid-cols-2 gap-12">
                                    <div className="space-y-8">
                                        <h3 className="text-2xl font-black text-white flex items-center gap-4 justify-end">
                                            المميزات والنتائج
                                            <Sparkles className="text-medical-gold" size={28} />
                                        </h3>
                                        <div className="space-y-6">
                                            {selectedProcedure.benefits.map((benefit: string, i: number) => (
                                                <div key={i} className="flex items-center gap-6 group">
                                                    <div className="w-10 h-10 rounded-2xl bg-medical-cyan/10 flex items-center justify-center text-medical-cyan border border-medical-cyan/20 group-hover:bg-medical-cyan group-hover:text-white transition-all">
                                                        <Check size={20} />
                                                    </div>
                                                    <span className="text-lg font-bold text-slate-400 group-hover:text-white transition-colors">{benefit}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="space-y-8">
                                        <h3 className="text-2xl font-black text-white flex items-center gap-4 justify-end">
                                            خارطة الطريق للعملية
                                            <Activity className="text-medical-accent" size={28} />
                                        </h3>
                                        <div className="space-y-6">
                                            {selectedProcedure.process.map((p: any, i: number) => (
                                                <div key={i} className="p-8 rounded-[2.5rem] bg-white/5 border border-white/10 hover:border-medical-accent/30 transition-all group">
                                                    <div className="text-xs font-black text-medical-accent uppercase tracking-widest mb-3">المرحلة {i + 1}</div>
                                                    <h4 className="text-xl font-bold text-white mb-2">{p.step}</h4>
                                                    <p className="text-sm text-slate-400 leading-relaxed">{p.detail}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="p-12 rounded-[4rem] bg-gradient-to-r from-medical-primary/20 to-medical-accent/20 border border-white/10 flex flex-col md:flex-row items-center justify-between gap-10">
                                    <div className="text-right flex-1">
                                        <h4 className="text-2xl font-black text-white mb-2">فترة الاستشفاء</h4>
                                        <p className="text-slate-300 font-medium">{selectedProcedure.recovery}</p>
                                    </div>
                                    <motion.button 
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={() => {
                                            setSelectedProcedure(null);
                                            document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
                                        }}
                                        className="btn-primary whitespace-nowrap"
                                    >
                                        احجز استشارتك الآن
                                    </motion.button>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Lightbox Modal */}
            <AnimatePresence>
                {selectedImage && (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[150] flex items-center justify-center p-4 md:p-10 bg-medical-bg/95 backdrop-blur-3xl"
                        onClick={() => setSelectedImage(null)}
                    >
                        <motion.button 
                            className="absolute top-8 left-8 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors z-[160]"
                            onClick={() => setSelectedImage(null)}
                        >
                            <X size={24} />
                        </motion.button>
                        
                        <motion.div 
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="relative max-w-7xl max-h-full aspect-auto flex items-center justify-center"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <img 
                                src={selectedImage} 
                                alt="Expanded view" 
                                className="max-w-full max-h-[90vh] object-contain rounded-3xl shadow-2xl border border-white/10"
                                referrerPolicy="no-referrer"
                            />
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
