# From The Other Side

A web application for sharing and viewing supernatural sightings and experiences.

## Features

- View supernatural sightings and experiences
- Expandable card interface for better readability
- RESTful API endpoints for data management
- Static file serving
- Error handling and 404 pages

## Tech Stack

- Frontend: Vanilla JavaScript, HTML, CSS
- Backend: Node.js
- Server: Native HTTP module
- No external dependencies

## Installation

1. Clone the repository:

```bash
git clone https://github.com/Mahmoudshar0/from-the-other-side.git
```

2. Navigate to project directory:

```bash
cd from-the-other-side
```

3. Start the server:

```bash
node server.js
```

4. Open your browser and visit:

```
http://localhost:3000
```

## Project Structure

```
from-the-other-side/
├── public/
│   ├── index.html
│   ├── index.js
│   ├── styles.css
│   └── 404.html
├── utils/
│   ├── serveStatic.js
│   ├── getData.js
│   ├── getContentType.js
│   └── sendResponse.js
├── handlers/
│   └── routeHandlers.js
├── server.js
└── README.md
```

## API Endpoints

- `GET /api` - Retrieve all sightings
- `POST /api` - Add a new sighting

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.
