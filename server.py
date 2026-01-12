#!/usr/bin/env python3
"""
Simple HTTP Server for Student Management System
Run this script to access the website from mobile devices on the same network
"""

import http.server
import socketserver
import socket
import webbrowser
import os
from pathlib import Path

PORT = 8000

class MyHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate')
        self.send_header('Access-Control-Allow-Origin', '*')
        super().end_headers()

def get_local_ip():
    """Get the local IP address"""
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        # Connect to a remote address to determine the local IP
        s.connect(('8.8.8.8', 80))
        ip = s.getsockname()[0]
    except Exception:
        ip = '127.0.0.1'
    finally:
        s.close()
    return ip

def main():
    # Change to the directory containing this script
    script_dir = Path(__file__).parent
    os.chdir(script_dir)
    
    Handler = MyHTTPRequestHandler
    
    try:
        with socketserver.TCPServer(("", PORT), Handler) as httpd:
            local_ip = get_local_ip()
            
            print("=" * 60)
            print("Student Management System Server")
            print("=" * 60)
            print(f"\nServer is running on:")
            print(f"  Local:   http://localhost:{PORT}")
            print(f"  Network: http://{local_ip}:{PORT}")
            print(f"\nTo access from mobile device:")
            print(f"  1. Make sure your mobile is on the same Wi-Fi network")
            print(f"  2. Open Chrome on your mobile")
            print(f"  3. Type this URL: http://{local_ip}:{PORT}")
            print(f"\nPress Ctrl+C to stop the server")
            print("=" * 60)
            
            # Open in default browser
            webbrowser.open(f'http://localhost:{PORT}')
            
            httpd.serve_forever()
            
    except OSError as e:
        if e.errno == 48 or e.errno == 98:  # Address already in use
            print(f"\nError: Port {PORT} is already in use!")
            print(f"Please close other applications using port {PORT} or change the PORT number")
        else:
            print(f"\nError: {e}")
    except KeyboardInterrupt:
        print("\n\nServer stopped by user")

if __name__ == "__main__":
    main()
