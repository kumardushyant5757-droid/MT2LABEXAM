# MT2 Lab Examination - Set G

College Event Registration application built with Node.js, Express.js, and MongoDB.

## Requirements

- Node.js and npm
- MongoDB and `mongosh` (only for Part B)

## Part A: Express API

From this directory, install dependencies and start the server:

```sh
npm install
npm start
```

The server listens at <http://localhost:3000>. The home page displays searchable,
filterable events; select **Save your seat** to open the student registration
form. A confirmation appears after successful registration.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/` | Event discovery page |
| GET | `/register?eventId=:id` | Student registration page |
| GET | `/rules` | Event guide |
| GET | `/events` | List all events (JSON) |
| GET | `/events/:id` | Get one event |
| POST | `/events` | Add an event |
| PUT | `/events/:id` | Update event details; the ID is unchanged |
| DELETE | `/events/:id` | Delete an event |
| POST | `/events/:id/register` | Register one student and use one seat (optional JSON `name` and `email`) |

The registration form sends `name` and `email` as JSON to the registration
endpoint. Registrations and seat counts are held in memory and reset when the
server restarts; Part A does not use a database.

Example request body for `POST /events`:

```json
{
  "id": 4,
  "name": "Poster Making",
  "club": "Art Club",
  "category": "Cultural",
  "fee": 80,
  "seatsLeft": 25
}
```

## Part B: MongoDB

Start MongoDB, open `mongosh`, and run the contents of `events.mongodb.js` in
order. The setup `insertMany()` is intended to be run once against a fresh
`eventsDB`; rerunning it will produce duplicate-key-independent duplicate
documents because the sample records use ordinary MongoDB-generated `_id`
values.

## Screenshots

Save submission screenshots in `screenshots/`, including the running server,
the `/` and `/rules` pages, the requested Postman requests and an error
response, and the output for MongoDB Q5-Q9.
