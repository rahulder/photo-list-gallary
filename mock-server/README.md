# JSON Server Setup

## Installation

```bash
npm install -g json-server
```

## Create a Database File

Create a `db.json` file in your project:

```json
{
  "posts": [{ "id": 1, "title": "First Post", "author": "John" }],
  "users": [{ "id": 1, "name": "John Doe" }]
}
```

## Run JSON Server

```bash
json-server --watch db.json
```

The server will start at `http://localhost:3000`

## API Endpoints

- `GET /posts` - Get all posts
- `GET /posts/1` - Get post by ID
- `POST /posts` - Create new post
- `PUT /posts/1` - Update post
- `DELETE /posts/1` - Delete post

## Custom Port

```bash
json-server --watch db.json --port 3001
```
