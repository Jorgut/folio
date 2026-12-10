"""Rebuild this sample in a new directory; never overwrite accepted deliverables."""
from pathlib import Path
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import argparse, json, subprocess, sys, threading, time, uuid

p = argparse.ArgumentParser()
p.add_argument('--source', type=Path, required=True, help='Verified tripmind-local-replan directory')
p.add_argument('--output', type=Path, required=True, help='New output directory')
p.add_argument('--playwright-cli', type=Path, required=True)
p.add_argument('--soffice', type=Path, required=True)
a = p.parse_args()
scripts = Path(__file__).resolve().parent
root = a.output.resolve()
root.mkdir(parents=True, exist_ok=False)
for directory in ['output/qa', 'output/pdf', 'output/pptx', 'output/lo']:
    (root / directory).mkdir(parents=True, exist_ok=True)
steps = []
def run(name, command, **kwargs):
    start = time.monotonic()
    result = subprocess.run([str(x) for x in command], text=True, capture_output=True,
                            timeout=180, **kwargs)
    steps.append({'stage': name, 'seconds': round(time.monotonic()-start, 3), 'exitCode': result.returncode})
    if result.returncode:
        raise RuntimeError(f'{name}: {result.stdout}\n{result.stderr}')
    return result.stdout
session = 'folio-accept-' + uuid.uuid4().hex[:10]
server = None
try:
    run('build', [sys.executable, scripts/'build.py', '--source', a.source.resolve(), '--output', root])
    class Handler(SimpleHTTPRequestHandler):
        def log_message(self, *args): pass
    server = ThreadingHTTPServer(('127.0.0.1', 0), partial(Handler, directory=str(root)))
    thread = threading.Thread(target=server.serve_forever, daemon=True); thread.start()
    base = f'http://127.0.0.1:{server.server_port}/'
    run('browser-open', [a.playwright_cli, '-s='+session, 'open', base], cwd=root)
    snippet = (scripts/'inspect.js').read_text().replace('http://127.0.0.1:4395/', base)
    snippet = snippet.replace('deliverable/output/', 'output/')
    result = run('html-and-print', [a.playwright_cli, '-s='+session, '--raw', 'run-code', snippet], cwd=root)
    # CLI versions may prefix raw output with a Result heading.
    start = result.index('{')
    geometry, _ = json.JSONDecoder().raw_decode(result[start:])
    if not geometry['pass']: raise RuntimeError('HTML checks failed')
    (root/'geometry.json').write_text(json.dumps(geometry, ensure_ascii=False, indent=2)+'\n')
    run('native-pptx', [sys.executable, scripts/'native_pptx.py', '--root', root])
    profile = root/'output/qa/lo-profile'
    run('independent-render', [a.soffice, '-env:UserInstallation='+profile.as_uri(), '--headless',
        '--convert-to', 'pdf', '--outdir', root/'output/lo', root/'output/pptx/tripmind-zh-native.pptx'])
    run('format-and-edit-check', [sys.executable, scripts/'verify_formats.py', '--root', root, '--soffice', a.soffice])
    for name, source in [('pdf-html', 'output/pdf/tripmind-zh-html.pdf'), ('pdf-pptx', 'output/lo/tripmind-zh-native.pdf')]:
        run(name, ['pdftoppm', '-scale-to', '1400', '-jpeg', '-singlefile', root/source, root/'output/qa'/name])
finally:
    if server: server.shutdown(); server.server_close()
    subprocess.run([str(a.playwright_cli), '-s='+session, 'close'], cwd=root, capture_output=True, timeout=30)
    (root/'output/qa/stages.json').write_text(json.dumps(steps, indent=2)+'\n')
print(json.dumps({'output': str(root), 'stages': steps}, indent=2))
