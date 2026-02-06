import { ShieldCheck, ThermometerSnowflake, Activity, ThumbsUp } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";

const featureIcons = [ThermometerSnowflake, Activity, ThumbsUp, ShieldCheck];

const Features = () => {
    const { language } = useLanguage();
    const tr = translations[language].features;

    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl font-bold text-brand-blue mb-4">{tr.title}</h2>
                    <p className="text-gray-600">{tr.subtitle}</p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {tr.items.map((feature, index) => {
                        const Icon = featureIcons[index];
                        return (
                            <div key={index} className="p-8 rounded-2xl bg-gray-50 border border-gray-100 hover:shadow-lg transition-shadow text-center group">
                                <div className="w-14 h-14 mx-auto bg-white rounded-full flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 transition-transform duration-300 text-brand-accent">
                                    <Icon className="w-7 h-7" />
                                </div>
                                <h3 className="font-bold text-xl text-brand-blue mb-3">{feature.title}</h3>
                                <p className="text-gray-500 leading-relaxed text-sm">
                                    {feature.desc}
                                </p>
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    );
};

export default Features;
