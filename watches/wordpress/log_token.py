"""Gets the WordPress.com token that handout_log.py needs, and saves it in the
macOS Keychain. Run it once on each computer.

In watches/:  pnpm handout:token

docs/handout.md, "The log's token", says where to find what it asks for.
"""

import json
import subprocess
from getpass import getpass
from urllib.error import HTTPError
from urllib.parse import urlencode
from urllib.request import urlopen

KEYCHAIN_ITEM = "wordpress.com-api-token"


def read_token() -> str:
    """The token, from the Keychain."""
    command = ["security", "find-generic-password", "-s", KEYCHAIN_ITEM, "-w"]
    return subprocess.check_output(command, text=True).rstrip("\n")


def save_token(token: str) -> None:
    """Saves the token in the Keychain, in place of an earlier one."""
    quoted = token.replace("\\", "\\\\").replace('"', '\\"')
    command = (
        f'add-generic-password -U -a wordpress.com -s {KEYCHAIN_ITEM} -w "{quoted}"\n'
    )
    # -i reads the command from the input: other programs can see arguments.
    subprocess.run(["security", "-i"], input=command, text=True, check=True)


def main() -> None:
    form = {
        "grant_type": "password",
        "client_id": input("Client ID: ").strip(),
        "client_secret": getpass("Client secret (not shown): ").strip(),
        "username": input("WordPress.com username: ").strip(),
        "password": getpass("Application password (not shown): ").strip(),
    }
    try:
        with urlopen(
            "https://public-api.wordpress.com/oauth2/token", urlencode(form).encode()
        ) as reply:
            token = json.load(reply)["access_token"]
    except HTTPError as error:
        raise SystemExit(f"WordPress.com refused: {error.read().decode()}") from error
    save_token(token)
    if read_token() != token:
        raise SystemExit("The Keychain gave back a different token.")
    print("The token is in the Keychain.")


if __name__ == "__main__":
    main()
