import os
from dotenv import load_dotenv
from langchain_community.document_loaders import WebBaseLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_community.vectorstores import Chroma

load_dotenv()  # reads .env file

urls = [
    "https://kmit.in/",
    "https://kmit.in/admissions/admission-procedure.php",
    "https://kmit.in/admissions/eapcet-lastrank.php",
    "https://kmit.in/B.techIYear/firstyear.php",
    "https://kmit.in/academics/regulations.php",
    "https://kmit.in/examination/exam.php",
    "https://kmit.in/department/eresource_hs.php",
    "https://kmit.in/placements/placement.php",
    "https://kmit.in/placementnews.php",
]

loader = WebBaseLoader(web_paths=urls)
docs = loader.load()

for doc in docs:
    doc.page_content = " ".join(doc.page_content.split())

text_splitter = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=200)
splits = text_splitter.split_documents(docs)

embeddings = HuggingFaceEmbeddings(model_name="all-MiniLM-L6-v2")

# persist_directory saves to disk so app.py doesn't rebuild every time
vectorstore = Chroma.from_documents(
    documents=splits,
    embedding=embeddings,
    persist_directory="./chroma_db"
)

print(f"Indexed {len(splits)} chunks into ./chroma_db")