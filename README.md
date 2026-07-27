Digital Assets Marketplace

A full-stack marketplace for buying and selling digital assets (templates, graphics, UI kits, and other downloadable products), built on the MERN stack with role-based access for Admins, Sellers, and Buyers. Modeled on the approval-and-payout flow used by platforms like Envato and Adobe Stock.

Live Demo: https://digital-assets-marketplace-psi.vercel.app/marketplace Repository: https://github.com/ohadraza7/Digital_Assets_marketplace

Overview

Sellers upload digital assets, which go through an admin approval queue before going live. Buyers can browse, purchase, and download approved assets through a secure Stripe checkout. Access to every route and action is controlled by JWT authentication and role-based permissions (Admin / Seller / Buyer).

Features
Authentication & Authorization — JWT-based auth with role-based access control (RBAC) restricting routes and actions by user type.
Three User Roles
Admin — reviews and approves/rejects submitted assets, manages users and listings.
Seller — uploads assets, tracks listings and sales.
Buyer — browses, purchases, and downloads assets.
Marketplace Browsing — asset listing, search, and category filtering.
Secure Payments — Stripe checkout integration with webhook handling for verified, real-time payment confirmation.
Media Storage — asset previews and files hosted via Cloudinary for fast, scalable delivery.
Admin Approval Workflow — new assets stay in a pending state until reviewed, keeping the marketplace quality-controlled.
REST API — clean, resource-based endpoints for assets, users, cart, orders, and transactions.
Tech Stack
Layer	Technology
Frontend	React.js
Backend	Node.js, Express.js
Database	MongoDB (Mongoose)
Authentication	JWT
Payments	Stripe API
Media Storage	Cloudinary
Deployment	Vercel
Project Structure
digital-assets-marketplace/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   └── services/
│   └── package.json
├── server/                  # Express backend
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/          # auth & RBAC guards
│   ├── config/              # DB, Cloudinary, Stripe config
│   └── package.json
└── README.md

Adjust this tree to match your actual folder layout if it differs.

Getting Started
Prerequisites
Node.js (v18+ recommended)
MongoDB (local instance or Atlas connection string)
A Stripe account (test mode keys)
A Cloudinary account
Installation
Clone the repository
bash
   git clone https://github.com/ohadraza7/Digital_Assets_marketplace.git
   cd Digital_Assets_marketplace
Install server dependencies
bash
   cd server
   npm install
Install client dependencies
bash
   cd ../client
   npm install
Set up environment variables (see below), then run both servers:
bash
   # In /server
   npm run dev

   # In /client
   npm start
Environment Variables

Create a .env file inside /server with the following (replace with your own values):

env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
CLIENT_URL=http://localhost:3000

Update the exact variable names above to match whatever your codebase actually reads via process.env.

API Overview
Method	Endpoint	Description	Access
POST	/api/auth/register	Register a new user	Public
POST	/api/auth/login	Log in and receive a JWT	Public
GET	/api/assets	List all approved assets	Public
POST	/api/assets	Upload a new asset	Seller
PATCH	/api/assets/:id/approve	Approve/reject a pending asset	Admin
POST	/api/orders	Create an order / initiate checkout	Buyer
POST	/api/orders/webhook	Stripe webhook handler	Stripe
GET	/api/users/me	Get current user profile	Authenticated

This is a representative overview — update it to reflect your actual route names and methods.

Roadmap / Future Improvements
Seller payout/withdrawal system
Ratings and reviews on assets
Advanced search with tags and filters
Email notifications for approval status and purchases
Author

Muhammad Ohad Raza Full-Stack Developer (MERN) — Karachi, Pakistan GitHub · LinkedIn · ohadraza007@gmail.com

License

This project is available for portfolio and demonstration purposes. 
