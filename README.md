# Restaurant Management System - Backend (Spring Boot)

## Sida loo shaqeeyo (Setup Instructions)

### 1. U baahanaanta (Prerequisites)
- Java 17+
- Maven (wuxuu la yimaadaa IntelliJ, ama isticmaal `mvn -v` si aad u hubiso)
- PostgreSQL (database-ka `restaurant_db` oo horey loo abuuray)

### 2. Fur Project-ka IntelliJ
1. Fur IntelliJ IDEA
2. **File → Open** → dooro folder-ka `restaurant-management`
3. Sug inta Maven uu soo dejinayo dependencies-ka (dhinaca hoose ee IntelliJ)

### 3. Beddel Database Password
Fur `src/main/resources/application.properties` oo beddel:
```
spring.datasource.password=YOUR_POSTGRES_PASSWORD_HERE
```
ku beddel password-kaaga dhabta ah ee PostgreSQL.

### 4. Run garee Application-ka
- Fur `RestaurantManagementApplication.java`
- Guji (▶) badhanka run-ka ee kor ku yaal, ama midig-guji → **Run**
- Haddii ay si guul leh u shaqeyso, waxaad arki doontaa:
```
Tomcat started on port(s): 8080
```

### 5. Tijaabi API-ga (Postman ama browser)

**Register user cusub:**
```
POST http://localhost:8080/api/auth/register
Body (JSON):
{
  "username": "waiter1",
  "email": "waiter1@restaurant.com",
  "password": "password123",
  "fullName": "Waiter One",
  "phoneNumber": "0611111111"
}
```

**Login:**
```
POST http://localhost:8080/api/auth/login
Body (JSON):
{
  "username": "waiter1",
  "password": "password123"
}
```
Response-ka wuxuu ku soo celin doonaa `token` (JWT) — kaas oo aad ugu isticmaali doonto header-ka:
```
Authorization: Bearer <token>
```

**Arag Menu Items (public, uma baahna login):**
```
GET http://localhost:8080/api/menu-items
```

**Samee Order (u baahan token):**
```
POST http://localhost:8080/api/orders
Header: Authorization: Bearer <token>
Body:
{
  "tableId": 1,
  "items": [
    { "menuItemId": 1, "quantity": 2 },
    { "menuItemId": 3, "quantity": 1 }
  ]
}
```

## API Endpoints oo dhamaystiran

| Method | Endpoint | Sharaxaad | Loo baahan yahay Login |
|---|---|---|---|
| POST | /api/auth/register | Diiwaan gelin user cusub | Maya |
| POST | /api/auth/login | Login + soo celi JWT token | Maya |
| GET | /api/categories | Liiska categories | Maya |
| POST | /api/categories | Samee category cusub | Haa |
| GET | /api/menu-items | Liiska menu items | Maya |
| GET | /api/menu-items/available | Menu items kaliya kuwa available | Maya |
| POST | /api/menu-items?categoryId=1 | Samee menu item cusub | Haa |
| GET | /api/tables | Liiska miisaska | Haa |
| PATCH | /api/tables/{id}/status | Update table status | Haa |
| GET | /api/reservations | Liiska ballan-qaadyada | Haa |
| POST | /api/reservations?tableId=1 | Samee reservation cusub | Haa |
| GET | /api/orders | Liiska dalabyada | Haa |
| POST | /api/orders | Samee order cusub | Haa |
| PATCH | /api/orders/{id}/status | Update order status | Haa |

## Xilliga xigga (Next Step)
Marka backend-kani uu si sax ah u shaqeeyo, waxaan ku samayn doonaa **Tallaabo 3: React Frontend** oo isticmaala API-yadan.
