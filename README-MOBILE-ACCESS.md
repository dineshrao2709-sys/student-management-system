# How to Access Student Management System on Mobile Chrome

## Method 1: Using Python (Easiest - Recommended)

### Windows:
1. Open Command Prompt or PowerShell in your project folder
2. Run: `python server.py`
3. If Python is not installed, download from [python.org](https://www.python.org/downloads/)

### Mac/Linux:
1. Open Terminal in your project folder
2. Run: `python3 server.py`

### Steps:
1. The server will start and show you a URL like: `http://192.168.1.100:8000`
2. Make sure your mobile phone and computer are on the **same Wi-Fi network**
3. On your mobile Chrome browser, type the network URL shown (e.g., `http://192.168.1.100:8000`)
4. The website will load on your mobile!

---

## Method 2: Using Node.js

1. Make sure Node.js is installed ([nodejs.org](https://nodejs.org/))
2. Open Terminal/Command Prompt in your project folder
3. Run: `node server.js`
4. Follow the same steps as Method 1

---

## Method 3: Using PHP (if you have PHP installed)

1. Open Terminal/Command Prompt in your project folder
2. Run: `php -S 0.0.0.0:8000`
3. Access via the same network IP address

---

## Method 4: Using Python's Built-in Server (Simplest)

### Windows:
```cmd
cd "C:\Users\Logan Subash\sample website"
python -m http.server 8000
```

### Mac/Linux:
```bash
cd "/path/to/sample website"
python3 -m http.server 8000
```

Then access via: `http://YOUR-COMPUTER-IP:8000`

---

## Finding Your Computer's IP Address

### Windows:
1. Open Command Prompt
2. Type: `ipconfig`
3. Look for "IPv4 Address" under your Wi-Fi adapter (e.g., 192.168.1.100)

### Mac:
1. Open System Preferences → Network
2. Click on Wi-Fi
3. Your IP address is shown there

### Linux:
```bash
hostname -I
```
or
```bash
ip addr show
```

---

## Important Notes:

1. **Same Network Required**: Your mobile device and computer must be on the same Wi-Fi network
2. **Firewall**: You may need to allow Python/Node.js through Windows Firewall when prompted
3. **Port**: If port 8000 is busy, you can change it in the server files
4. **Data Storage**: All student data is stored in browser localStorage, so each device has separate data unless you set up a shared database

---

## Troubleshooting:

### "Port already in use" error:
- Close other applications using port 8000
- Or change the PORT number in server.py or server.js

### Can't access from mobile:
- Make sure both devices are on the same Wi-Fi network
- Check Windows Firewall settings (allow Python/Node.js)
- Try disabling mobile data on your phone (force Wi-Fi only)
- Verify the IP address is correct

### Mobile shows "This site can't be reached":
- Check your computer's firewall settings
- Verify both devices are on the same network
- Try accessing from your computer first using `localhost:8000`

---

## Quick Start (Recommended):

1. **Install Python** if not installed: [python.org/downloads](https://www.python.org/downloads/)
2. **Double-click** `server.py` or run it from command line
3. **Note the network URL** shown (e.g., `http://192.168.1.100:8000`)
4. **Open Chrome on mobile** and type that URL
5. **Done!** 🎉

---

For any issues, make sure:
- ✅ Both devices on same Wi-Fi
- ✅ Firewall allows the connection
- ✅ Server is running
- ✅ Using the correct IP address and port
