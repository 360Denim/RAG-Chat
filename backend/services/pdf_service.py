import fitz


class PDFService:

    @staticmethod
    def extract_text(pdf_file):

        pdf_bytes = pdf_file.file.read()

        document = fitz.open(
            stream=pdf_bytes,
            filetype="pdf"
        )

        text = ""

        for page in document:
            text += page.get_text()

        document.close()

        return text