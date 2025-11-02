# MongoDB Atlas Connection Setup

## Connection String Format

For MongoDB Atlas, your connection string should follow this format:

```
mongodb+srv://<username>:<password>@<cluster-url>/<database>?retryWrites=true&w=majority
```

## Step-by-Step Setup

1. **Get your MongoDB Atlas password:**
   - If you haven't set a password for your database user, go to MongoDB Atlas dashboard
   - Navigate to: Database Access → Your User → Edit → Reset Password
   - Copy the password (you won't be able to see it again!)

2. **Create/Update your `.env` file:**
   
   Create a `.env` file in the root directory with:
   
   ```
   PORT=5000
   MONGODB_URI=mongodb+srv://zulkafal1302_db_user:YOUR_PASSWORD@clusterzulkafal.h2brkgq.mongodb.net/tripbooking?retryWrites=true&w=majority
   DB_NAME=tripbooking
   JWT_SECRET=your_secret_key_change_in_production
   ```

   **Important:** Replace `YOUR_PASSWORD` with your actual MongoDB Atlas password.

3. **Update the connection string:**
   
   Based on your cluster, the connection string should be:
   ```
   mongodb+srv://zulkafal1302_db_user:YOUR_PASSWORD@clusterzulkafal.h2brkgq.mongodb.net/tripbooking?retryWrites=true&w=majority
   ```

4. **Network Access (Important!):**
   
   Make sure your IP address is whitelisted in MongoDB Atlas:
   - Go to: Network Access → Add IP Address
   - For development, you can add `0.0.0.0/0` (allows all IPs - use only for development!)
   - Or add your specific IP address

5. **Test the connection:**
   
   ```bash
   npm run server
   ```
   
   You should see: `MongoDB connected successfully`

## Example `.env` file

```
PORT=5000
MONGODB_URI=mongodb+srv://zulkafal1302_db_user:MySecurePassword123@clusterzulkafal.h2brkgq.mongodb.net/tripbooking?retryWrites=true&w=majority
DB_NAME=tripbooking
JWT_SECRET=super_secret_jwt_key_12345
```

## Troubleshooting

### Connection Error: "authentication failed"
- Double-check your username and password
- Make sure there are no special characters that need URL encoding in the password
- If your password has special characters, URL encode them (e.g., `@` becomes `%40`)

### Connection Error: "IP not whitelisted"
- Go to MongoDB Atlas → Network Access
- Add your current IP address or `0.0.0.0/0` for development

### Connection Error: "DNS hostname not found"
- Check your cluster URL is correct
- Make sure your cluster is running in MongoDB Atlas dashboard

## Getting Connection String from MongoDB Atlas

1. Go to MongoDB Atlas dashboard
2. Click "Connect" on your cluster
3. Choose "Connect your application"
4. Copy the connection string
5. Replace `<password>` with your actual password
6. Replace `<dbname>` with `tripbooking` (or your preferred database name)


