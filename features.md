# Implemented Server Features

This project implements four of the six assignment categories:

## Serve files

Express serves the app files: `public/index.html`, `public/app.js`, and `public/style.css`.

## Persistent data store

The server uses embedded SQLite to store projects, contact messages, and upload metadata. It seeds initial projects at startup, and the React app fetches projects from the API.

## Save and load files

Multer saves uploaded files in `uploads/`, while SQLite stores their records. `GET /api/files` lists uploaded files, and `GET /api/files/:id` downloads one.


## Other features

The server provides a GitHub repository API proxy at `GET /api/github/:username/repos` and a health endpoint at `GET /api/health`.

It is also supported: creating, reading, updating, and deleting projects through a REST API, and it saves contact messages. Input validation, size limits, generated disk filenames, parameterized SQL queries, and basic HTTP security headers are included.

**Security limitation:** Project modification and file routes are public. No endpoint for viewing stored contact messages.
