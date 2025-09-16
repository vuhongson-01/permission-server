# Authentication System

This project includes a complete authentication system with JWT-based authentication for login, logout, and token verification.

## Features

- **Login**: Authenticate users with account and password
- **Logout**: Invalidate and remove JWT tokens
- **Token Verification**: Verify JWT tokens and get user information
- **Password Hashing**: Secure password storage using bcrypt
- **JWT Strategy**: Passport JWT strategy for route protection

## API Endpoints

### 1. Login

- **POST** `/auth/login`
- **Body**:
  ```json
  {
    "account": "username",
    "password": "password"
  }
  ```
- **Response**:
  ```json
  {
    "success": true,
    "message": "Login successful",
    "token": "jwt-token-here",
    "user": {
      "account": "username",
      "type": 1
    }
  }
  ```

### 2. Logout

- **POST** `/auth/logout`
- **Body**:
  ```json
  {
    "token": "jwt-token-here"
  }
  ```
- **Response**:
  ```json
  {
    "success": true,
    "message": "Logout successful"
  }
  ```

### 3. Verify Token

- **POST** `/auth/verify`
- **Body**:
  ```json
  {
    "token": "jwt-token-here"
  }
  ```
- **Response**:
  ```json
  {
    "success": true,
    "message": "Token is valid",
    "user": {
      "account": "username",
      "type": 1
    },
    "isValid": true
  }
  ```

## Configuration

Create a `.env` file in the root directory with the following variables:

```env
# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-here
JWT_EXPIRES_IN=24h

# MongoDB Configuration
MONGODB_URI=mongodb://localhost/nest
```

## Database Schema

### Auth Schema

```typescript
{
  account: string;      // User account name
  password: string;     // Hashed password
  token?: string;       // JWT token
  createdAt: Date;      // Creation timestamp
  updatedAt: Date;      // Last update timestamp
}
```

### Account Schema

```typescript
{
  account: string; // User account name
  type: number; // User type (1: admin, 2: user)
  password: string; // Hashed password
}
```

## Usage Examples

### Protecting Routes with JWT Guard

```typescript
import { JwtAuthGuard } from './auth/jwt-auth.guard';

@Controller('protected')
@UseGuards(JwtAuthGuard)
export class ProtectedController {
  @Get()
  getProtectedData() {
    return { message: 'This is protected data' };
  }
}
```

### Getting User Information from Request

```typescript
import { Request } from 'express';

@Get('profile')
@UseGuards(JwtAuthGuard)
getProfile(@Request() req) {
  return req.user; // Contains account, type, and sub
}
```

## Security Features

1. **Password Hashing**: All passwords are hashed using bcrypt
2. **JWT Tokens**: Secure token-based authentication
3. **Token Storage**: Tokens are stored in the database for logout functionality
4. **Token Verification**: Comprehensive token validation including database check
5. **Environment Variables**: Sensitive configuration stored in environment variables

## Dependencies

- `@nestjs/jwt`: JWT functionality
- `@nestjs/passport`: Passport integration
- `passport-jwt`: JWT strategy for Passport
- `bcryptjs`: Password hashing
- `jsonwebtoken`: JWT token handling

## Installation

The required dependencies are already installed. Make sure to:

1. Set up your `.env` file with the required variables
2. Ensure MongoDB is running
3. Create user accounts in the database with hashed passwords

## Testing

You can test the endpoints using tools like Postman or curl:

```bash
# Login
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"account": "testuser", "password": "password123"}'

# Verify token
curl -X POST http://localhost:3000/auth/verify \
  -H "Content-Type: application/json" \
  -d '{"token": "your-jwt-token-here"}'

# Logout
curl -X POST http://localhost:3000/auth/logout \
  -H "Content-Type: application/json" \
  -d '{"token": "your-jwt-token-here"}'
```
