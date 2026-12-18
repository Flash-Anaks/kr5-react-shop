# Контрольная работа №5

Тема: «Компонентная frontend-разработка на React или Vue с подготовкой проекта к подключению backend API».

## Практическая работа №19

- Создан проект `kr5-react-shop` через Vite.
- Подготовлена структура `src`.
- Создан массив товаров `src/data/products.js`.
- Созданы компоненты `Header`, `ProductCard`, `ProductList`.
- Данные передаются через props, список выводится через `map()` и `key`.
- Добавлены базовые стили.

## Запуск

```bash
npm install
npm run dev
```

## Практическая работа №20

- Созданы `CatalogPage` и `CatalogControls`.
- Логика поиска, фильтрации и сортировки вынесена в `src/utils/productUtils.js`.
- Реализованы `useState`, поиск, фильтрация, сортировка и пустое состояние.
- Добавлен счётчик добавленных товаров.

## Практическая работа №21

- Созданы `OrderPage`, `FormField` и `src/utils/formValidation.js`.
- Реализована controlled-форма с валидацией.
- Ошибки выводятся в интерфейсе без `alert()`.
- Черновик формы восстанавливается и сохраняется в `localStorage`.
- Счётчик добавлений сохраняется в `localStorage`.

## Практическая работа №22

- Установлен `react-router-dom`.
- Приложение обёрнуто в `BrowserRouter`.
- Настроены `Routes` и `Route`.
- Созданы `HomePage`, `ProductPage`, `CartPage` и `NotFoundPage`.
- Реализован маршрут `/catalog/:productId` через `useParams`.
- Навигация использует `Link` и `NavLink`.

## Практическая работа №23

- Создан `public/products.json`.
- Создан API-слой `src/api/productsApi.js`.
- Реализованы `requestJson`, `getProducts`, `getProductById`.
- Каталог и страница товара загружают данные через API-слой.
- Добавлены состояния загрузки и ошибки, повторная загрузка.
- Используется `AbortController`.
- Источник данных — mock-файл `public/products.json`.

## Практическая работа №24

- Установлен Material UI и необходимые Emotion-зависимости.
- Создана тема `src/theme/muiTheme.js`.
- Подключены `ThemeProvider` и `CssBaseline`.
- Обновлены Header, карточки товаров и элементы управления каталогом.
- Обновлена форма заявки.
- Ошибки формы отображаются через `error` и `helperText`.
- Сообщения и ошибки отображаются через `Alert`.
- Состояния загрузки отображаются через `CircularProgress`.
- Сохранены React Router и API-слой.