import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FileCheck, Upload, FileText, Trash2, Eye, LogOut, MoveLeft, Search, } from "lucide-react";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { StatusBadge } from "../components/ui/Badge";
import { LoadingSpinner } from "../components/ui/LoadingSpinner";
import { Modal } from "../components/ui/Modal";
import { formatDate } from "../utils/formatters";
import { useAuth } from "../context/AuthContext";
import { useTranslation } from "react-i18next";

export const DashboardPage = () => {
  const { t } = useTranslation();
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [documents, setDocuments] = useState([]);
  const [filteredDocuments, setFilteredDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState(null);

  const { logout } = useAuth();
  const navigate = useNavigate();

  const fetchDocuments = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login");
        return;
      }

      const res = await fetch("http://localhost:5000/api/form/me", {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      const data = await res.json();
      if (data.success) {
        setDocuments(data.forms);
        setFilteredDocuments(data.forms);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDocuments();
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const handleSearchDocument = (e) => {
    const value = e.target.value.toLowerCase();
    if (value === "") {
      setFilteredDocuments(documents);
      return;
    }

    const filtered = documents.filter((doc) =>
      doc.originalFileName.toLowerCase().includes(value)
    );

    setFilteredDocuments(filtered);
  };

  const openDeleteModal = (id) => {
    setDeleteId(id);
    setDeleteModalOpen(true);
  };

  const handleDeleteDocument = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        navigate("/login");
        return;
      }

      const res = await fetch(`http://localhost:5000/api/form/${deleteId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (!res.ok) {
        throw new Error("Failed to delete document");
      }

      const data = await res.json();
      if (data.success) {
        // remove deleted document from state
        const updatedDocs = documents.filter((doc) => doc._id !== deleteId);
        setDocuments(updatedDocs);
        setFilteredDocuments(updatedDocs);

        // close modal
        setDeleteModalOpen(false);
        setDeleteId(null);
      }
    }
    catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Content */}
      <div className="px-10 py-12 mx-auto max-w-7xl">
        <button
          onClick={() => navigate(-1)}
          className="text-blue-600 font-semibold text-lg flex items-center gap-2"
        >
          <MoveLeft />
          Back
        </button>

        <div className="flex items-center justify-between gap-3 my-8">
          <div>
            <h1 className="mb-3 text-3xl font-bold">{t('dashboard.title')} <span className="text-blue-600">({documents.length})</span></h1>
            <p className="text-gray-600">{t('dashboard.subtitle')}</p>
          </div>

          <Button
            size="sm"
            variant="outline"
            className="px-6 font-semibold bg-primary flex items-center h-10"
            onClick={handleLogout}
          >
            <LogOut className="inline-block w-5 mr-2" />
            <span>{t('dashboard.logout')}</span>
          </Button>
        </div>

        {
          loading && (
            <div className="flex justify-center py-12">
              <LoadingSpinner size="lg" />
            </div>
          )
        }

        {/* if no documents */}
        {
          documents.length < 1 ? (
            <Card className="py-12 text-center">
              <FileText className="w-12 h-12 mx-auto mb-4 text-blue-600" />
              <h2 className="mb-6 text-xl font-semibold">{t('dashboard.empty.title')}</h2>
              <Link to="/upload">
                <Button size="lg">
                  <Upload className="inline-block w-5 h-5 mr-2" />
                  {t('dashboard.uploadNew')}
                </Button>
              </Link>
            </Card>
          ) : (
            <>
              <div className="relative max-w-2xl w-full mx-auto mb-16 mt-10">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500 stroke-1" />
                <input
                  type="text"
                  placeholder={t('dashboard.search')}
                  onChange={handleSearchDocument}
                  className="w-full h-14 outline-none border-2 border-gray-200 rounded-full pr-5 pl-14 focus:border-blue-600"
                />
              </div>
              <div className="grid grid-cols-3 gap-4">
                {
                  filteredDocuments.map(document => (
                    <Card key={document._id}
                      className="bg-white"
                    >
                      <div className="flex items-start justify-between gap-4 mb-4">
                        <div>
                          <h3 className="font-semibold truncate mb-1">{document.originalFileName}</h3>
                          <p className="text-sm text-gray-500">
                            {new Date(document.createdAt).toLocaleDateString("en-GB")}
                          </p>
                          <div className="mt-2 flex items-center gap-2 text-sm font-medium">
                            <span>{t('dashboard.risk')}: <span className="font-semibold">82/100</span></span>
                            <span
                              className={`w-4 h-4 rounded-full inline-block ${document.status === "ai_done"
                                ? "bg-green-600"
                                : document.status === "ai_processing"
                                  ? "bg-yellow-500"
                                  : document.status === "ocr_pending"
                                    ? "bg-blue-500"
                                    : document.status === "failed"
                                      ? "bg-red-600"
                                      : "bg-gray-400"
                                }`}
                            ></span>
                          </div>
                        </div>

                        <div className="relative top-[2px]">
                          {
                            document.status === "ai_done" && (
                              <StatusBadge status={document.status} />
                            )
                          }
                        </div>
                      </div>

                      {/* risk score */}
                      <p className="line-clamp-1 text-gray-600">{document.aiSummary[0]}</p>

                      <div className="flex items-center gap-3 mt-10 justify-end">
                        {document.status === "ai_done" && (
                          <Button
                            size="sm"
                            variant="outline"
                            className="font-semibold"
                            onClick={() => navigate(`/result?id=${document._id}`)}
                          >
                            <Eye className="inline-block w-4 h-4 mr-2" />
                            {t('dashboard.viewResult')}
                          </Button>
                        )}

                        <button
                          onClick={() => openDeleteModal(document._id)}
                          className="p-2 text-red-600 rounded-lg hover:bg-red-50"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </Card>
                  ))
                }
              </div>
            </>
          )
        }
      </div>

      {/* Delete Modal */}
      <Modal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        title="Delete Document"
        size="sm"
      >
        <p className="mb-4">
          Are you sure you want to delete this document?
        </p>
        <div className="flex gap-3">
          <Button fullWidth variant="secondary" onClick={() => setDeleteModalOpen(false)}>
            Cancel
          </Button>
          <Button
            fullWidth
            className="bg-red-600 hover:bg-red-700"
            onClick={handleDeleteDocument}
          >
            Delete
          </Button>
        </div>
      </Modal>
    </div>
  );
};