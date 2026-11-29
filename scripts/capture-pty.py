#!/usr/bin/env python3
"""Capture a headless PTY session (e.g. `pi`) without opening any desktop window."""
import fcntl
import json
import os
import pty
import select
import struct
import sys
import termios
import time

out_path, cwd, cols, rows = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
steps = json.loads(sys.argv[5])
cmd = sys.argv[6:]

pid, fd = pty.fork()
if pid == 0:
    os.chdir(cwd)
    os.environ.update(
        TERM='xterm-256color',
        COLORTERM='truecolor',
        COLUMNS=str(cols),
        LINES=str(rows),
    )
    os.execvp(cmd[0], cmd)

fcntl.ioctl(fd, termios.TIOCSWINSZ, struct.pack('HHHH', rows, cols, 0, 0))
buf = bytearray()


def pump(seconds: float) -> bool:
    end = time.time() + seconds
    while time.time() < end:
        r, _, _ = select.select([fd], [], [], 0.05)
        if r:
            try:
                data = os.read(fd, 65536)
            except OSError:
                return False
            if not data:
                return False
            buf.extend(data)
            if b'\x1b[6n' in data:
                os.write(fd, f'\x1b[{rows};1R'.encode())
            if b'\x1b]11;?\x07' in data or b'\x1b]11;?\x1b\\' in data:
                os.write(fd, b'\x1b]11;rgb:1a1a/1b1b/2626\x1b\\')
            if b'\x1b]10;?\x07' in data or b'\x1b]10;?\x1b\\' in data:
                os.write(fd, b'\x1b]10;rgb:c0c0/caca/f5f5\x1b\\')
    return True


for wait, keys in steps:
    if not pump(wait):
        break
    if keys:
        os.write(fd, keys.encode())

pump(0.8)
with open(out_path, 'wb') as f:
    f.write(bytes(buf))
try:
    os.kill(pid, 9)
except ProcessLookupError:
    pass
print(len(buf), 'bytes')
