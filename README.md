# Nike Shoes Store

An Express.js-based online store for Nike shoes with a clean, responsive frontend and RESTful API.

## Features

- **Browse Products**: View all Nike shoes in the catalog
- **Filter by Category**: Filter shoes by category/type
- **Search**: Search for shoes by title, brand, or category
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **SQLite Database**: Persistent data storage with SQLite3

## Tech Stack

- **Backend**: Express.js (Node.js)
- **Database**: SQLite3
- **Frontend**: HTML5, CSS3, JavaScript (ES6 Modules)
- **Runtime**: Node.js with ES Modules support

## Project Structure

```
├── server.js                      # Main server entry point
├── package.json                   # Project dependencies and metadata
├── public/                        # Static frontend files
│   ├── index.html                # Main HTML page
│   ├── index.css                 # Styling
│   ├── index.js                  # Frontend JavaScript
│   └── images/                   # Image assets
├── routes/
│   └── products.js               # Product API routes
├── controllers/
│   └── productsControllers.js     # Route handlers and business logic
├── db/
│   └── db.js                      # Database connection utility
├── data.js                        # Sample data
├── createTable.js                # Database table schema creation
├── seedTable.js                  # Populate database with initial data
└── test.js                       # Test file
```

## Installation

### Prerequisites

- Node.js (v14 or higher)
- npm (comes with Node.js)

### Steps

1. **Clone or download the project**

   ```bash
   cd nike-express-app
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up the database** (if needed)

   ```bash
   node createTable.js
   node seedTable.js
   ```

4. **Start the server**

   ```bash
   npm start
   ```

   The server will start at `http://localhost:8000`

## Usage

### Access the Application

Open your browser and navigate to:

```
http://localhost:8000
```

### API Endpoints

#### Get All Genres

```
GET /api/products/shoes-types
```

Returns a JSON array of all available music genres.

**Response Example:**

```json
["basketball", "football", "lifestyle", "jordan"]
```

#### Get All Products

```
GET /api/products
```

Returns a JSON array of all Nike shoes.

**Response Example:**

```json
[
  {
    "id": 1,
    "title": "Air Max 90",
    "brand": "Nike",
    "category": "Running",
    "price": 129.99,
    "size": "10",
    "image": "air-max-90.jpg"
  }
]
```

#### Filter by Category

```
GET /api/products?genre=Running
```

Returns products filtered by the specified category.

#### Search Products

```
GET /api/products?search=Air Max
```

Searches for shoes by title, brand, or category. Partial matches are supported.

## Modifying the Application

### Adding New Shoes

1. **Edit the data source** in `data.js` or directly modify the database
2. **Re-seed the database**:
   ```bash
   node seedTable.js
   ```

### Adding New API Endpoints

1. **Create a new route handler** in `controllers/productsControllers.js`
2. **Add the route** in `routes/products.js`:
   ```javascript
   productsRouter.get("/new-endpoint", newController);
   ```
3. **Restart the server** for changes to take effect

### Modifying the Frontend

- Edit `public/index.html` for structure
- Modify `public/index.css` for styling
- Update `public/index.js` for functionality

### Database Schema

The `products` table has the following columns:

- `id` - Unique identifier (INTEGER PRIMARY KEY)
- `title` - Shoe name/model (TEXT)
- `brand` - Brand name (TEXT)
- `genre` - Shoe category (TEXT)
- `price` - Shoe price (REAL)
- `size` - Shoe size (TEXT)
- `image` - Image filename (TEXT)

To modify the schema, edit `createTable.js` and recreate the database:

```bash
node createTable.js
node seedTable.js
```

## Development Tips

### Testing the API

Use the included test file:

```bash
node test.js
```

Or use a tool like [Postman](https://www.postman.com/) or [curl](https://curl.se/) to test endpoints:

```bash
curl http://localhost:8000/api/products/shoes-types
curl "http://localhost:8000/api/products?genre=Running"
curl "http://localhost:8000/api/products?search=Air Max"
```

### Viewing Table Data

View all records in the database:

```bash
node logTable.js
```

## Error Handling

The application includes error handling for:

- Database connection failures
- Invalid queries
- Missing data

All errors return a 500 status code with error details in JSON format:

```json
{
  "error": "Failed to fetch genres",
  "details": "Error message details"
}
```

## Troubleshooting

### Server won't start

- Check if port 8000 is already in use
- Verify Node.js and dependencies are installed correctly

### Database errors

- Ensure the database file exists or run `createTable.js` and `seedTable.js`
- Check database file permissions

### Missing shoes

- Run `seedTable.js` to populate the database with sample shoe data

## License

ISC

## Author

Masaid Fairus T.

---

For questions or issues, refer to the inline code comments or review the individual source files.
