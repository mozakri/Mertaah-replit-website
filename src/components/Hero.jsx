import { ArrowRight } from "lucide-react";
import { Button } from "./ui/Button";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";

const Hero = () => {
    const { language } = useLanguage();
    const tr = translations[language].hero;

    return (
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-brand-blue/5">
            {/* Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-white via-white to-brand-blue/10 -z-10" />

            <div className="container mx-auto px-4">
                <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-20">
                    {/* Content */}
                    <div className="flex-1 text-center lg:text-start space-y-8">
                        <h1 className="text-5xl lg:text-7xl font-black text-brand-blue tracking-tight leading-[1.1]">
                            <span className="block">{tr.title.split('.')[0]}.</span>
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-brand-accent">
                                {tr.title.split('.')[1]}
                            </span>
                        </h1>
                        <p className="text-lg text-gray-600 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                            {tr.subtitle}
                        </p>
                        <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                            <Link to="/products">
                                <Button size="lg" className="w-full sm:w-auto text-lg h-14 px-8 shadow-xl hover:translate-y-[-2px] transition-transform">
                                    {tr.shopNow}
                                    <ArrowRight className={`w-5 h-5 ${language === 'ar' ? 'mr-2 rotate-180' : 'ml-2'}`} />
                                </Button>
                            </Link>
                            <Button size="lg" variant="outline" className="w-full sm:w-auto h-14 px-8 border-2">
                                {tr.learnMore}
                            </Button>
                        </div>

                        {/* Trust Badges */}
                        <div className="pt-8 flex items-center justify-center lg:justify-start gap-8 text-sm font-semibold text-gray-400">
                            <span className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-green-500" />
                                {tr.badges.medical}
                            </span>
                            <span className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-blue-500" />
                                {tr.badges.shipping}
                            </span>
                            <span className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-purple-500" />
                                {tr.badges.support}
                            </span>
                        </div>
                    </div>

                    {/* Image */}
                    <div className="flex-1 relative w-full max-w-lg lg:max-w-none">
                        <div className="aspect-square relative z-10">
                            {/* Main Product Image Placeholder - ideally transparent PNG */}
                            <div className="w-full h-full bg-brand-blue rounded-[3rem] shadow-2xl skew-y-3 flex items-center justify-center overflow-hidden border-8 border-white transform transition-transform duration-500 hover:scale-105">
                                <img src="https://placehold.co/800x800/0B1E48/FFF?text=Hero+Image" alt="Hero Product" className="w-full h-full object-cover -skew-y-3 scale-110" />
                            </div>
                        </div>
                        {/* Decorative Elements */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-brand-accent/20 rounded-full blur-[100px] -z-10" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
