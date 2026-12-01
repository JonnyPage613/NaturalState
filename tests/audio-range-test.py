"""Exercise the real public gate's audio streaming with a temporary fixture."""
from pathlib import Path
from urllib.request import Request, urlopen
from urllib.error import HTTPError, URLError
from tempfile import TemporaryDirectory
import shutil, socket, subprocess, time

gate = Path(__file__).resolve().parents[1] / 'hosting/public_html/review-gate.php'
checks = 0
with TemporaryDirectory() as temp:
    root = Path(temp)
    shutil.copy2(gate, root / 'review-gate.php')
    audio = root / 'assets/audio'
    audio.mkdir(parents=True)
    data = bytes(range(256)) * 4
    (audio / 'fixture.mp3').write_bytes(data)
    with socket.socket() as sock:
        sock.bind(('127.0.0.1', 0))
        port = sock.getsockname()[1]
    server = subprocess.Popen(['php', '-S', f'127.0.0.1:{port}', 'review-gate.php'], cwd=root, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    url = f'http://127.0.0.1:{port}/assets/audio/fixture.mp3'
    try:
        for attempt in range(50):
            try:
                with urlopen(url, timeout=1) as response:
                    assert response.status == 200
                break
            except URLError:
                time.sleep(.1)
        cases = [(None, 200, data, None), ('bytes=0-127', 206, data[:128], 'bytes 0-127/1024'),
                 ('bytes=900-', 206, data[900:], 'bytes 900-1023/1024'),
                 ('bytes=-64', 206, data[-64:], 'bytes 960-1023/1024'),
                 ('bytes=1000-2000', 206, data[1000:], 'bytes 1000-1023/1024'),
                 ('bytes=-2048', 206, data, 'bytes 0-1023/1024')]
        for byte_range, status, expected, content_range in cases:
            for method in ['GET', 'HEAD']:
                headers = {'Range': byte_range} if byte_range else {}
                with urlopen(Request(url, headers=headers, method=method)) as response:
                    assert response.status == status
                    assert response.headers['Content-Type'] == 'audio/mpeg'
                    assert response.headers['Accept-Ranges'] == 'bytes'
                    assert int(response.headers['Content-Length']) == len(expected)
                    assert response.headers.get('Content-Range') == content_range
                    assert response.read() == (expected if method == 'GET' else b'')
                    checks += 1
        for byte_range in ['bytes=1024-', 'bytes=30-10', 'bytes=-0', 'bytes=-', 'bytes=0-1,10-20', 'other=1-2', 'bytes=abc-def']:
            try:
                urlopen(Request(url, headers={'Range': byte_range}))
                raise AssertionError('Invalid range unexpectedly accepted')
            except HTTPError as error:
                assert error.code == 416
                assert error.headers['Content-Range'] == 'bytes */1024'
                checks += 1
        try:
            urlopen(Request(url, data=b'', method='POST'))
            raise AssertionError('POST unexpectedly accepted')
        except HTTPError as error:
            assert error.code == 405
            assert error.headers['Allow'] == 'GET, HEAD'
            checks += 1
        for path in ['/config/config.php', '/review-config.php', '/assets/audio/missing.mp3']:
            try:
                urlopen(f'http://127.0.0.1:{port}' + path)
                raise AssertionError('Private or missing path exposed')
            except HTTPError as error:
                assert error.code == 404
                checks += 1
    finally:
        server.terminate()
        server.wait(timeout=5)
print(f'{checks} audio streaming and gate checks passed.')
