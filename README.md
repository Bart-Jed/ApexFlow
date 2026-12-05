# ApexFlow

A web application for browsing upcoming motorsport trackdays in Ireland.

> Live site: https://apexflow-bmfd.onrender.com/

## About

ApexFlow is a full-stack MEAN application built for the Web Frameworks module at
Munster Technological University. Users can register, log in, and browse upcoming
trackdays with their circuit, date, organiser, price and available spaces. Data is
stored in MongoDB Atlas and served through a REST API.

## Features

- User registration, login and logout (Passport.js with hashed and salted passwords)
- Persistent sessions stored in MongoDB (express-session + connect-mongo)
- Trackday list rendered by an **Angular component** that calls the REST API
- Trackday details page (Express controller consuming the API)
- REST API with full CRUD, validation and JSON error responses
- Responsive layout with Bootstrap 5 (phone, tablet, desktop)
- HTTPS in local development (self-signed certificate) and in production (Render)

## Technologies

MongoDB Atlas · Express 5 · Angular · Node.js · Mongoose · Pug · Bootstrap 5 ·
Passport.js · Postman · Git/GitHub · Render

## Project structure

```
ApexFlow/
├── app.js                 Express app, sessions, Passport, HTTP/HTTPS servers
├── app_api/               REST API
│   ├── controllers/       trackday CRUD logic
│   ├── models/            db.js (Atlas connection), trackdays.js, users.js
│   └── routes/            /api/trackdays routes
├── app_server/            Server-rendered site (MVC)
│   ├── controllers/       home, trackday details, auth (register/login/logout)
│   ├── routes/
│   └── views/             Pug templates
├── app_public/            Angular app (TrackdayList component + TrackdayData service)
├── images/                trackday images
├── stylesheets/           site CSS
└── docs/                  Postman collection for the API tests
```

## API

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/trackdays` | List all trackdays |
| POST | `/api/trackdays` | Create a trackday |
| GET | `/api/trackdays/:trackdayid` | Get one trackday |
| PUT | `/api/trackdays/:trackdayid` | Update a trackday |
| DELETE | `/api/trackdays/:trackdayid` | Delete a trackday |

All responses use the format `{ status, message, data }`. The API tests can be
imported into Postman from `docs/ApexFlow.postman_collection.json`.

## Running locally

1. Install dependencies:
   ```
   npm install
   cd app_public && npm install
   ```
2. Build the Angular component (from `app_public`):
   ```
   npx ng build --output-hashing=none
   ```
3. Create a `.env` file in the project root (see `.env.example`):
   ```
   MONGODB_URI=<MongoDB Atlas connection string including /ApexFlow>
   SESSION_SECRET=<long random string>
   ```
4. Start the server from the project root:
   ```
   npm start
   ```
   Open http://localhost:3000

### Optional: HTTPS

Create a self-signed certificate in a `sslcert/` folder in the project root:

```
openssl req -x509 -newkey rsa:2048 -nodes -keyout key.pem -out cert.pem -days 365 -subj "/CN=localhost" -addext "subjectAltName=DNS:localhost,IP:127.0.0.1"
```

Restart the server and open https://localhost:8443. The certificate is for local
development only and is not committed to the repository. In production, HTTPS is
provided by Render.

## Future work

- Saving trackdays to a user's account
- Weather forecasts for each trackday