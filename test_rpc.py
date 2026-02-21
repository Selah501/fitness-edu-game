import json
from pathlib import Path
from notebooklm_mcp.api_client import NotebookLMClient

def test_list():
    auth_file = Path.home() / '.notebooklm-mcp' / 'auth.json'
    with open(auth_file) as f:
        data = json.load(f)
    
    cookies = data.get('cookies', {})
    
    # Initialize client (this will fetch CSRF)
    client = NotebookLMClient(cookies=cookies)
    print("CSRF:", client.csrf_token)
    print("Session ID:", client._session_id)
    
    print("Calling list_notebooks...")
    notebooks = client.list_notebooks(debug=True)
    print(f"Success! Found {len(notebooks)} notebooks.")
    for nb in notebooks:
        print(f" - {nb.title} ({nb.id})")

if __name__ == "__main__":
    test_list()
