
# API Documentation

## Kraken API Integration

### Authentication
All Kraken API requests require authentication using API key and secret.

### Endpoints

#### Get Ticker
```typescript
GET /api/kraken/ticker/:symbol
```

#### Get OHLCV Data
```typescript
GET /api/kraken/ohlcv/:symbol
```

## Internal API Routes

### Signals
```typescript
GET /api/signals - Get all signals
POST /api/signals - Create new signal
PUT /api/signals/:id - Update signal
DELETE /api/signals/:id - Delete signal
```

### Watchlist
```typescript
GET /api/watchlist - Get user watchlist
POST /api/watchlist - Add to watchlist
DELETE /api/watchlist/:symbol - Remove from watchlist
```

More documentation coming soon...
