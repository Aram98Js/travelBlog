# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```
# 🌍 Putevye Zametki — Travel Platform

A Full-Stack travel platform built with React, TypeScript, Node.js, Express, and MongoDB.

🌐 **Live Demo:** https://putevyezametki.vercel.app

---

# 🇬🇧 English

## About the Project

Putevye Zametki is a modern Full-Stack web application designed for travelers who want to discover interesting places, explore new experiences, and share travel-related content.

The platform allows users to explore Travel, Food, and Relax categories, interact with posts, make bookings, and receive AI-powered recommendations.

It includes a user-facing interface and an admin dashboard for managing platform content.

## Features

### User Features
- 🔐 User registration and authentication with JWT
- 👤 User profile and account settings
- 🌍 Travel, Food, and Relax categories
- ❤️ Likes and 💬 comments
- 👁 Post view counter
- 🔍 Search and filtering
- 📄 Pagination
- 📅 Booking system for Travel, Food, and Relax posts
- 🌐 Multi-language support (English, Russian, Armenian)
- 📱 Responsive design

### AI Features
- 🤖 AI Chatbot for recommendations based on available platform content
- 👨‍🍳 AI Chef for generating meal suggestions based on available ingredients

### Admin Features
- 🛠 Admin dashboard
- 📝 Create, edit, and delete posts
- 🖼 Image upload and management
- 📊 Content management

## Technologies

### Frontend
- React
- TypeScript
- Vite
- React Router
- SCSS
- i18next
- Axios

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt
- Multer
- Cloudinary

### Integrations
- Google Gemini API
- EmailJS
- React Leaflet

## Project Structure


client/
 └── src/
     ├── components/
     ├── pages/
     ├── hooks/
     ├── services/
     ├── utils/
     └── ...

server/
 ├── controllers/
 ├── models/
 ├── routes/
 ├── middleware/
 └── ...


## Installation

Clone the repository:


git clone your-repository-link


### Frontend


cd client
npm install
npm run dev


### Backend


cd server
npm install
npm start

Create the required `.env` files for both frontend and backend and configure the necessary environment variables.

**Note:** Never commit API keys, passwords, JWT secrets, or other sensitive environment variables.

## Live Demo

🌐 https://putevyezametki.vercel.app

---

# 🇷🇺 Русский

## О проекте

Putevye Zametki — современное Full-Stack веб-приложение для путешественников, которое помогает открывать новые места, изучать интересные направления и делиться впечатлениями.

Платформа позволяет просматривать публикации в категориях Travel, Food и Relax, взаимодействовать с контентом, оформлять бронирования и получать рекомендации с помощью искусственного интеллекта.

Проект включает пользовательскую часть и административную панель для управления контентом.

## Возможности

### Возможности пользователя
- 🔐 Регистрация и авторизация с использованием JWT
- 👤 Личный кабинет и настройки профиля
- 🌍 Категории Travel, Food и Relax
- ❤️ Лайки и 💬 комментарии
- 👁 Счетчик просмотров
- 🔍 Поиск и фильтрация
- 📄 Пагинация
- 📅 Система бронирования Travel, Food и Relax
- 🌐 Поддержка английского, русского и армянского языков
- 📱 Адаптивный дизайн

### AI-функции
- 🤖 AI Chatbot для рекомендаций на основе доступных публикаций платформы
- 👨‍🍳 AI Chef для предложений блюд на основе имеющихся ингредиентов

### Возможности администратора
- 🛠 Административная панель
- 📝 Создание, редактирование и удаление публикаций
- 🖼 Загрузка и управление изображениями
- 📊 Управление контентом

## Используемые технологии

### Frontend
- React
- TypeScript
- Vite
- React Router
- SCSS
- i18next
- Axios

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt
- Multer
- Cloudinary

### Интеграции
- Google Gemini API
- EmailJS
- React Leaflet

## Установка

Клонирование репозитория:

```bash
git clone your-repository-link
```

### Frontend

```bash
cd client
npm install
npm run dev
```

### Backend

```bash
cd server
npm install
npm start
```

Создайте необходимые `.env` файлы для frontend и backend и добавьте требуемые переменные окружения.

**Важно:** Не публикуйте API-ключи, пароли и секретные JWT-ключи в репозитории.

## Демо проекта

🌐 https://putevyezametki.vercel.app

---

# 🇦🇲 Հայերեն

## Նախագծի մասին

Putevye Zametki-ն ժամանակակից Full-Stack վեբ հավելված է՝ նախատեսված ճանապարհորդությունների, սննդի և հանգստի սիրահարների համար։

Հարթակը հնարավորություն է տալիս օգտատերերին բացահայտել նոր վայրեր, ուսումնասիրել հետաքրքիր ուղղություններ, կիսվել հրապարակումներով, փոխազդել բովանդակության հետ և կատարել ամրագրումներ։

Նախագիծը ներառում է օգտատիրոջ հատված և ադմինիստրատիվ վահանակ՝ բովանդակությունը կառավարելու համար։

## Հնարավորություններ

### Օգտատիրոջ հնարավորություններ
- 🔐 Գրանցում և մուտք JWT նույնականացմամբ
- 👤 Օգտատիրոջ անձնական էջ և կարգավորումներ
- 🌍 Travel, Food և Relax բաժիններ
- ❤️ Հավանումներ և 💬 մեկնաբանություններ
- 👁 Դիտումների հաշվիչ
- 🔍 Որոնում և ֆիլտրացիա
- 📄 Էջավորում (Pagination)
- 📅 Travel, Food և Relax հրապարակումների ամրագրման համակարգ
- 🌐 Անգլերեն, ռուսերեն և հայերեն լեզուների աջակցություն
- 📱 Responsive դիզայն

### Արհեստական բանականության հնարավորություններ
- 🤖 AI Chatbot՝ հարթակում առկա հրապարակումների հիման վրա առաջարկություններ ստանալու համար
- 👨‍🍳 AI Chef՝ առկա բաղադրիչների հիման վրա ուտեստների առաջարկություններ ստանալու համար

### Ադմինիստրատորի հնարավորություններ
- 🛠 Ադմինիստրատիվ վահանակ
- 📝 Հրապարակումների ավելացում, խմբագրում և ջնջում
- 🖼 Նկարների վերբեռնում և կառավարում
- 📊 Բովանդակության կառավարում

## Օգտագործված տեխնոլոգիաներ

### Frontend
- React
- TypeScript
- Vite
- React Router
- SCSS
- i18next
- Axios

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt
- Multer
- Cloudinary

### Ինտեգրացիաներ
- Google Gemini API
- EmailJS
- React Leaflet

## Տեղադրում

Կլոնավորեք repository-ն՝

```bash
git clone your-repository-link
```

### Frontend

```bash
cd client
npm install
npm run dev
```

### Backend

```bash
cd server
npm install
npm start
```

Ստեղծեք անհրաժեշտ `.env` ֆայլերը frontend-ի և backend-ի համար և ավելացրեք պահանջվող միջավայրի փոփոխականները։

**Կարևոր․** Մի հրապարակեք API բանալիները, գաղտնաբառերը և JWT գաղտնի բանալիները GitHub-ում։

## Նախագծի հղում

🌐 https://putevyezametki.vercel.app