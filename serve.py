import http.server, socketserver, os

os.chdir('/workspace/project/avator_worker/dist')

class H(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        p = self.path.split('?')[0]
        if '.' not in p.split('/')[-1] and not p.startswith('/assets'):
            self.path = '/index.html'
        return super().do_GET()
    def log_message(self, *a): pass

socketserver.TCPServer.allow_reuse_address = True
s = socketserver.TCPServer(('0.0.0.0', 5173), H)
s.serve_forever()
