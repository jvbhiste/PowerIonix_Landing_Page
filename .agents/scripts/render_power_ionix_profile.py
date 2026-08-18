from pathlib import Path
import fitz

pdf_path = Path('attached_assets/Power_Ionix_Company_Profile_1787086468624.pdf')
out_dir = Path('.agents/outputs/power-ionix-profile')
out_dir.mkdir(parents=True, exist_ok=True)

doc = fitz.open(pdf_path)
text_parts = []
for index, page in enumerate(doc):
    pix = page.get_pixmap(matrix=fitz.Matrix(2, 2), alpha=False)
    pix.save(out_dir / f'page-{index + 1}.png')
    text_parts.append(f'\n--- PAGE {index + 1} ---\n{page.get_text()}')

(out_dir / 'extracted-text.txt').write_text(''.join(text_parts), encoding='utf-8')
(out_dir / 'metadata.txt').write_text(
    f'pages={doc.page_count}\nmetadata={doc.metadata}\n',
    encoding='utf-8',
)
print(f'Rendered {doc.page_count} pages to {out_dir}')
