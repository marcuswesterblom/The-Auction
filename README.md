# The Auction App

A real-time auction platform built with **Node.js, Express, Socket.IO and MongoDB**, where users can create auctions, place live bids, and manage listings in real time.

---

## Features

- User authentication with JWT (cookie-based)
- Create, view and delete auctions
- Real-time bidding with Socket.IO
- Live updates without page refresh
- Countdown timer for auction expiration
- Backend validation for bids and permissions
- Sellers can delete their own ended auctions

---

## Tech Stack

### Backend
- Node.js
- Express
- MongoDB + Mongoose
- Socket.IO
- JWT authentication
- TypeScript

### Frontend
- TypeScript
- Socket.IO client
- HTML/CSS

---

## Real-time Flow

- Users join an auction room via Socket.IO
- Server sends initial auction data
- When a bid is placed:
  - Backend validates the bid
  - Database is updated
  - New bid is broadcast to all users in the room instantly

---

## Main Features Explained

### Live Bidding
Socket.IO handles real-time communication so all connected users see bids instantly.

### Authentication
JWT stored in cookies protects routes and ensures only logged-in users can bid or create auctions.

### Auction Logic
- Only non-sellers can bid on auctions
- Bids must be higher than current price
- Auctions cannot be modified after expiration

---

## What I Learned

- Real-time architecture with Socket.IO
- Structuring a fullstack TypeScript project
- Handling authentication securely with JWT cookies
- Synchronizing database state with live events

---

## Author

Made by 
Marcus Westerblom
Ingrid Stanic
Amanda Walles
