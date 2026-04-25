import { motion } from "motion/react";

export const Overlay = () => {
  return (
    <div className="w-screen bg-transparent text-white font-sans overflow-x-hidden">
      {/* Test Section */}
      <section className="h-screen w-full flex flex-col items-center justify-center p-10 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-7xl md:text-9xl font-bold bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent"
        >
          رحلة التغيير
        </motion.h1>
        <p className="mt-8 text-2xl text-gray-400">تبدأ من هنا</p>
      </section>

      <section className="h-screen w-full flex flex-col items-center justify-center p-10 text-center">
         <h2 className="text-6xl font-bold">د. خالد مصطفى</h2>
         <p className="mt-4 text-xl text-gray-500">خبير جراحات السمنة</p>
      </section>

      <section className="h-screen w-full flex flex-col items-center justify-center p-10 text-center">
         <div className="p-20 bg-blue-600/20 rounded-full border border-blue-500 animate-pulse">
            <h3 className="text-4xl font-bold">ابدأ الآن</h3>
         </div>
      </section>

      {/* Extra space for scrolling */}
      <div className="h-[300vh]" />
    </div>
  );
};
