# Web & Node.js Projects

[![CI](https://github.com/Space27/frontend-Node.js-experience/actions/workflows/ci.yml/badge.svg)](https://github.com/Space27/frontend-Node.js-experience/actions/workflows/ci.yml)
[![Live Demo](https://img.shields.io/badge/Live_Demo-GitHub_Pages-2ea44f?logo=githubpages)](https://space27.github.io/frontend-Node.js-experience/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Коллекция веб-приложений и браузерных игр на **Vanilla JS**, **Express**, **Angular**, **React**, **Vue** и **NestJS** -
от 2D Canvas-игр до fullstack-систем с WebSockets и HTTPs.

## Обзор проектов

| Проект                      | Описание                                                                                | Стек                                                  | Ссылки                                                                                                 |
|-----------------------------|-----------------------------------------------------------------------------------------|-------------------------------------------------------|--------------------------------------------------------------------------------------------------------|
| **2D Dungeon Action**       | Пиксельная 2D-игра с видом сверху, интеллектуальными противниками и способностями       | HTML, CSS, Vanilla JS, Canvas 2D                      | [Live Demo](https://space27.github.io/frontend-Node.js-experience/dungeon/) · [Код](<cw(js-game)>)     |
| **Tetris**                  | Классический Тетрис с таблицей лидеров, уровнями и звуками                              | HTML, CSS, Vanilla JS, Canvas 2D                      | [Live Demo](https://space27.github.io/frontend-Node.js-experience/tetris/) · [Код](<lab1(js-tetris)>)  |
| **Stock Exchange Platform** | Fullstack-симулятор биржи акций в реальном времени (бэкенд + админка + кабинет брокера) | NestJS, React, MUI, Vue, Vuetify, Socket.IO, Chart.js | [Server](<lab56(nest-js-stocks)>) · [Admin](<lab5(react-stocks)>) · [Broker](<lab6(vue-stocks)>)       |
| **Social Network**          | Fullstack-соцсеть с HTTPS-сервером, админ-панелью и лентой новостей в реальном времени  | Express, Pug, Bootstrap, Angular, Material, Socket.IO | [Server & Admin](<lab34(express-bootstrap-social-network)>) · [Client](<lab4(angular-social-network)>) |
| **Home Library**            | CRUD-приложение «Домашняя библиотека» с учётом выдачи книг                              | Express, Pug, Multer, AJAX                            | [Код](<lab2(express-js-library)>)                                                                      |

---

## 1. 2D Dungeon Action

>
**[Играть в браузере (Live Demo)](https://space27.github.io/frontend-Node.js-experience/dungeon/)** · [Исходный код](<cw(js-game)>)

Двумерная пиксельная игра с видом сверху, тайловыми картами (Tiled) и поиском пути у противников.

<img src="screenshots/cw.png" alt="2D Dungeon Action" width="720" />

**Возможности:**

* Противники преследуют игрока и атакуют при приближении.
* Бонусы на карте: здоровье (`+50`), мана (`+50`), очки (`+50`).
* Способности: `Пробел` / `ЛКМ` - выстрел (25 маны), `E` - щит (50 маны), `Q` - самонаводящийся снаряд (100 маны).
* Таблица рекордов в `localStorage`, звуковые эффекты и фоновая музыка.

**Стек:** HTML, CSS, Vanilla JS, Canvas 2D, Tiled Maps.

<details>
<summary>Как запустить локально</summary>

Поскольку игра использует ES-модули и загрузку JSON-карт, откройте её через любой локальный HTTP-сервер:

```bash
npx serve "cw(js-game)"
```

</details>

---

## 2. Tetris

>
**[Играть в браузере (Live Demo)](https://space27.github.io/frontend-Node.js-experience/tetris/)** · [Исходный код](<lab1(js-tetris)>)

Классическая игра «Тетрис» на чистом JavaScript.

<img src="screenshots/lab1.png" alt="Tetris" width="720" />

**Возможности:**

* Экран ввода имени игрока и локальная таблица лидеров.
* Постепенное ускорение падения фигур с ростом уровня и предпросмотр следующей фигуры.
* Звуковое сопровождение (очистка линий, окончание игры).

**Стек:** HTML, CSS, Vanilla JS, Canvas 2D, Web Audio.

<details>
<summary>Как запустить локально</summary>

```bash
npx serve "lab1(js-tetris)"
```

Откройте `/login.html` в браузере.

</details>

---

## 3. Stock Exchange Platform

Fullstack-приложение «Биржа акций» с имитацией торгов и обновлением котировок в реальном времени через WebSockets.

```mermaid
flowchart LR
    React["Admin Panel · React + MUI (:3000)"] <-->|REST & Socket . IO| Nest["Backend · NestJS (:3030)"]
    Vue["Broker Client · Vue + Vuetify (:5173)"] <-->|REST & Socket . IO| Nest
```

### Модули

* **Серверная часть ([lab56(nest-js-stocks)](<lab56(nest-js-stocks)>)):** NestJS, TypeScript, Socket.IO - модули
  брокеров, акций и симуляции торгов, хранение состояния в JSON.
* **Администраторский модуль ([lab5(react-stocks)](<lab5(react-stocks)>)):** React, TypeScript, Vite, Material UI,
  Chart.js, Socket.IO - управление списком брокеров, выбор торгуемых акций, табличный и графический просмотр истории
  цен, запуск и остановка торгов.
* **Пользовательский модуль брокера ([lab6(vue-stocks)](<lab6(vue-stocks)>)):** Vue 3, Vuetify, Vite, Chart.js,
  Socket.IO, Selenium - авторизация брокера, портфель с расчётом прибыли в реальном времени, покупка/продажа акций,
  сводная панель по всем брокерам.

<img src="screenshots/lab5.png" alt="Stock Exchange Admin (React)" width="720" />

<img src="screenshots/lab6.png" alt="Stock Exchange Broker (Vue)" width="720" />

<details>
<summary>Как запустить локально</summary>

Запустите сервисы в трёх терминалах (сначала бэкенд):

```bash
# 1. Backend (http://localhost:3030)
cd "lab56(nest-js-stocks)"
npm install
npm run start:dev

# 2. Admin Panel - React (http://localhost:3000)
cd "lab5(react-stocks)"
npm install
npm run dev

# 3. Broker Client - Vue (http://localhost:5173)
cd "lab6(vue-stocks)"
npm install
npm run dev
```

</details>

---

## 4. Social Network

Fullstack-приложение «Социальная сеть» с HTTPS-сервером, администраторской панелью и клиентским SPA на Angular.

```mermaid
flowchart LR
    Angular["User Client · Angular + Material (:4200)"] <-->|HTTPS & Socket . IO| Express["Server & Admin · Express + Pug (:443)"]
```

### Модули

* **Сервер и админ-панель ([lab34(express-bootstrap-social-network)](<lab34(express-bootstrap-social-network)>)):**
  Express, Pug, LESS, Bootstrap, jQuery, Socket.IO, Gulp, Webpack, Jest - HTTPS API для клиентского приложения, список
  пользователей, редактирование профилей, просмотр друзей и новостей.
* **Клиентское приложение ([lab4(angular-social-network)](<lab4(angular-social-network)>)):** Angular, TypeScript,
  Angular Material, Socket.IO - регистрация и вход, лента новостей с обновлением через сокеты, публикация постов,
  загрузка аватара, управление друзьями и переход в админ-панель при наличии прав.

<img src="screenshots/lab3.png" alt="Social Network Admin (Express)" width="720" />

<img src="screenshots/lab4.png" alt="Social Network Client (Angular)" width="720" />

<details>
<summary>Как запустить локально</summary>

```bash
# 1. Server & Admin Panel (https://localhost:443)
cd "lab34(express-bootstrap-social-network)"
npm install
npm run ssl:gen   # генерирует локальный самоподписанный SSL-сертификат в bin/ssl/
npm start

# 2. User Client - Angular (http://localhost:4200)
cd "lab4(angular-social-network)"
npm install
npm start
```

> При первом открытии `https://localhost:443` браузер предупредит о самоподписанном сертификате - подтвердите исключение
> для `localhost`. Если сертификаты не сгенерированы, сервер запустится в HTTP-режиме на порту `3001`.

</details>

---

## 5. Home Library

> [Исходный код](<lab2(express-js-library)>)

Веб-приложение «Домашняя библиотека» с серверным рендерингом и сохранением изменений на сервере.

<img src="screenshots/lab2.png" alt="Home Library" width="720" />

**Возможности:**

* Просмотр, фильтрация, добавление и удаление книг (включая загрузку обложки).
* Карточка книги с выдачей читателю, возвратом и редактированием данных через AJAX.

**Стек:** Express, Pug, Multer, AJAX.

<details>
<summary>Как запустить локально</summary>

```bash
cd "lab2(express-js-library)"
npm install
npm start
```

Приложение откроется на `http://localhost:3000`.

</details>
