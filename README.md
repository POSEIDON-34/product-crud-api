# Product CRUD API

This is a simple Product CRUD API built with Express.js.

The application uses in-memory storage to manage product information.

## Features

- Create a new product
- Get all products
- Get a product by ID
- Update an existing product
- Delete a product

## Technologies Used

- Node.js
- Express.js
- JavaScript

## Installation

First, clone the repository:

git clone YOUR_REPOSITORY_URL

Move into the project folder:

cd product-crud-api

Install the required dependencies:

npm install

## Running the Application

Start the server using:

npm start

The server runs on:

http://localhost:3000

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/products | Create a product |
| GET | /api/products | Get all products |
| GET | /api/products/:id | Get product by ID |
| PATCH | /api/products/:id | Update a product |
| DELETE | /api/products/:id | Delete a product |

## Storage

The application uses a JavaScript array for in-memory storage.

Product information is temporary and will be lost when the server restarts.

## Author

OLugbuyi Samuel Oladipupo