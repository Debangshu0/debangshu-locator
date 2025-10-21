from flask import Flask, render_template, request
from docx2pdf import convert
import pythoncom
import os
import time

app = Flask(__name__)
app.secret_key = 'you_are_gay'

DOCX_FOLDER = "data/"

def docx_to_pdf(docx_filename):
    """
    Convert a single DOCX to PDF safely using COM initialization.
    Only converts if PDF is missing or outdated.
    Returns the PDF path relative to Flask's static folder.
    """
    docx_path = os.path.join(DOCX_FOLDER, docx_filename)

    # Save PDF in static/data/ so Flask can serve it
    pdf_static_folder = os.path.join("static", "data")
    os.makedirs(pdf_static_folder, exist_ok=True)
    pdf_path = os.path.join(pdf_static_folder, docx_filename.replace(".docx", ".pdf"))

    # Convert only if PDF doesn't exist or DOCX is newer
    if (not os.path.exists(pdf_path)) or (os.path.getmtime(docx_path) > os.path.getmtime(pdf_path)):
        pythoncom.CoInitialize()  # COM must be initialized for each call
        convert(docx_path, pdf_path)
        print(f"Converted {docx_filename} → {os.path.basename(pdf_path)}")

    # Return relative path for iframe
    return pdf_path.replace("\\", "/")


@app.route("/", methods=["GET", "POST"])
def home():
    selected_file = None
    selected_docx=None
    username="      Please use your real name-"
    if request.method == "POST":
        # Get the DOCX filename from the button value
        docx_file = request.form.get("file")
        if docx_file:
            selected_file = docx_to_pdf(docx_file)
            # Use relative path for iframe src
            selected_file = selected_file.replace("\\", "/")
            selected_docx = docx_file
        username=request.form.get("username")
      

    return render_template("main.html", selected_file=selected_file,selected_docx=selected_docx,username=username)

@app.route("/add", methods=["GET", "POST"])
def add():
    choice=[]
    permit=0
    render_submit="not_okay"
    if request.method =="POST":
        choice = request.form.getlist("inputs")
        if len(choice)<2:
            permit=1
        elif len(choice)>=2:
            render_submit="okay"
    return render_template("add_details.html",choice=choice,permit=permit,render_submit=render_submit)
if __name__ == "__main__":
    # Disable threading to avoid COM issues
    app.run(debug=True, threaded=False)




