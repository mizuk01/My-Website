# Kristhian’s Portfolio

A responsive portfolio website built with React and a small Express server. The site includes an overview, selected projects, an about page, and a contact form.

## Run locally

Requires Node.js 20 or newer.

```sh
npm install
npm start
```

Then open `http://localhost:3000`.

The contact form sends messages to `kristhianmoreira@gmail.com` through [Resend](https://resend.com), then saves successfully delivered messages to the SQLite database in `data/portfolio.sqlite`. Keep `.env` and local database files out of version control.