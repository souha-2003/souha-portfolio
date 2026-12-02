with open(r'c:\Users\USER\Desktop\portfolio\amira_bundle.js', 'r', encoding='utf-8', errors='ignore') as f:
    text = f.read()

import re
# Find pdf links
pdfs = re.findall(r'[\w\-\.\/]+\.pdf', text, re.IGNORECASE)
print('PDF links found:', set(pdfs))

# Find arabic strings
arabic_matches = re.findall(r'[\u0600-\u06FF][\u0600-\u06FF\s\d\.\,\-\:\(\)\/\'\"\@\+\%\!\?]{15,}', text)
print(f'Found {len(arabic_matches)} arabic text segments.')
with open(r'c:\Users\USER\Desktop\portfolio\amira_arabic.txt', 'w', encoding='utf-8') as out:
    for m in arabic_matches:
        cleaned = m.strip()
        if len(cleaned) > 25:
            out.write(cleaned + '\n\n')
print('Wrote to amira_arabic.txt')
