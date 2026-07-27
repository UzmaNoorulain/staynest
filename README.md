# 🏡 StayNest – Airbnb Inspired Vacation Rental Platform

StayNest is a full-stack Airbnb-inspired web application where users can discover, create, review, and manage vacation rental listings. Built using the MERN backend stack (Node.js, Express.js, MongoDB) with EJS templating, the project focuses on authentication, image uploads, interactive maps, and a responsive user experience.

---

## ✨ Features

- 🏠 Browse all property listings
- ➕ Create new listings
- ✏️ Edit existing listings
- 🗑️ Delete listings
- 🔐 User Authentication (Signup/Login/Logout)
- 👤 User Authorization (Only owners can edit/delete their listings)
- ⭐ Add and delete reviews
- 📝 One review per user per listing
- ☁️ Image upload using Cloudinary
- 🗺️ Interactive maps with leaflet
- 📍 Automatic geocoding for listing locations
- 🔍 Search listings by title or location
- ⚡ Flash messages for user actions
- 📱 Fully responsive UI
- ❌ Custom 404 and error handling pages

---

## 🛠️ Tech Stack

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose

### Frontend

- EJS
- HTML5
- CSS3
- Bootstrap 5
- JavaScript

### Authentication & Security

- Passport.js
- Passport Local
- Passport Local Mongoose
- Express Session
- Connect Flash

### File Storage & Maps

- Cloudinary
- Multer
- Multer Storage Cloudinary
- Leaflet GL JS
- OpenStreetMap (Geocoding)

---

## 📂 Project Structure

```text
StayNest/
│
├── controllers/
│   ├── listings.js
│   ├── reviews.js
│   └── users.js
│
├── models/
│   ├── listing.js
│   ├── review.js
│   └── user.js
│
├── routes/
│   ├── listing.js
│   ├── review.js
│   └── user.js
│
├── middleware.js
├── utils/
│   ├── ExpressError.js
│   └── wrapAsync.js
│
├── cloudConfig.js
├── public/
│   ├── css/
│   ├── js/
│   └── images/
│
├── views/
│   ├── layouts/
│   ├── listings/
│   ├── users/
│   ├── includes/
│   └── error.ejs
│
├── init/
│   └── data.js
│
├── app.js
├── schema.js
├── package.json
├── package-lock.json
├── .gitignore
|__ cloudConfig.js
└── README.md
```

---

## 📌 RESTful Routes

### Listings

| Method | Route                | Description              |
| ------ | -------------------- | ------------------------ |
| GET    | `/listings`          | Display all listings     |
| GET    | `/listings/new`      | Show create listing form |
| POST   | `/listings`          | Create new listing       |
| GET    | `/listings/:id`      | Show listing details     |
| GET    | `/listings/:id/edit` | Show edit form           |
| PUT    | `/listings/:id`      | Update listing           |
| DELETE | `/listings/:id`      | Delete listing           |

### Reviews

| Method | Route                             | Description   |
| ------ | --------------------------------- | ------------- |
| POST   | `/listings/:id/reviews`           | Add review    |
| DELETE | `/listings/:id/reviews/:reviewId` | Delete review |

### Authentication

| Method | Route     | Description       |
| ------ | --------- | ----------------- |
| GET    | `/signup` | Signup page       |
| POST   | `/signup` | Register user     |
| GET    | `/login`  | Login page        |
| POST   | `/login`  | Authenticate user |
| GET    | `/logout` | Logout user       |

---

## 📦 Dependencies

- express
- ejs
- mongoose
- ejs-mate
- passport
- passport-local
- passport-local-mongoose
- express-session
- connect-flash
- method-override
- joi
- multer
- cloudinary
- multer-storage-cloudinary
- mapbox-sdk
- dotenv
- connect-mongo

Install all dependencies:

```bash
npm install
```

---

## 🚀 Getting Started

### Clone the repository

```bash
git clone https://github.com/your-username/staynest.git
```

### Navigate to the project folder

```bash
cd staynest
```

### Install dependencies

```bash
npm install
```

### Create a `.env` file

```env
ATLASDB_URL=your_mongodb_connection_string

SECRET=your_session_secret

CLOUD_NAME=your_cloudinary_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret

MAP_TOKEN=your_mapbox_access_token
```

### Start the server

```bash
node app.js
```

or

```bash
nodemon app.js
```

Visit:

```
http://localhost:8080/listings
```

---

## 📖 What I Learned

Through this project, I practiced:

- MVC Architecture
- RESTful Routing
- CRUD Operations
- MongoDB with Mongoose
- User Authentication & Authorization
- Passport.js Authentication
- Session Management
- Flash Messages
- Image Uploads with Cloudinary
- File Upload Handling using Multer
- Data Validation using Joi
- Interactive Maps with Mapbox
- Geocoding Locations
- Responsive UI using Bootstrap
- Error Handling & Custom Middleware
- Deployment using Render
- Environment Variable Management

---

## 🌟 Key Highlights

- Secure authentication system
- Protected routes and authorization
- Cloud image storage
- Interactive property maps
- Responsive Airbnb-inspired design
- Clean MVC project architecture
- Custom error handling
- Production-ready deployment

---

## 🔮 Future Improvements

- ❤️ Wishlist / Favorites
- 💳 Online Payment Integration
- 📅 Property Booking System
- 📧 Email Verification
- 🔔 Notifications
- 💬 Real-time Chat
- 🏷️ Advanced Filters
- 📍 Nearby Places
- 🌙 Dark Mode
- 📱 Progressive Web App (PWA)

---

## 🌐 Live Demo

**Live Website:** *https://staynest-xok8.onrender.com*

---

## 💻 GitHub Repository

**GitHub:** *https://github.com/UzmaNoorulain/staynest*

---

## 👩‍💻 Author

**Uzma Noorulain**

GitHub: https://github.com/UzmaNoorulain?tab=repositories

LinkedIn: https://www.linkedin.com/in/uzma-noorulain-shaikh/


