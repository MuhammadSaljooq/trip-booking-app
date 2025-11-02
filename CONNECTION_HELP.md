# Quick MongoDB Atlas Connection Guide

## Your Connection Details

- **Cluster URL**: `clusterzulkafal.h2brkgq.mongodb.net`
- **Username**: `zulkafal1302_db_user`
- **Password**: (You need to provide this - see below)

## Quick Setup Steps

### 1. Get Your Password

If you don't know your MongoDB Atlas password:

1. Go to [MongoDB Atlas Dashboard](https://cloud.mongodb.com)
2. Navigate to: **Database Access** (in the left sidebar)
3. Find user: `zulkafal1302_db_user`
4. Click the **Edit** button (or create a new password)
5. Copy the password (save it securely!)

### 2. Whitelist Your IP Address

1. In MongoDB Atlas, go to: **Network Access** (in the left sidebar)
2. Click **Add IP Address**
3. For development, click **Allow Access from Anywhere** (adds `0.0.0.0/0`)
   - ⚠️ Only use this for development/testing!
   - For production, add specific IP addresses

### 3. Create Your `.env` File

Create a file named `.env` in the root directory (`/Users/shireenafzal/Desktop/ubermark1/.env`) with:

```env
PORT=5000
MONGODB_URI=mongodb+srv://zulkafal1302_db_user:YOUR_PASSWORD_HERE@clusterzulkafal.h2brkgq.mongodb.net/tripbooking?retryWrites=true&w=majority
DB_NAME=tripbooking
JWT_SECRET=your_super_secret_jwt_key_12345
```

**Replace `YOUR_PASSWORD_HERE` with your actual password!**

### 4. Test the Connection

Run:
```bash
npm run server
```

You should see:
```
Server running on port 5000
MongoDB connected successfully
Connected to database: tripbooking
```

## Password Special Characters

If your password contains special characters, you need to URL-encode them:

| Character | Encoded |
|-----------|---------|
| `@`       | `%40`   |
| `#`       | `%23`   |
| `$`       | `%24`   |
| `%`       | `%25`   |
| `&`       | `%26`   |
| `+`       | `%2B`   |
| `=`       | `%3D`   |
| `?`       | `%3F`   |
| `/`       | `%2F`   |
| ` ` (space)| `%20`   |

## Example

If your password is `MyP@ssw0rd#123`, the connection string would be:
```
mongodb+srv://zulkafal1302_db_user:MyP%40ssw0rd%23123@clusterzulkafal.h2brkgq.mongodb.net/tripbooking?retryWrites=true&w=majority
```

## Alternative: Get Connection String from Atlas

1. Go to MongoDB Atlas → Your Cluster
2. Click **Connect**
3. Choose **Connect your application**
4. Copy the connection string
5. Replace `<password>` with your password
6. Replace `<dbname>` with `tripbooking`

## Need Help?

- Check `MONGODB_SETUP.md` for detailed instructions
- Common errors:
  - **Authentication failed**: Wrong password or username
  - **IP not whitelisted**: Add your IP to Network Access
  - **Timeout**: Check your internet connection


