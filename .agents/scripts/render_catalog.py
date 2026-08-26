from pathlib import Path
import fitz

pdf_path = Path("attached_assets/Catálogo_de_pratos_2025_compressed_1787769091867.pdf")
output_dir = Path(".agents/outputs/catalog-preview")
output_dir.mkdir(parents=True, exist_ok=True)

document = fitz.open(pdf_path)
print(f"pages={document.page_count}")
print(f"metadata={document.metadata}")

for page_number in (0, document.page_count - 1):
    page = document.load_page(page_number)
    pixmap = page.get_pixmap(matrix=fitz.Matrix(2, 2), alpha=False)
    output_path = output_dir / f"page-{page_number + 1}.png"
    pixmap.save(output_path)
    print(f"rendered={output_path} size={page.rect.width}x{page.rect.height}")