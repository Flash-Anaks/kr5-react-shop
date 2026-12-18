import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Divider,
  IconButton,
  Stack,
  Typography
} from '@mui/material';

import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';

import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function CartPage() {
  const {
    cartItems,
    totalCount,
    totalPrice,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart
  } = useCart();

  const formatPrice = (price) =>
    `${price.toLocaleString('ru-RU')} руб.`;

  return (
    <main className="app-main">
      <Stack spacing={3}>
        <Typography variant="h4" component="h2">
          Корзина
        </Typography>

        {cartItems.length === 0 ? (
          <Box sx={{ display: 'grid', gap: 2 }}>
            <Alert severity="info">
              Корзина пока пуста. Добавьте товары из каталога.
            </Alert>

            <Button
              component={Link}
              to="/catalog"
              variant="contained"
              sx={{ width: 'fit-content' }}
            >
              Перейти в каталог
            </Button>
          </Box>
        ) : (
          <>
            <Typography>
              Позиций: {cartItems.length} | Товаров: {totalCount}
            </Typography>

            <Stack spacing={2}>
              {cartItems.map((item) => (
                <Card key={item.id}>
                  <CardContent
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 2,
                      flexWrap: 'wrap'
                    }}
                  >
                    {item.image && (
                      <CardMedia
                        component="img"
                        image={item.image}
                        alt={item.title}
                        sx={{
                          width: 110,
                          height: 90,
                          objectFit: 'contain'
                        }}
                      />
                    )}

                    <Box sx={{ flexGrow: 1, minWidth: 150 }}>
                      <Typography variant="h6">
                        {item.title}
                      </Typography>

                      <Typography color="text.secondary">
                        {formatPrice(item.price)} за единицу
                      </Typography>

                      <Typography fontWeight="bold">
                        Сумма: {formatPrice(item.price * item.quantity)}
                      </Typography>
                    </Box>

                    <Stack direction="row" alignItems="center">
                      <IconButton
                        aria-label="Уменьшить количество"
                        onClick={() => decreaseQuantity(item.id)}
                      >
                        <RemoveIcon />
                      </IconButton>

                      <Typography sx={{ minWidth: 24, textAlign: 'center' }}>
                        {item.quantity}
                      </Typography>

                      <IconButton
                        aria-label="Увеличить количество"
                        onClick={() => increaseQuantity(item.id)}
                      >
                        <AddIcon />
                      </IconButton>
                    </Stack>

                    <IconButton
                        color="error"
                        aria-label="Удалить товар"
                        onClick={() => removeFromCart(item.id)}
                        >
                        ✕
                    </IconButton>
                  </CardContent>
                </Card>
              ))}
            </Stack>

            <Divider />

            <Box sx={{ display: 'grid', gap: 2 }}>
              <Typography variant="h5">
                Итого: {formatPrice(totalPrice)}
              </Typography>

              <Stack direction="row" spacing={2} flexWrap="wrap">
                <Button
                  component={Link}
                  to="/order"
                  variant="contained"
                >
                  Оформить заявку
                </Button>

                <Button
                  variant="outlined"
                  color="error"
                  onClick={clearCart}
                >
                  Очистить корзину
                </Button>

                <Button component={Link} to="/catalog">
                  Продолжить покупки
                </Button>
              </Stack>
            </Box>
          </>
        )}
      </Stack>
    </main>
  );
}

export default CartPage;