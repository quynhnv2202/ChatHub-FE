# Testing Guide - SignalR Chat App

## Prerequisites

1. **Backend must be running** on `https://localhost:7001`
2. **Frontend running** on `http://localhost:3000`

## Test Steps

### 1. Start Backend
```bash
# In your backend project directory
dotnet run
```

### 2. Start Frontend
```bash
# In this directory
npm run dev
```

### 3. Test Authentication

#### Register Test:
1. Open http://localhost:3000
2. Click "Register" tab
3. Enter username: `testuser`
4. Enter password: `password123`
5. Click "Create Account"
6. **Expected**: Should automatically login and show chat interface

#### Login Test:
1. If already registered, click "Login" tab
2. Enter username: `testuser`
3. Enter password: `password123`
4. Click "Sign In"
5. **Expected**: Should login and show chat interface

### 4. Test Real-time Chat

#### Single User Test:
1. Login with one user
2. Send a message
3. **Expected**: Message should appear in chat with your username

#### Multiple Users Test:
1. Open multiple browser tabs/windows
2. Login with different usernames in each tab
3. Send messages from different users
4. **Expected**: Messages should appear in all tabs with correct usernames

### 5. Test SignalR Connection

#### Connection Status:
1. Check the connection indicator in sidebar
2. **Expected**: Should show "connected" with green dot

#### Disconnect/Reconnect:
1. Stop the backend server
2. **Expected**: Connection should show "disconnected" with red dot
3. Restart the backend server
4. **Expected**: Should automatically reconnect

## 🚀 Multi-User Testing

### Method 1: Multiple Tabs
1. **Tab 1**: Open http://localhost:3000 → Register/Login as `user1`
2. **Tab 2**: Open http://localhost:3000 → Register/Login as `user2`
3. **Test**: Send messages between users

### Method 2: Incognito Mode
1. **Normal Tab**: Login as `user1`
2. **Incognito Tab**: Login as `user2`
3. **Test**: Cross-browser communication

### Method 3: Different Browsers
1. **Chrome**: Login as `user1`
2. **Firefox/Edge**: Login as `user2`
3. **Test**: Cross-browser real-time chat

### Method 4: Test HTML Page
1. Open `test-multi-user.html` in browser
2. Use the embedded iframes to test 2 users simultaneously
3. **Advantage**: Single page, easy to compare

## Test Accounts

### Pre-configured Test Users:
- **User 1**: `user1` / `password123`
- **User 2**: `user2` / `password123`
- **User 3**: `admin` / `password123`

### Test Scenarios:
1. **Basic Chat**: Send messages between 2 users
2. **Multiple Users**: Test with 3+ users simultaneously
3. **Connection Test**: Disconnect/reconnect scenarios
4. **Message History**: Check if messages persist
5. **Online Status**: Verify online users list

## API Endpoints Test

### Register:
```bash
curl -X POST https://localhost:7001/api/Account/register \
  -H "Content-Type: application/json" \
  -d '{"UserName": "testuser", "Password": "password123"}'
```

### Login:
```bash
curl -X POST https://localhost:7001/api/Account/login \
  -H "Content-Type: application/json" \
  -d '{"UserName": "testuser", "Password": "password123"}'
```

## Troubleshooting

### Common Issues:

1. **CORS Error**: Make sure backend has CORS configured for `http://localhost:3000`
2. **HTTPS Certificate**: Backend uses HTTPS, browser might show certificate warning
3. **SignalR Connection**: Check browser console for connection errors
4. **Authentication**: Verify JWT token is being sent correctly
5. **Duplicate Messages**: Use "Clear Messages" button to reset

### Debug Steps:

1. **Check Browser Console** for JavaScript errors
2. **Check Network Tab** for failed API calls
3. **Check Backend Logs** for server-side errors
4. **Verify Environment Variables** in `.env.local`
5. **Test SignalR Connection** in browser console

## Expected Behavior

### Authentication:
- ✅ Register creates new user
- ✅ Login returns JWT token
- ✅ Token is stored in localStorage
- ✅ User stays logged in after page refresh

### Real-time Chat:
- ✅ Messages appear instantly
- ✅ Messages show correct username
- ✅ Own messages appear on right side
- ✅ Other users' messages appear on left side
- ✅ Connection status updates correctly
- ✅ No duplicate messages

### Multi-User Features:
- ✅ Multiple users can connect simultaneously
- ✅ Messages broadcast to all connected users
- ✅ Online users list updates in real-time
- ✅ User join/leave notifications
- ✅ Cross-browser compatibility

### UI/UX:
- ✅ Responsive design works on mobile
- ✅ Loading states show during API calls
- ✅ Error messages display correctly
- ✅ Logout clears user data
- ✅ Clear messages functionality
