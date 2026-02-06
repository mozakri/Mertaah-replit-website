import { Plus } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";
import { Button } from "./ui/Button";

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();
    const { language } = useLanguage();
    const tr = translations[language].products;

    const displayName = language === "ar" && product.nameAr ? product.nameAr : product.name;

    return (
        <div className="group relative bg-white rounded-2xl border border-gray-100 hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col h-full">
            {/* Image */}
            <div className="relative aspect-square overflow-hidden bg-gray-50">
                <img
                    src={product.image}
                    alt={displayName}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-4 group-hover:translate-y-0">
                    <Button
                        onClick={() => addToCart(product)}
                        className="w-full shadow-lg"
                    >
                        <Plus className={`w-4 h-4 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                        {tr.addToCart}
                    </Button>
                </div>
            </div>

            {/* Details */}
            <div className="p-4 flex flex-col flex-1">
                <div className="mb-2">
                    <p className="text-xs text-brand-accent font-semibold uppercase tracking-wider">
                        {product.category}
                    </p>
                    <h3 className="font-bold text-brand-blue text-lg leading-tight group-hover:text-brand-accent transition-colors">
                        {displayName}
                    </h3>
                </div>
                <div className="mt-auto flex items-center justify-between">
                    <span className="text-xl font-bold text-gray-900">
                        {product.price} {tr.currency}
                    </span>
                    <button
                        onClick={() => addToCart(product)}
                        className="md:hidden p-2 bg-brand-blue text-white rounded-full shadow-lg"
                    >
                        <Plus className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
