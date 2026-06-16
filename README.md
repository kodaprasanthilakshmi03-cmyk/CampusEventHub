# 🎓 CampusEventHub

## 📌 Project Overview

CampusEventHub is a Full-Stack College Event Management and Ticket Booking Platform developed using React.js, PHP, and MySQL. The application provides a centralized system for colleges, departments, student clubs, technical societies, and event committees to organize, manage, and monitor events efficiently.

The platform enables administrators to create and manage events while allowing students to explore, register, book seats, and receive booking confirmations through email notifications. The system supports both online and offline events, team and individual participation, and college-specific administration.

---

# 🚀 Key Features

## 👤 User Features

### User Registration & Login

* Secure Signup and Login
* Role-Based Authentication
* College Selection During Registration
* Password Encryption

### Event Discovery

* Browse Upcoming Events
* Search Events
* Filter Events by Category
* Filter Events by College
* View Event Details

### Event Registration

* Book Event Tickets
* Interactive Seat Selection
* Multiple Ticket Booking
* Registration Deadline Validation
* Real-Time Seat Availability

### Booking Management

* View Booking History
* View Upcoming Events
* View Event Details
* Booking Confirmation Status

### Email Notifications

* Booking Confirmation Email
* Event Information Email
* Online Meeting Link Delivery
* Event Details and Seat Information

### Announcements

* View Latest Announcements
* Receive Event Updates

### Profile Management

* User Profile Information
* Registered College Information
* Booking Statistics

---

# 🛠️ Admin Features

## College-Specific Dashboard

Each admin can only manage data belonging to their registered college.

Example:

ANITS Admin:

* Views ANITS Events
* Views ANITS Bookings
* Views ANITS Statistics

GVPCE Admin:

* Views GVPCE Events
* Views GVPCE Bookings
* Views GVPCE Statistics

---

## Event Management

### Create Events

* Event Title
* Event Category
* Event Date & Time
* Venue
* Event Mode
* Event Description
* Seat Capacity
* Registration Deadline
* Prize Pool
* Certificate Availability
* Participation Type
* Team Size Limits
* Event Image Upload

### Manage Events

* Edit Existing Events
* Deactivate Events
* Update Event Information
* Modify Event Settings

---

## Booking Management

* View All Bookings
* View Event-Wise Bookings
* View Participant Information
* View Seat Numbers
* View Payment Details
* Track Booking Status

---

## Dashboard Analytics

### Platform Statistics

* Total Events
* Total Users
* Total Bookings

### Seat Occupancy Analytics

* Event-Wise Occupancy Percentage
* Available Seats
* Filled Seats

### Recent Activities

* Recent Events
* Recent Bookings

---

## Announcement Management

* Publish Announcements
* Manage Campus Updates
* Display Announcements on User Dashboard

---

# 🌐 Event Types Supported

## Event Mode

* Offline
* Online
* Hybrid

## Registration Type

* Free
* Paid

## Participation Type

* Individual
* Team
* Both

## Access Type

* Public
* College Only

---

# 🔒 Security Features

* Password Hashing
* Prepared Statements
* Input Validation
* Role-Based Access Control
* Registration Deadline Enforcement
* Seat Conflict Prevention

---

# 📧 Email Features

The system automatically sends professional booking confirmation emails containing:

* Event Name
* Event Date & Time
* Venue
* Seat Numbers
* Registration Details
* Event Description
* Prize Pool
* Certificate Availability
* Online Meeting Link (for online events)

---

# 💻 Technology Stack

## Frontend

* React.js
* React Router DOM
* React Bootstrap
* Axios
* CSS3

## Backend

* PHP

## Database

* MySQL

## Additional Tools

* PHPMailer
* XAMPP
* Git & GitHub

---

# 🏗️ System Architecture

React Frontend

⬇

Axios API Calls

⬇

PHP Backend APIs

⬇

MySQL Database

⬇

Response Processing

⬇

Dynamic UI Updates

---

# 📂 Database Tables

### users

Stores:

* User Accounts
* Roles
* College Information

### events

Stores:

* Event Information
* Registration Settings
* Event Configuration

### bookings

Stores:

* Booking Records

### booked_seats

Stores:

* Seat Allocation Information

### announcements

Stores:

* Campus Announcements

---

# ⚙️ Installation Guide

## Step 1: Clone Repository

```bash
git clone https://github.com/yourusername/CampusEventHub.git
```

---

## Step 2: Install Frontend Dependencies

Navigate to frontend folder:

```bash
npm install
```

---

## Step 3: Configure Database

Open phpMyAdmin

Create Database:

```sql
CREATE DATABASE ticketshow;
```

Import:

```text
database/ticketshow.sql
```

---

## Step 4: Configure Backend

Copy backend files to:

```text
C:\xampp\htdocs\ticketshow
```

Update database credentials in PHP files:

```php
$conn = new mysqli(
    "localhost",
    "root",
    "YOUR_PASSWORD",
    "ticketshow"
);
```

---

## Step 5: Configure Email Service

Update PHPMailer credentials:

```php
$mail->Username = "YOUR_EMAIL";
$mail->Password = "YOUR_APP_PASSWORD";
```

---

## Step 6: Start Services

Start:

* Apache
* MySQL

using XAMPP Control Panel.

---

## Step 7: Run Frontend

```bash
npm run dev
```

---

## Step 8: Open Application

Frontend:

```text
http://localhost:5173
```

Backend:

```text
http://localhost/ticketshow
```

---
## Required Packages

### React Dependencies

Install the following packages:

```bash
npm install react-router-dom
npm install axios
npm install react-bootstrap bootstrap
npm install react-icons
```

### Import Bootstrap

Add the following line in `main.jsx` or `index.js`:

```javascript
import 'bootstrap/dist/css/bootstrap.min.css';
```

### Backend Requirements

* PHP 8+
* MySQL
* XAMPP Server
* PHPMailer

### PHPMailer Installation

Download PHPMailer and place it inside:

```text
backend/PHPMailer/
```

or install using Composer:

```bash
composer require phpmailer/phpmailer
```

### Database

Create database:

```sql
CREATE DATABASE ticketshow;
```

Import:

```text
database/ticketshow.sql
```

### Run Frontend

```bash
npm install
npm run dev
```

### Run Backend

1. Start Apache and MySQL from XAMPP.
2. Copy backend files to:

```text
C:\xampp\htdocs\ticketshow
```

3. Open:

```text
http://localhost:5173
```

### Main Libraries Used

* React.js
* React Router DOM
* Axios
* React Bootstrap
* Bootstrap 5
* React Icons
* PHP
* MySQL
* PHPMailer
* XAMPP

# 🔮 Future Enhancements

* QR Code Event Entry
* Online Payment Gateway Integration
* Digital Certificate Generation
* AI-Based Event Recommendations
* Mobile Application Support
* Event Feedback & Ratings
* Attendance Tracking

---

# 👩‍💻 Developed By

Prashanthi Lakshmi

Full Stack Web Application Project

Built using React.js, PHP, MySQL, Bootstrap, Axios, PHPMailer and XAMPP.

