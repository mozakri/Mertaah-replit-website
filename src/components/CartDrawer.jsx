import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";
import { Button } from "./ui/Button";

const CartDrawer = () => {
    const {
        cartItems,
        isCartOpen,
        setIsCartOpen,
        removeFromCart,
        updateQuantity,
        cartTotal,
    } = useCart();
    const { language } = useLanguage();
    const tr = translations[language].cart;
    const commonTr = translations[language].products; // for currency

    return (
        <AnimatePresence>
            {isCartOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/50 z-50 backdrop-blur-sm"
                        onClick={() => setIsCartOpen(false)}
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-white shadow-2xl flex flex-col h-full"
                        style={{ right: language === 'ar' ? 'auto' : 0, left: language === 'ar' ? 0 : 'auto' }} // Handle RTL drawer position
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between p-4 border-b">
                            <h2 className="text-xl font-bold text-brand-blue flex items-center gap-2">
                                <ShoppingBag className="w-5 h-5" />
                                {tr.title}
                            </h2>
                            <button
                                onClick={() => setIsCartOpen(false)}
                                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                            >
                                <X className="w-6 h-6 text-gray-500" />
                            </button>
                        </div>

                        {/* Cart Items */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-4">
                            {cartItems.length === 0 ? (
                                <div className="flex flex-col items-center justify-center h-full text-gray-500 gap-4">
                                    <ShoppingBag className="w-16 h-16 text-gray-300" />
                                    <p className="text-lg">{tr.empty}</p>
                                    <Button variant="outline" onClick={() => setIsCartOpen(false)}>
                                        {tr.continue}
                                    </Button>
                                </div>
                            ) : (
                                cartItems.map((item) => {
                                    const displayName = language === 'ar' && item.nameAr ? item.nameAr : item.name;
                                    return (
                                        <div
                                            key={item.id}
                                            className="flex gap-4 p-3 bg-gray-50 rounded-lg border border-gray-100"
                                        >
                                            <div className="w-20 h-20 bg-white rounded-md flex-shrink-0 overflow-hidden border">
                                                <img
                                                    src={item.image}
                                                    alt={displayName}
                                                    className="w-full h-full object-contain"
                                                />
                                            </div>
                                            <div className="flex-1 flex flex-col justify-between">
                                                <div>
                                                    <h3 className="font-semibold text-brand-blue line-clamp-1">
                                                        {displayName}
                                                    </h3>
                                                    <p className="text-sm text-gray-500">
                                                        {item.price.toFixed(2)} {commonTr.currency}
                                                    </p>
                                                </div>
                                                <div className="flex items-center justify-between mt-2">
                                                    <div className="flex items-center gap-2">
                                                        <button
                                                            onClick={() => updateQuantity(item.id, -1)}
                                                            className="p-1 hover:bg-white rounded-md border text-gray-600 disabled:opacity-50"
                                                        >
                                                            <Minus className="w-4 h-4" />
                                                        </button>
                                                        <span className="w-8 text-center text-sm font-medium">
                                                            {item.quantity}
                                                        </span>
                                                        <button
                                                            onClick={() => updateQuantity(item.id, 1)}
                                                            className="p-1 hover:bg-white rounded-md border text-gray-600"
                                                        >
                                                            <Plus className="w-4 h-4" />
                                                        </button>
                                                    </div>
                                                    <button
                                                        onClick={() => removeFromCart(item.id)}
                                                        className="text-red-500 p-1 hover:bg-red-50 rounded"
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    )
                                })
                            )}
                        </div>

                        {/* Footer */}
                        {cartItems.length > 0 && (
                            <div className="p-4 border-t bg-gray-50">
                                <div className="flex justify-between items-center mb-4">
                                    <span className="text-gray-600">{tr.subtotal}</span>
                                    <span className="text-xl font-bold text-brand-blue">
                                        {cartTotal.toFixed(2)} {commonTr.currency}
                                    </span>
                                </div>
                                <Button className="w-full py-6 text-lg" size="lg">
                                    {tr.checkout}
                                </Button>
                                <p className="text-xs text-center text-gray-500 mt-2">
                                    {tr.note}
                                </p>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default CartDrawer;
