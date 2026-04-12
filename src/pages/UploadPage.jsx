import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/ui/Button";
import { Upload as UploadIcon, FileText, Image, AlertCircle, X, CheckCircle, MoveLeft, ArrowRight, MoveRight } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useTranslation } from "react-i18next";
import { Card } from "../components/ui/Card";
import { Link } from "react-router-dom";

export const UploadPage = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { user } = useAuth();

  // states
  const [file, setFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [uploading, setUploading] = useState(false);
  const [termsChecked, setTermsChecked] = useState(false);
  const [usage, setUsage] = useState({ used: 0, limit: 1 });

  // file validation
  const validTypes = [
    "application/pdf",
    "image/jpeg",
    "image/png",
    "image/webp",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "text/plain"
  ];

  // 10MB max size
  const maxSize = 20 * 1024 * 1024; // 20MB

  // drag and drop handlers
  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  // drag leave handler
  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  // validate file type and size for check file validation
  const validateFile = (file) => {
    // check file type
    if (!validTypes.includes(file.type)) {
      setErrorMessage("Sirf PDF ya image (JPG, PNG) upload kare");
      return false;
    }

    // check file size
    if (file.size > maxSize) {
      setErrorMessage("File 10MB se chhoti honi chahiye");
      return false;
    }
    return true;
  };

  // file dropped handler
  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && validateFile(droppedFile)) {
      setFile(droppedFile);
    }
  }, []);

  // file added via file input
  const handleFileChange = (e) => {
    const selectedFile = e.target.files && e.target.files[0];
    if (selectedFile && validateFile(selectedFile)) {
      setFile(selectedFile);
    }
  };

  // upload file to server
  const handleUpload = async () => {
    useEffect(() => {
      if (!user) {
        navigate("/auth");
      }
    }, [user]);

    setUploading(true);

    try {
      const token = localStorage.getItem("token");
      const formData = new FormData();
      formData.append("file", file);
      // 1️⃣ Upload file
      const uploadRes = await fetch("http://localhost:5000/api/form/upload",
        {
          method: "POST",
          headers: { Authorization: `Bearer ${token}` },
          body: formData,
        }
      );

      const uploadData = await uploadRes.json();
      // check if uploadData response
      if (!uploadRes.ok || !uploadData.success) {
        throw new Error(uploadData.message || "Upload failed");
      }

      // upload data by id
      const formId = uploadData.formId;
      // 👉 NOW go to processing page
      navigate(`/processing?id=${formId}`);

      // 2️⃣ Trigger OCR
      await fetch(`http://localhost:5000/api/form/${formId}/ocr`,
        {
          method: "POST",
          headers: { Authorization: `Bearer ${token}`, },
        }
      );
      navigate(`/result?id=${formId}`);
    }
    catch (err) {
      console.log(err);
    }
    finally {
      setUploading(false);
    }
  };

  // remove selected file
  const removeFile = () => setFile(null);

  return (
    <>
      <section className="py-12 md:py-20 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-3xl mx-auto">

          <div className="mb-8">
            <button onClick={() => navigate("/")} className="mb-6 text-blue-600"><MoveLeft className="inline-block w-4 h-4 mr-1" /> {t("upload.backToHome")}</button>
            <h1 className="mb-2 text-2xl font-bold md:text-3xl">{t("upload.title")}</h1>
            <p className="text-neutral-500">{t("upload.subtitle")}</p>
            <p className="mt-2">{t('upload.responsible')}</p>
          </div>

          <div className="p-6 bg-white rounded-md">
            <div className={`relative rounded-2xl border-2 border-dashed p-8 text-center transition-all ${isDragging
              ? "border-primary bg-primary/5"
              : file
                ? "border-success bg-success/5"
                : "border-border bg-card hover:border-primary/50"
              }`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            >
              {!file ? (
                <>
                  <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 rounded-2xl bg-primary/10">
                    <UploadIcon className="w-8 h-8 text-primary" />
                  </div>

                  <p className="mb-2 font-semibold text-xl">
                    {isDragging
                      ? t("upload.drop.idle")
                      : t("upload.drop.dragging")
                    }
                  </p>

                  <p className="mb-6 text-xs text-muted-foreground">
                    {t("upload.drop.formats")}
                  </p>

                  <label className="relative inline-block cursor-pointer" htmlFor="upload">
                    <input
                      type="file"
                      id="upload"
                      className="absolute invisible w-full h-full opacity-0"
                      accept=".pdf,.jpg,.jpeg,.png,.webp"
                      onChange={handleFileChange}
                    />
                    <span class="inline-flex items-center justify-center bg-blue-50 border border-blue-600 text-blue-600 gap-2 whitespace-nowrap rounded-lg text-sm font-semibold ring-offset-background transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg]:size-4 [&amp;_svg]:shrink-0 text-primary hover:bg-primary hover:text-primary-foreground h-11 px-6 py-2">
                      <UploadIcon className="inline-block w-4 h-4 mr-2" />
                      {t("upload.drop.choose")}
                    </span>
                  </label>

                  <div className="flex justify-center gap-4 mt-6 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <FileText className="w-4 h-4" /> {t("upload.fileTypes.pdf")}
                    </div>
                    <div className="flex items-center gap-1">
                      <Image className="w-4 h-4" /> {t("upload.fileTypes.image")}
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 rounded-2xl bg-success/10">
                    <CheckCircle className="w-8 h-8 text-green-700" />
                  </div>

                  <h3 className="mb-1 font-semibold text-2xl text-green-700">
                    {t("upload.drop.selected")}
                  </h3>
                  <p className="mb-4 text-sm text-neutral-500">
                    {file.name}
                  </p>

                  <button
                    onClick={removeFile}
                    className="inline-flex items-center gap-1 text-lg font-semibold text-blue-600"
                  >
                    <X className="relative top-[3px]" />
                    <span>{t("upload.drop.remove")}</span>
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="mt-3 flex gap-2 items-center">
            <input
              type="checkbox"
              id="checkbox-terms"
              className="w-4 h-4 cursor-pointer relative top-[1px]"
              checked={termsChecked}
              onChange={(e) => setTermsChecked(e.target.checked)}
            />
            <label htmlFor="checkbox-terms" className="cursor-pointer">
              {t('upload.agree')} <Link to="/terms" className="text-blue-600 hover:underline">{t('terms.title')}</Link> {t("upload.uploadAgreement.and")} <Link to="/privacy" className="text-blue-600 hover:underline">{t('privacy.title')}</Link>
            </label>
          </div>

          {/* explore button */}
          <div className="mt-6">
            <Button
              variant="primary"
              size="lg"
              className="w-full font-semibold"
              disabled={!file || uploading}
              loading={uploading}
              onClick={() => {
                if (user) {
                  handleUpload();
                } else {
                  navigate("/login");
                }
              }}
            >
              {user ? t('upload.cta.explain') : t('upload.cta.login')}
              {user && <MoveRight className="inline-block w-5 h-5 ml-2 text-white" />}
            </Button>
          </div>

          <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h3 className="font-semibold text-gray-900 mb-3">{t("upload.nextSteps.title")}</h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">•</span>
                <span>{t("upload.nextSteps.points.0")}</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">•</span>
                <span>{t("upload.nextSteps.points.1")}</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">•</span>
                <span>{t("upload.nextSteps.points.2")}</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">•</span>
                <span>{t("upload.nextSteps.points.3")}</span>
              </li>
            </ul>
          </div>

          <div className="mt-6 text-center text-sm text-gray-500 mb-12">
            <p>
              {t("upload.uploadAgreement.text")}{" "}
              <a className="text-blue-600 hover:underline" href="/terms">
                {t("upload.uploadAgreement.link1")}
              </a>{" "}
              {t("upload.uploadAgreement.and")}{" "}
              <a className="text-blue-600 hover:underline" href="/privacy">
                {t("upload.uploadAgreement.link2")}
              </a>
            </p>
          </div>

          <Card className="border-2 border-blue-200 bg-blue-50">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 p-3 bg-blue-100 rounded-full">
                <AlertCircle className="w-6 h-6 text-blue-600" />
              </div>
              <p>{t("upload.disclaimer")}</p>
            </div>
          </Card>
        </div>
      </section>

      {/* error dialog */}
      {/* <Dialog open={errorDialog} onOpenChange={setErrorDialog}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <div className="flex items-center justify-center w-12 h-12 mx-auto mb-4 rounded-full bg-destructive/10">
              <AlertCircle className="w-6 h-6 text-destructive" />
            </div>
            <DialogTitle className="text-center">
              {t("upload.errors.invalidFileTitle")}
            </DialogTitle>
            <DialogDescription className="text-center">
              {errorMessage}
            </DialogDescription>
          </DialogHeader>

          <Button onClick={() => setErrorDialog(false)} className="w-full">
            {t("errors.retry")}
          </Button>
        </DialogContent>
      </Dialog> */}
    </>
  );
};
