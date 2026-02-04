# 🚀 Quick Start Guide - Authentication System

## ⚡ Get Started in 3 Minutes

### Step 1: Verify Environment Variables ✅

Your `.env` file should have:
```env
PORT=3000
MONGO_URI=mongodb://localhost:27017
JWT_SECRET=your_super_secret_key_for_access_token_change_this_in_production
JWT_REFRESH_SECRET=your_super_secret_key_for_refresh_token_change_this_in_production
```

**⚠️ For production, change the JWT secrets to strong, random strings!**

---

### Step 2: Start MongoDB 🗄️

Make sure MongoDB is running:
```bash
# If using local MongoDB
mongod

# Or if using MongoDB in Docker
docker run -d -p 27017:27017 mongo
```

---

### Step 3: Start Your Server 🚀

```bash
npm run server
```

You should see:
```
Your app is running on PORT 3000
Connection Created
```

---

### Step 4: Test the API 🧪

#### Test 1: Register a User
```bash
curl -X POST http://localhost:3000/api/user/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

**Expected Response:**
```json
{
  "status": true,
  "msg": "User registered successfully",
  "user": {
    "id": "...",
    "name": "John Doe",
    "email": "john@example.com"
  },
  "accessToken": "eyJhbGc...",
  "refreshToken": "eyJhbGc..."
}
```

✅ **Copy the `accessToken` from the response!**

---

#### Test 2: Get User Profile (Protected Route)

Replace `YOUR_ACCESS_TOKEN` with the token from Step 1:

```bash
curl -X GET http://localhost:3000/api/user/profile \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

**Expected Response:**
```json
{
  "status": true,
  "user": {
    "id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "...",
    "updatedAt": "..."
  }
}
```

✅ **If you see this, your authentication is working!**

---

## 📱 Using with Frontend

### React Example (Simple)

```javascript
// Login function
const login = async (email, password) => {
  const response = await fetch('http://localhost:3000/api/user/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  
  const data = await response.json();
  
  if (data.status) {
    localStorage.setItem('accessToken', data.accessToken);
    localStorage.setItem('refreshToken', data.refreshToken);
    return data.user;
  }
};

// Make authenticated request
const getProfile = async () => {
  const token = localStorage.getItem('accessToken');
  
  const response = await fetch('http://localhost:3000/api/user/profile', {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  
  return await response.json();
};
```

---

## 🎯 All Available Endpoints

| Endpoint | Method | Auth Required | Description |
|----------|--------|---------------|-------------|
| `/api/user/register` | POST | ❌ | Register new user |
| `/api/user/login` | POST | ❌ | Login user |
| `/api/user/refresh-token` | POST | ❌ | Get new access token |
| `/api/user/logout` | POST | ✅ | Logout user |
| `/api/user/profile` | GET | ✅ | Get user profile |

---

## 🔧 Common Issues

### Issue: "Connection Error"
**Solution**: Make sure MongoDB is running

### Issue: "User already exists"
**Solution**: Use a different email or login instead

### Issue: "Not authorized, no token provided"
**Solution**: Add `Authorization: Bearer <token>` header

### Issue: "Access token expired"
**Solution**: Use the refresh token endpoint to get a new access token

---

## 📚 Next Steps

1. ✅ **Test all endpoints** - Use the curl commands above
2. 📖 **Read the docs** - Check `IMPLEMENTATION_SUMMARY.md` for full details
3. 💻 **Integrate with frontend** - See `FRONTEND_EXAMPLE.js` for code
4. 🏗️ **Understand the architecture** - Read `ARCHITECTURE.md`
5. 🧪 **More testing** - Check `API_TESTING.md` for comprehensive tests

---

## 🎉 You're All Set!

Your authentication system is ready to use. You now have:

✅ User registration with password hashing
✅ User login with JWT tokens
✅ Access token (15 minutes) + Refresh token (7 days)
✅ Protected routes with middleware
✅ Token refresh mechanism
✅ Logout functionality

---

## 💡 Pro Tips

1. **Use Postman/Thunder Client** for easier API testing
2. **Check the browser console** for frontend errors
3. **Monitor the server logs** for backend errors
4. **Read the error messages** - they're descriptive!
5. **Start with simple tests** before complex integrations

---

## 🆘 Need Help?

Check these files:
- `IMPLEMENTATION_SUMMARY.md` - Overview of everything
- `API_TESTING.md` - Detailed testing guide
- `ARCHITECTURE.md` - System architecture
- `FRONTEND_EXAMPLE.js` - Frontend integration code

---

**Happy Coding! 🚀**
