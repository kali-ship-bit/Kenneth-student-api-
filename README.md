# Kenneth Student API

A simple REST API for managing students, built with Node.js and Express. It covers the full CRUD cycle: list students, get one student, add a student, update a student, and delete a student.

## Installation

Clone the project:

```sh
git clone https://github.com/kali-ship-bit/Kenneth-student-api-.git
cd Kenneth-student-api-
```

Install dependencies:

```sh
npm install
```

## Run the API

```sh
node index.js
```

The server runs on:

http://localhost:3000

## API Endpoints

| Method | Endpoint | What it does |
| --- | --- | --- |
| GET | /students | Get all students |
| GET | /students/:id | Get one student |
| POST | /students | Add a student |
| PUT | /students/:id | Update a student |
| DELETE | /students/:id | Delete a student |

## Technologies

- Node.js
- Express.js
- JavaScript
