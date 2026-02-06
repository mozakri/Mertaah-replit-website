import Hero from "../components/Hero";
import Features from "../components/Features";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";
import { Button } from "../components/ui/Button";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";

const Home = () => {
    // Show first 3 products as featured
    const featuredProducts = products.slice(0, 3);
    const { language } = useLanguage();
    const tr = translations[language].products;

    return (
        <>
            <Hero />

            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                        <div className="max-w-xl">
                            <span className="text-brand-accent font-bold uppercase tracking-wider text-sm mb-2 block">{tr.title}</span>
                            <h2 className="text-4xl font-bold text-brand-blue">{tr.featuredTitle}</h2>
                        </div>
                        <Link to="/products">
                            <Button variant="outline" className="group">
                                {tr.viewAll}
                                <ArrowRight className={`w-4 h-4 group-hover:translate-x-1 transition-transform ${language === 'ar' ? 'mr-2 rotate-180' : 'ml-2'}`} />
                            </Button>
                        </Link>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {featuredProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </section>

            <Features />
        </>
    );
};

export default Home;
