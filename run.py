from http.server import SimpleHTTPRequestHandler
from socketserver import TCPServer
from functools import partial
import threading
import time
import webbrowser
from pathlib import Path

PORT = 8000
DIRECTORY = "docs"

class HTTPRequestHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-cache, no-store, must-revalidate")
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        super().end_headers()

def start_server(static_root):
    handler = partial(HTTPRequestHandler, directory=static_root)
    with TCPServer(("", PORT), handler) as httpd:
        print(f"Serving directory {static_root} at http://localhost:{PORT}")
        httpd.serve_forever()



def main():
    # Find the location of the static content
    static_root = (Path(__file__).parent / DIRECTORY).resolve()
    
    server = threading.Thread(target=lambda: start_server(static_root), daemon=False)
    
    # Start server in a separate thread
    server.start()

    # Wait a moment and open the browser
    time.sleep(1)  # Adjust if neededprint("Opening web-browser")
    webbrowser.open(f"http://localhost:{PORT}")

if __name__ =="__main__":
    main()