import { products } from "../data/products";
import ProductCard from "../components/ProductCard";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";

const Products = () => {
    const { language } = useLanguage();
    const tr = translations[language].products;

    return (
        <div className="pt-32 pb-20 container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
                <h1 className="text-4xl font-bold text-brand-blue mb-4">{tr.allProductsTitle}</h1>
                <p className="text-gray-600">
                    {tr.allProductsDesc}
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
};

export default Products;
