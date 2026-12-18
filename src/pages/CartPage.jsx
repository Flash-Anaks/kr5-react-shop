import { Button, Paper, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

function CartPage() {
  return (
    <main className="app-main">
      <Paper elevation={2} sx={{ p: 4, display: 'grid', gap: 2 }}>
        <Typography variant="h4" component="h2">
          Корзина
        </Typography>
        <Typography color="text.secondary">
          На данном этапе корзина является учебной заготовкой. Полноценная
          логика корзины может быть реализована отдельно.
        </Typography>
        <Button component={Link} to="/catalog" variant="contained">
          Вернуться в каталог
        </Button>
      </Paper>
    </main>
  );
}

export default CartPage;