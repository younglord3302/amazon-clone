# Amazon Clone

A full-stack e-commerce application inspired by Amazon, built with React, Vite, Node.js, Express, and MongoDB.

## Features

### Phase 1 (MVP)
- User authentication (register, login, login page, protected routes)
- Product catalog (list, search, product details)
- Shopping cart (add, update, remove items)
- Checkout and order placement
- Order history

### Phase 2
- Admin panel (manage products, orders, users)
- Inventory management

## Tech Stack

- **Frontend:** React + Vite, React Router, Tailwind CSS, Axios
- **Backend:** Node.js + Express, MongoDB + Mongoose
- **Authentication:** JWT
- **State Management:** React Context API

## Installation

1. Clone the repository:
   ```bash
   git clone <repo-url>
   cd amazon-clone
   ```

2. Install dependencies:
   ```bash
   cd client
   npm install

   cd ../server
   npm install
   ```

3. Set up MongoDB and update `.env` as needed.

4. Start the development servers:
   ```bash
   # Terminal 1: Backend
   cd server
   npm run dev

   # Terminal 2: Frontend
   cd client
   npm run dev
   ```

5. Open `http://localhost:5173` in your browser.

## Project Structure

```
amazon-clone/
├── client/          # React frontend
├── server/          # Node.js backend
│   ├── src/
│   │   ├── config/
│   │   ├── models/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── controllers/
│   │   └── utils/
│   └── package.json
├── .env
└── README.md
```

## Scripts

### Client
- `npm run dev` - Start Vite development server

### Server
- `npm run dev` - Start nodemon development server

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

ISC
