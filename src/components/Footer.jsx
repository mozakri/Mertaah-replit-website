import { Link } from "react-router-dom";
import { Facebook, Twitter, Instagram } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";

const Footer = () => {
    const { language } = useLanguage();
    const tr = translations[language].footer;

    return (
        <footer className="bg-brand-blue text-white pt-20 pb-10">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    {/* Brand */}
                    <div className="space-y-6">
                        <h2 className="text-2xl font-black tracking-tighter">MERTAAH.</h2>
                        <p className="text-brand-silver/60 text-sm leading-relaxed">
                            {tr.desc}
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-accent transition-colors">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-accent transition-colors">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-accent transition-colors">
                                <Facebook className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Links */}
                    <div>
                        <h3 className="font-bold mb-6 text-lg">{tr.shop}</h3>
                        <ul className="space-y-4 text-brand-silver/60 text-sm">
                            <li><Link to="/products" className="hover:text-white transition-colors">{tr.shop}</Link></li>
                            <li><Link to="/products" className="hover:text-white transition-colors">New Arrivals</Link></li>
                            {/* Add more meaningful links if needed */}
                        </ul>
                    </div>

                    {/* Links */}
                    <div>
                        <h3 className="font-bold mb-6 text-lg">{tr.support}</h3>
                        <ul className="space-y-4 text-brand-silver/60 text-sm">
                            <li><Link to="/contact" className="hover:text-white transition-colors">{translations[language].nav.contact}</Link></li>
                            {/* Placeholder links */}
                            <li><a href="#" className="hover:text-white transition-colors">FAQs</a></li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h3 className="font-bold mb-6 text-lg">{tr.stayUpdated}</h3>
                        <p className="text-brand-silver/60 text-sm mb-4">
                            {tr.subscribeDesc}
                        </p>
                        <form className="flex flex-col gap-2">
                            <input
                                type="email"
                                placeholder="Email"
                                className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-brand-accent transition-colors text-white placeholder:text-white/20"
                            />
                            <button className="bg-brand-accent text-white font-bold py-3 rounded-lg hover:bg-brand-accent/90 transition-colors">
                                {tr.subscribeBtn}
                            </button>
                        </form>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/10 text-center text-brand-silver/40 text-sm">
                    <p>© {new Date().getFullYear()} {tr.rights}</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
