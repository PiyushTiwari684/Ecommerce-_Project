# 🛍️ MERN E-Commerce Platform

A full-featured e-commerce platform built with the MERN stack (MongoDB, Express.js, React.js, Node.js).

## ✨ Features

- 🔐 User authentication & authorization
- 🛒 Shopping cart management
- 💳 PayPal payment integration
- 📦 Product catalog with search & filters
- 👤 User profile management
- 📝 Order tracking
- 🎯 Admin dashboard
- ☁️ Cloud image storage with Cloudinary

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/yourusername/mern-ecommerce.git

# Install dependencies for server
cd server
npm install

# Install dependencies for client
cd ../client
npm install

# Create .env file in server directory
cp .env.example .env

# Run both server and client
npm run dev
```

## 🔧 Environment Variables

Create a `.env` file in the server directory:

```plaintext
PORT=9000
MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret
CORS_ORIGIN=http://localhost:3000
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
PAYPAL_MODE=sandbox
PAYPAL_CLIENT_ID=your_client_id
PAYPAL_SECRET_KEY=your_secret_key
```

## 📦 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB
- PayPal Developer Account
- Cloudinary Account

### Local Development

1. **Clone Repository**
```bash
git clone https://github.com/yourusername/mern-ecommerce.git
cd mern-ecommerce
```

2. **Setup Backend**
```bash
cd server
npm install
cp .env.example .env
# Configure your .env file
npm run dev
```

3. **Setup Frontend**
```bash
cd client
npm install
npm start
```

## 🛠️ Tech Stack

### Frontend
- React.js
- Redux Toolkit
- Tailwind CSS
- React Router DOM
- Axios

### Backend
- Node.js
- Express.js
- MongoDB
- JWT Authentication
- PayPal SDK
- Cloudinary

## 📞 Contact & Support

- Created by Piyush Tiwari
- Email: tiwaripiyush89555@gmail.com
- Linkedin - https://www.linkedin.com/in/piyush-tiwari-45b555218/

## 📄 License

This project is licensed under the MIT