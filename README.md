# 🩸 LifeGuard

A full-stack blood donation and emergency management platform designed to connect blood donors and recipients, manage blood donation information, and simplify access to blood-related services.

## 🚀 Live Demo

**Live Application:** https://blood-donation-life-guard.vercel.app

## ✨ Features

* 🩸 **Blood Donation Management** — Manage blood donation and donor-related information.
* 👤 **Donor Management** — Store and manage donor information.
* 🔎 **Blood Search** — Find available blood based on required blood group and information.
* 🚨 **Emergency Blood Support** — Help users find blood donors during emergency situations.
* 🔐 **Authentication** — Secure user authentication and protected application access.
* 🗄️ **Database Integration** — Store application and donor information in a database.
* 📡 **REST API** — Backend APIs for communication between the frontend and server.
* 📱 **Responsive UI** — Designed for desktop, tablet, and mobile devices.
* ⚡ **Modern React Interface** — Interactive frontend built using React and Vite.
* 🧩 **Client-Server Architecture** — Separate frontend and backend applications for better maintainability.

## 🛠️ Tech Stack

### Frontend

* React
* JavaScript
* Vite
* CSS
* HTML5

### Backend

* Node.js
* Express.js
* JavaScript
* MongoDB
* Mongoose
* REST API

## 📁 Project Structure

```text
LifeGuard/
│
├── Client/
│   ├── public/
│   ├── src/
│   ├── package.json
│   ├── package-lock.json
│   ├── vite.config.js
│   └── index.html
│
├── Server/
│   ├── config/
│   ├── controler/
│   ├── model/
│   ├── routes/
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
│
└── README.md
```

## ⚙️ Getting Started

### Prerequisites

Make sure you have the following installed:

* Node.js
* npm
* MongoDB
* Git

### 1. Clone the Repository

```bash
git clone https://github.com/jagathdev/LifeGuard.git

cd LifeGuard
```

### 2. Setup the Client

```bash
cd Client
npm install
npm run dev
```

The frontend will run using Vite.

### 3. Setup the Server

Open another terminal:

```bash
cd Server
npm install
node server.js
```

The backend provides the APIs required by the frontend.

## 🔐 Environment Variables

Create the required environment variables inside the `Server` directory.

Example:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

> Never commit your `.env` file or database credentials to GitHub.

## 🔄 Application Flow

```text
User
  │
  ▼
Open LifeGuard
  │
  ▼
Register / Login
  │
  ▼
Blood Requirement
  │
  ├──► Select Blood Group
  ├──► Provide Required Information
  └──► Search Donors
  │
  ▼
Find Matching Donor
  │
  ▼
Connect With Donor
  │
  ▼
Blood Donation / Emergency Support
```

## 🩸 Blood Donation Flow

```text
Donor
  │
  ▼
Register
  │
  ▼
Provide Blood Group
  │
  ▼
Store Donor Information
  │
  ▼
Become Available
  │
  ▼
Recipient Searches
  │
  ▼
Matching Blood Group
  │
  ▼
Donor Contact
```

## 🗄️ Database Integration

The backend uses MongoDB for storing application data.

Mongoose is used to manage database models and communication between the Node.js backend and MongoDB.

The server separates database-related configuration and models into dedicated folders:

```text
Server/
├── config/
└── model/
```

## 📡 API Architecture

The frontend communicates with the backend through REST APIs.

```text
React Frontend
      │
      ▼
API Request
      │
      ▼
Express Server
      │
      ▼
Routes
      │
      ▼
Controllers
      │
      ▼
Models
      │
      ▼
MongoDB
```

## 🚨 Emergency Blood Support

LifeGuard is designed to help users locate suitable blood donors when blood is required urgently.

The platform can be used to:

* Search for required blood groups
* Find potential donors
* Manage donor information
* Support emergency blood requirements
* Connect blood donors with people who need blood

## 📱 Responsive Design

The application is designed to provide a usable experience across:

* Desktop
* Laptop
* Tablet
* Mobile devices

## 🎯 Project Purpose

This project was built as a practical full-stack application to explore the development of a **blood donation management platform using React, Vite, Node.js, Express.js, MongoDB, Mongoose, REST APIs, and responsive web design**.

The main goal is to make it easier to manage donor information and help people find suitable blood donors during regular or emergency situations.

## 🔮 Future Improvements

* Real-time donor availability
* Location-based donor search
* Emergency notifications
* SMS notifications
* Email notifications
* Blood bank integration
* Donor verification
* Donor availability status
* Blood donation history
* Donation reminders
* Admin dashboard
* Advanced search and filtering
* Maps and location integration
* Mobile application
* Push notifications

## 👨‍💻 Author

**Jagathratchagan V**

GitHub: https://github.com/jagathdev

## 📄 License

This project is for learning and development purposes.
