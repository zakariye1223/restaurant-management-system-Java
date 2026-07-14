
# Restaurant Management System — Frontend (React + Vite)

Frontend-kan wuxuu la shaqeeyaa backend-ka Spring Boot ee "restaurant-management".

## 1. U baahanaanta (Prerequisites)
- Node.js 18+ (`node -v` si aad u hubiso)
- Backend-ka Spring Boot oo socda `http://localhost:8080`

## 2. Ku rakib dependencies-ka

```bash
cd restaurant-frontend
npm install
```

## 3. Hubi API URL-ka

Faylka `.env` (wuxuu horey u jiraa, laga soo qaatay `.env.example`) wuxuu ka kooban yahay:

```
VITE_API_BASE_URL=http://localhost:8080/api
```

Haddii backend-kaagu ku socdo port ama URL kale, halkan ku beddel.

## 4. Hubi CORS-ka backend-ka

Backend-ku wuxuu default-ka ugu ogolyahay `http://localhost:5173` (application.properties → `app.cors.allowed-origins`). Vite default-kiisu waa `5173`, marka wax lama beddeli maayo inta aad isticmaasho `npm run dev`.

## 5. Bilow app-ka

```bash
npm run dev
```

Fur browser-ka `http://localhost:5173`.

## Sida app-ku u shaqeeyo

1. **Iska diiwaan geli** (`/register`) — samee user cusub (waiter/staff). Diiwaan gelin kastaa waxay ku dhacaysaa role-ka `ROLE_USER`.
2. **Gal** (`/login`) — JWT token-ka wuxuu ku kaydsanayaa browser-ka (localStorage), oo si otomaatig ah loogu daraa header-ka `Authorization` codsi kasta.
3. **Guud** (`/`) — guudmar degdeg ah oo ku saabsan dalabyada furan, miisaska, ballan-qaadyada, iyo menu-ga.
4. **Qaybaha** (`/categories`) — abuur/wax-ka-beddel/tirtir qaybaha cuntada (Appetizers, Drinks, iwm).
5. **Menu-ga** (`/menu`) — maamul alaabta cuntada: magaca, qiimaha, sawirka, iyo in la heli karo iyo in kale.
6. **Miisaska** (`/tables`) — daawo dhulka shaqada, beddel xaaladda miis kasta (Banaan / La haystaa / La ballan-qaaday).
7. **Ballan-qaadyada** (`/reservations`) — diiwaan geli macaamiisha ballan-qaaday miis, kadibna cusboonaysii xaaladda (Sugaya / La xaqiijiyay / La joojiyay).
8. **Dalabyada** (`/orders`) — daawo tickets-ka dalabyada oo dhan, kor u qaad xaaladda (Sugaya → Socda → Dhammaaday) ama jooji.
9. **Dalab cusub** (`/orders/new`) — dooro miis + alaab menu-ga ah, kadibna gudbi ticket-ka. Marka dalab la sameeyo, backend-ku si otomaatig ah ayuu miiska uga dhigaa "La haystaa".

## Qaab-dhismeedka (Project structure)

```
src/
  api/          → axios calls (auth, categories, menuItems, tables, reservations, orders)
  context/      → AuthContext (login/logout/register, JWT storage)
  components/   → Navbar, ProtectedRoute, StatusBadge, BrandMark
  pages/        → Login, Register, Dashboard, Categories, MenuItems, Tables, Reservations, Orders, NewOrder
  styles/       → design tokens + component styles (ticket/kitchen-line aesthetic)
```

## Fiiro gaar ah
- Sida backend-ka lagu qeexay, dhamaan endpoints-ka `POST/PUT/PATCH/DELETE` (marka laga reebo `/api/auth/**`) waxay u baahan yihiin token JWT sax ah — user kasta oo diiwaan gashan ayaa awoodda inuu maamulo dalabyada, miisaska, iyo ballan-qaadyada.
- Haddii token-ku dhaco ama uu khalad noqdo (401), app-ku si otomaatig ah ayuu user-ka ugu celin doonaa bogga login-ka.
