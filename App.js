import React, { useEffect, useState } from 'react';
import { Container, Box, CircularProgress, Snackbar, Alert, Dialog, DialogTitle, DialogContent, DialogActions, Button, Typography, Divider } from '@mui/material';
import { ReceiptLong, LocalMall } from '@mui/icons-material';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection'; // YENİ: Hero Section
import ProductList from './components/ProductList';
import CartDrawer from './components/CartDrawer';
import CheckoutPage from './components/CheckoutPage';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';
import ProductDialog from './components/ProductDialog';
import AuthDialog from './components/AuthDialog';
import ProductDetailDialog from './components/ProductDetailDialog';
import FavoritesDialog from './components/FavoritesDialog'; // YENİ
import OrdersDialog from './components/OrdersDialog'; // YENİ
import ProfileSettingsDialog from './components/ProfileSettingsDialog'; // YENİ // YENİ


function App() {
    // --- STATE ---
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [sortOrder, setSortOrder] = useState("default");
    const [loading, setLoading] = useState(true);

    const [selectedProduct, setSelectedProduct] = useState(null);
    const [detailOpen, setDetailOpen] = useState(false);

    // YENİ: Hero ve Kategori State
    const [heroData, setHeroData] = useState({
        title: "Welcome to Retro Tech",
        subtitle: "The most legendary consoles and games of the past are here with today's quality. Complete your collection, live the nostalgia."
    });
    const [selectedCategory, setSelectedCategory] = useState("all");

    const [user, setUser] = useState(null);
    const [authOpen, setAuthOpen] = useState(false);

    const [adminAuthOpen, setAdminAuthOpen] = useState(false);
    const [adminOpen, setAdminOpen] = useState(false);
    const [adminPassword, setAdminPassword] = useState("");
    const [adminTab, setAdminTab] = useState(0);

    const [users, setUsers] = useState([]);

    const [editMode, setEditMode] = useState(false);
    const [productForm, setProductForm] = useState({ id: null, name: '', description: '', price: '', stock: '', categoryId: 1, imageUrl: '' });

    const [openProductDialog, setOpenProductDialog] = useState(false);

    const [orders, setOrders] = useState([]);
    const [selectedOrder, setSelectedOrder] = useState(null);

    const [favoritesOpen, setFavoritesOpen] = useState(false);
    const [ordersOpen, setOrdersOpen] = useState(false);
    const [profileSettingsOpen, setProfileSettingsOpen] = useState(false);

    const [cart, setCart] = useState([]);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [currentPage, setCurrentPage] = useState('home');
    const [notification, setNotification] = useState({ open: false, message: '', severity: 'success' });

    const [paymentForm, setPaymentForm] = useState({ cardName: '', cardNumber: '', expiryDate: '', cvv: '' });

    const categories = [
        { id: 1, title: "🎮 Home Consoles" },
        { id: 2, title: "👾 Handhelds" },
        { id: 3, title: "💿 Video Games" },
        { id: 4, title: "🔌 Accessories" },
        { id: 5, title: "🏆 Collectibles" }
    ];

    const fetchProducts = () => {
        setLoading(true);
        fetch('http://localhost:8080/api/products')
            .then(response => response.json())
            .then(data => {
                setProducts(data);
                setFilteredProducts(data);
                setLoading(false);
            })
            .catch(error => {
                console.error("Fetch error:", error);
                setLoading(false);
                setNotification({ open: true, message: 'Server connection failed! (Demo mode)', severity: 'warning' });
            });
    };

    useEffect(() => { fetchProducts(); }, []);

    useEffect(() => {
        let result = products;
        if (searchTerm !== "") result = result.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));
        if (selectedCategory !== "all") result = result.filter(p => p.categoryId === selectedCategory);

        if (sortOrder === "asc") result = [...result].sort((a, b) => a.price - b.price);
        else if (sortOrder === "desc") result = [...result].sort((a, b) => b.price - a.price);
        setFilteredProducts(result);
    }, [searchTerm, sortOrder, selectedCategory, products]);


    const handleImageUpload = (e, type) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                if (type === 'product') {
                    setProductForm({ ...productForm, imageUrl: reader.result });
                }
            };
            reader.readAsDataURL(file);
        }
    };

    const handleLogin = (userData) => {
        setUser(userData);
        setAuthOpen(false);
        setNotification({ open: true, message: `Welcome, ${userData.username}!`, severity: 'success' });
        if (userData.username === 'admin') fetchUsers();
    };

    const handleLogout = () => {
        setUser(null);
        setAdminOpen(false);
        setNotification({ open: true, message: 'Logged out.', severity: 'info' });
    };

    const fetchUsers = () => {
        fetch('http://localhost:8080/api/users')
            .then(res => res.json())
            .then(data => setUsers(data));
    };

    useEffect(() => {
        if (adminOpen) fetchUsers();
    }, [adminOpen]);

    const handleToggleBan = (id) => {
        fetch(`http://localhost:8080/api/users/${id}/ban`, { method: 'PUT' })
            .then(res => res.json())
            .then(updatedUser => {
                setUsers(users.map(u => u.id === id ? updatedUser : u));
                setNotification({ open: true, message: `User status updated: ${updatedUser.banned ? 'Banned' : 'Active'}`, severity: 'info' });
            });
    };

    const handleUpdateUser = (id, updatedData) => {
        fetch(`http://localhost:8080/api/users/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updatedData)
        })
            .then(res => res.json())
            .then(updatedUser => {
                setUser(updatedUser);
                setNotification({ open: true, message: 'Profile updated successfully!', severity: 'success' });
            })
            .catch(() => setNotification({ open: true, message: 'Update failed!', severity: 'error' }));
    };

    const handleSaveProduct = () => {
        const productData = { ...productForm, price: parseFloat(productForm.price), stock: parseInt(productForm.stock) };
        const method = editMode ? 'PUT' : 'POST';
        const url = editMode ? `http://localhost:8080/api/products/${productForm.id}` : 'http://localhost:8080/api/products';

        fetch(url, {
            method: method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(productData)
        })
            .then(response => {
                if (response.ok) {
                    setNotification({ open: true, message: editMode ? '✅ Product Updated!' : '✅ Product Saved!', severity: 'success' });
                    setOpenProductDialog(false);
                    fetchProducts();
                } else {
                    setNotification({ open: true, message: '❌ Save Failed!', severity: 'error' });
                }
            })
            .catch(error => { setNotification({ open: true, message: '❌ Server Error!', severity: 'error' }); });
    };

    const handleDeleteProduct = (id) => {
        if (window.confirm("Are you sure you want to delete this product?")) {
            fetch(`http://localhost:8080/api/products/${id}`, { method: 'DELETE' })
                .then(response => {
                    if (response.ok) {
                        setNotification({ open: true, message: '🗑️ Product Deleted', severity: 'warning' });
                        fetchProducts();
                    } else { setNotification({ open: true, message: '❌ Could not delete!', severity: 'error' }); }
                });
        }
    };

    const handleAdminLogin = () => {
        if (adminPassword === "admin123") {
            setAdminAuthOpen(false); setAdminPassword("");
            fetch('http://localhost:8080/api/orders').then(res => res.json()).then(data => { setOrders(data); setAdminOpen(true); }).catch(() => { setOrders([]); setAdminOpen(true); });
        } else { setNotification({ open: true, message: '❌ Incorrect Password!', severity: 'error' }); }
    };

    const handleOpenDetail = (product) => { setSelectedProduct(product); setDetailOpen(true); };
    const handleCloseDetail = () => { setDetailOpen(false); setSelectedProduct(null); };

    const addToCart = (product) => {
        if (product.stock <= 0) { setNotification({ open: true, message: '❌ Sorry, this product is out of stock!', severity: 'error' }); return; }
        const inCartCount = cart.filter(c => c.id === product.id).length;
        if (inCartCount >= product.stock) { setNotification({ open: true, message: '❌ You already added the last item in stock!', severity: 'warning' }); return; }
        setCart([...cart, product]);
        setNotification({ open: true, message: `${product.name} added to cart!`, severity: 'success' });
        if (detailOpen) handleCloseDetail();
    };

    const removeFromCart = (indexToRemove) => { setCart(cart.filter((_, index) => index !== indexToRemove)); };
    const totalAmount = cart.reduce((total, item) => total + item.price, 0);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        if (name === 'expiryDate') {
            let cleaned = value.replace(/\D/g, '');
            if (cleaned.length > 4) cleaned = cleaned.slice(0, 4);

            if (cleaned.length >= 3) {
                setPaymentForm({ ...paymentForm, [name]: cleaned.slice(0, 2) + '/' + cleaned.slice(2) });
            } else {
                setPaymentForm({ ...paymentForm, [name]: cleaned });
            }
        } else {
            setPaymentForm({ ...paymentForm, [name]: value });
        }
    };

    const handlePayment = (e) => {
        e.preventDefault();
        if (paymentForm.cardNumber.length !== 16) { setNotification({ open: true, message: 'Card number must be 16 digits!', severity: 'error' }); return; }
        const itemsString = cart.map(item => item.name).join(", ");

        const orderData = {
            customerName: paymentForm.cardName,
            cardNumber: paymentForm.cardNumber,
            totalAmount: totalAmount,
            purchasedItems: itemsString,
            userId: user ? user.id : null
        };
        fetch('http://localhost:8080/api/orders', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(orderData) })
            .then(response => {
                if (response.ok) {
                    setNotification({ open: true, message: '✅ Order Received!', severity: 'success' });
                    setCart([]); setPaymentForm({ cardName: '', cardNumber: '', expiryDate: '', cvv: '' });
                    setTimeout(() => { setCurrentPage('home'); fetchProducts(); }, 2000);
                } else { setNotification({ open: true, message: '❌ Error occurred.', severity: 'error' }); }
            })
            .catch(() => setNotification({ open: true, message: '❌ Server Error!', severity: 'error' }));
    };

    const handleBannerClick = () => {
        setTimeout(() => {
            const section = document.getElementById('products-section');
            if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
    };


    return (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>

            <Navbar
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
                cartCount={cart.length}
                onCartOpen={() => setIsCartOpen(true)}
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                sortOrder={sortOrder}
                onSortChange={setSortOrder}
                categories={categories}
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
                user={user}
                onOpenAuth={() => setAuthOpen(true)}
                onLogout={handleLogout}

                onOpenAdmin={() => setAdminOpen(true)}
                onOpenFavorites={() => setFavoritesOpen(true)}
                onOpenOrders={() => setOrdersOpen(true)}
                onOpenSettings={() => setProfileSettingsOpen(true)}
            />

            <CartDrawer
                open={isCartOpen}
                onClose={() => setIsCartOpen(false)}
                cart={cart}
                onRemoveFromCart={removeFromCart}
                totalAmount={totalAmount}
                onCheckout={() => { setIsCartOpen(false); setCurrentPage('checkout'); }}
            />

            <Container sx={{ mt: 4, mb: 4, flexGrow: 1 }}>
                {loading ? <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}><CircularProgress /></Box> : (
                    <>
                        {currentPage === 'home' && (
                            <>
                                <HeroSection
                                    title={heroData.title}
                                    subtitle={heroData.subtitle}
                                    onNiceClick={handleBannerClick}
                                />
                                <ProductList
                                    categories={categories}
                                    products={filteredProducts}
                                    onAddToCart={addToCart}
                                    onOpenDetail={handleOpenDetail}
                                    selectedCategory={selectedCategory}
                                />
                            </>
                        )}

                        {currentPage === 'checkout' && (
                            <CheckoutPage
                                onBack={() => setCurrentPage('home')}
                                totalAmount={totalAmount}
                                cartCount={cart.length}
                                paymentForm={paymentForm}
                                onInputChange={handleInputChange}
                                onPaymentSubmit={handlePayment}
                            />
                        )}
                    </>
                )}
            </Container>

            <Footer onOpenAdminAuth={() => setAdminAuthOpen(true)} />

            <AdminLogin
                open={adminAuthOpen}
                onClose={() => setAdminAuthOpen(false)}
                password={adminPassword}
                setPassword={setAdminPassword}
                onLogin={handleAdminLogin}
            />

            <AuthDialog
                open={authOpen}
                onClose={() => setAuthOpen(false)}
                onLogin={handleLogin}
            />

            <AdminDashboard
                open={adminOpen}
                onClose={() => setAdminOpen(false)}
                tab={adminTab}
                setTab={setAdminTab}
                orders={orders}
                selectedOrder={selectedOrder}
                setSelectedOrder={setSelectedOrder}
                products={products}
                onAddProduct={() => { setEditMode(false); setProductForm({ name: '', description: '', price: '', stock: '', categoryId: 1, imageUrl: '' }); setOpenProductDialog(true); }}
                onEditProduct={(p) => { setEditMode(true); setProductForm(p); setOpenProductDialog(true); }}
                onDeleteProduct={handleDeleteProduct}
                heroData={heroData}
                setHeroData={setHeroData}
                users={users}
                onToggleBan={handleToggleBan}
            />

            <ProductDialog
                open={openProductDialog}
                onClose={() => setOpenProductDialog(false)}
                editMode={editMode}
                form={productForm}
                setForm={setProductForm}
                categories={categories}
                onSave={handleSaveProduct}
                onImageUpload={handleImageUpload}
            />



            <Dialog open={!!selectedOrder} onClose={() => setSelectedOrder(null)} maxWidth="xs" fullWidth>
                {selectedOrder && (
                    <>
                        <DialogTitle sx={{ textAlign: 'center', borderBottom: '2px dashed #ccc' }}><ReceiptLong fontSize="large" color="action" /><Typography variant="h6">Order Detail</Typography></DialogTitle>
                        <DialogContent sx={{ mt: 2 }}><Box mb={1}><Typography color="text.secondary">Customer:</Typography><Typography fontWeight="bold">{selectedOrder.customerName}</Typography></Box><Divider sx={{ my: 1 }} /><Box mb={1}><Typography color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}><LocalMall fontSize="small" /> Purchased Items:</Typography><Typography fontWeight="bold" sx={{ bgcolor: '#f0f0f0', p: 1, borderRadius: 1, mt: 0.5 }}>{selectedOrder.purchasedItems || "No Item Info"}</Typography></Box><Divider sx={{ my: 1 }} /><Box display="flex" justifyContent="space-between"><Typography variant="h6">TOTAL:</Typography><Typography variant="h6" color="success.main">{selectedOrder.totalAmount} TL</Typography></Box></DialogContent><DialogActions><Button onClick={() => setSelectedOrder(null)} fullWidth variant="contained">Close</Button></DialogActions>
                    </>
                )}
            </Dialog>

            {/* ÜRÜN DETAY (Read Only + Community) */}
            <ProductDetailDialog
                open={detailOpen}
                onClose={handleCloseDetail}
                product={selectedProduct}
                onAddToCart={addToCart}
                user={user}
            />

            {/* YENİ: PROFİL DIALOGLARI */}
            <FavoritesDialog
                open={favoritesOpen}
                onClose={() => setFavoritesOpen(false)}
                user={user}
                products={products}
                onAddToCart={addToCart}
            />
            <OrdersDialog
                open={ordersOpen}
                onClose={() => setOrdersOpen(false)}
                user={user}
            />
            <ProfileSettingsDialog
                open={profileSettingsOpen}
                onClose={() => setProfileSettingsOpen(false)}
                user={user}
                onUpdateUser={handleUpdateUser}
            />

            {/* BİLDİRİMLER */}
            <Snackbar open={notification.open} autoHideDuration={3000} onClose={() => setNotification({ ...notification, open: false })}><Alert severity={notification.severity} sx={{ width: '100%' }}>{notification.message}</Alert></Snackbar>
        </div>
    );
}

export default App;