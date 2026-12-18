import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import {
  AppBar,
  Badge,
  Box,
  Button,
  Toolbar,
  Typography
} from '@mui/material';
import { NavLink } from 'react-router-dom';

const navButtonSx = {
  color: 'inherit',
  '&.active': {
    backgroundColor: 'rgba(255, 255, 255, 0.16)'
  }
};

function Header() {
  const getActiveClassName = ({ isActive }) => (isActive ? 'active' : '');

  return (
    <AppBar position="static">
      <Toolbar sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
        <Box sx={{ flexGrow: 1 }}>
          <Typography variant="h6" component="h1">
            React Shop
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.85 }}>
            Учебный интернет-магазин на React
          </Typography>
        </Box>

        <Button
          component={NavLink}
          to="/"
          end
          className={getActiveClassName}
          sx={navButtonSx}
        >
          Главная
        </Button>

        <Button
          component={NavLink}
          to="/catalog"
          className={getActiveClassName}
          sx={navButtonSx}
        >
          Каталог
        </Button>

        <Button
          component={NavLink}
          to="/order"
          className={getActiveClassName}
          sx={navButtonSx}
        >
          Заявка
        </Button>

        <Button
          component={NavLink}
          to="/cart"
          className={getActiveClassName}
          sx={navButtonSx}
          startIcon={
            <Badge badgeContent={0} color="secondary" showZero>
              <ShoppingCartIcon />
            </Badge>
          }
        >
          Корзина
        </Button>
      </Toolbar>
    </AppBar>
  );
}

export default Header;