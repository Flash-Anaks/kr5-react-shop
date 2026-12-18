import { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Snackbar,
  Typography
} from '@mui/material';

import CatalogControls from '../components/CatalogControls';
import ProductList from '../components/ProductList';
import { getProducts } from '../api/productsApi';
import { getPreparedProducts } from '../utils/productUtils';
import { useCart } from '../context/CartContext';

function CatalogPage() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortType, setSortType] = useState('default');
  const [notification, setNotification] = useState('');

  const { addToCart, totalCount } = useCart();

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      try {
        setIsLoading(true);
        setError('');

        const loadedProducts = await getProducts({
          signal: controller.signal
        });

        setProducts(loadedProducts);
      } catch (err) {
        if (err.name === 'AbortError') return;
        setError(err.message || 'Не удалось загрузить товары.');
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadProducts();

    return () => controller.abort();
  }, [reloadKey]);

  function handleRetry() {
    setReloadKey((prevKey) => prevKey + 1);
  }

  function handleAddToCart(product) {
    addToCart(product);
    setNotification(`${product.title} добавлен в корзину`);
  }

  if (isLoading) {
    return (
      <main className="app-main">
        <Box sx={{ display: 'grid', placeItems: 'center', minHeight: 240 }}>
          <CircularProgress />
          <Typography sx={{ mt: 2 }}>Загрузка товаров...</Typography>
        </Box>
      </main>
    );
  }

  if (error) {
    return (
      <main className="app-main">
        <Box sx={{ display: 'grid', gap: 2 }}>
          <Alert severity="error">
            Не удалось загрузить каталог: {error}
          </Alert>
          <Button variant="contained" onClick={handleRetry}>
            Попробовать снова
          </Button>
        </Box>
      </main>
    );
  }

  const visibleProducts = getPreparedProducts(
    products,
    searchQuery,
    selectedCategory,
    sortType
  );

  return (
    <main className="app-main">
      <Box className="catalog-page" sx={{ display: 'grid', gap: 3 }}>
        <Box>
          <Typography variant="h4" component="h2" gutterBottom>
            Каталог товаров
          </Typography>
          <Typography>
            Найдено товаров: <strong>{visibleProducts.length}</strong>
          </Typography>
          <Typography>
            В корзине: <strong>{totalCount}</strong>
          </Typography>
        </Box>

        <CatalogControls
          searchQuery={searchQuery}
          selectedCategory={selectedCategory}
          sortType={sortType}
          onSearchChange={setSearchQuery}
          onCategoryChange={setSelectedCategory}
          onSortChange={setSortType}
        />

        <ProductList
          products={visibleProducts}
          onAddToCart={handleAddToCart}
        />
      </Box>

      <Snackbar
        open={Boolean(notification)}
        autoHideDuration={2500}
        onClose={() => setNotification('')}
        message={notification}
      />
    </main>
  );
}

export default CatalogPage;