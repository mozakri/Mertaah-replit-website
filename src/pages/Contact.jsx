import { Button } from "../components/ui/Button";
import { Mail, Phone, MapPin } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";

const Contact = () => {
    const { language } = useLanguage();
    const tr = translations[language].contact;

    return (
        <div className="pt-32 pb-20 bg-gray-50 min-h-screen">
            <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row">

                    {/* Info Section */}
                    <div className="bg-brand-blue text-white p-10 md:w-2/5 flex flex-col justify-between">
                        <div>
                            <h2 className="text-3xl font-bold mb-6">{tr.title}</h2>
                            <p className="text-brand-silver/80 mb-8 leading-relaxed">
                                {tr.desc}
                            </p>

                            <div className="space-y-6">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                                        <Phone className="w-5 h-5 text-brand-accent" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-brand-silver/60 uppercase font-bold tracking-wider">Phone</p>
                                        <p className="font-medium">+966 50 000 0000</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                                        <Mail className="w-5 h-5 text-brand-accent" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-brand-silver/60 uppercase font-bold tracking-wider">Email</p>
                                        <p className="font-medium">support@mertaah.com</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                                        <MapPin className="w-5 h-5 text-brand-accent" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-brand-silver/60 uppercase font-bold tracking-wider">Location</p>
                                        <p className="font-medium">Riyadh, Saudi Arabia</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-12">
                            <div className="flex gap-4">
                                {/* Social Icons Placeholder */}
                            </div>
                        </div>
                    </div>

                    {/* Form Section */}
                    <div className="p-10 md:w-3/5">
                        <h3 className="text-2xl font-bold text-brand-blue mb-6">{tr.formTitle}</h3>
                        <form className="space-y-6">
                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label htmlFor="firstName" className="text-sm font-medium text-gray-700">{tr.firstName}</label>
                                    <input type="text" id="firstName" className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-colors" placeholder={tr.placeholders.first} />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="lastName" className="text-sm font-medium text-gray-700">{tr.lastName}</label>
                                    <input type="text" id="lastName" className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-colors" placeholder={tr.placeholders.last} />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="email" className="text-sm font-medium text-gray-700">{tr.email}</label>
                                <input type="email" id="email" className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-colors" placeholder={tr.placeholders.email} />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="message" className="text-sm font-medium text-gray-700">{tr.message}</label>
                                <textarea id="message" rows="4" className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-colors resize-none" placeholder={tr.placeholders.message}></textarea>
                            </div>

                            <Button type="submit" size="lg" className="w-full">
                                {tr.send}
                            </Button>
                        </form>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Contact;
