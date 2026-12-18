"""Print the current GitHub-only Listening Room catalog as JSON."""
import json
import sys
import subprocess
import ssl
from urllib.error import URLError
from urllib.request import Request, urlopen

def catalog():
    for n in range(1, 5):
        url = "https://api.github.com/repos/lsdsupersoaker/how-to-save-the-world-alexanarch/releases/tags/room-audio-" + str(n)
        try:
            with urlopen(Request(url, headers={"User-Agent": "Listening-Room-Reader"}), timeout=60) as response:
                release = json.load(response)
        except URLError as error:
            if not isinstance(error.reason, ssl.SSLCertVerificationError):
                raise
            release = json.loads(subprocess.check_output(["curl", "-fsS", "--max-time", "60", url]))
        if release["tag_name"] != "room-audio-" + str(n):
            raise ValueError("Unexpected GitHub volume")
        for file, title, date, collection in json.loads(release["body"]):
            yield dict(id=file.split(".")[0], title=title, date=date, collection=collection,
                       audio="https://github.com/lsdsupersoaker/how-to-save-the-world-alexanarch/releases/download/room-audio-" + str(n) + "/" + file)

if __name__ == "__main__":
    terms = [s.casefold() for s in sys.argv[1:]]
    tracks = [t for t in catalog() if all(w in " ".join(t.values()).casefold() for w in terms)]
    print(json.dumps(dict(total=len(tracks), tracks=tracks), ensure_ascii=False, indent=2))
