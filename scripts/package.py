"""Build the exact allowlisted public skill from a verified checkout with Python 3."""
from pathlib import Path
import hashlib,json,subprocess,zipfile
root=Path(__file__).resolve().parents[1]
subprocess.run(['node','scripts/verify.mjs'],cwd=root,check=True)
skill=root/'skills'/'bison-design'
version=json.loads((skill/'release.json').read_bytes())['version']
items=json.loads((skill/'registry/files.json').read_bytes())+['registry/files.json']
out=root/'dist'
out.mkdir(exist_ok=True)
archive=out/f'bison-design-{version}.zip'
with zipfile.ZipFile(archive,'w') as z:
    for path in sorted(items):
        src=skill/path
        assert skill in src.resolve().parents and src.is_file() and not src.is_symlink()
        info=zipfile.ZipInfo('bison-design/'+path,(2026,12,12,0,0,0))
        info.create_system=3
        info.external_attr=0o100644<<16
        z.writestr(info,src.read_bytes(),compress_type=zipfile.ZIP_STORED)
with zipfile.ZipFile(archive) as z:
    assert z.testzip() is None
digest=hashlib.sha256(archive.read_bytes()).hexdigest()
(out/'SHA256SUMS').write_text(digest+'  '+archive.name+'\n')
print(digest,archive.name)
