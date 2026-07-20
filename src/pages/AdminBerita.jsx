import { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import AdminSidebar from '../components/layout/AdminSidebar';
import ArticleEditor from '../components/admin/ArticleEditor';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import Badge from '../components/ui/Badge';
import { getAllArticles, createArticle, updateArticle, deleteArticle } from '../services/articleService';
import { formatDate } from '../lib/utils';
import { Plus, Edit, Trash2 } from 'lucide-react';

export default function AdminBerita() {
  const { user, loading: authLoading, requireAuth } = useAuth();
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showEditor, setShowEditor] = useState(false);
  const [editingArticle, setEditingArticle] = useState(null);

  useEffect(() => {
    requireAuth();
  }, [user, authLoading]);

  useEffect(() => {
    if (user) {
      loadArticles();
    }
  }, [user]);

  async function loadArticles() {
    try {
      const data = await getAllArticles();
      setArticles(data);
    } catch (error) {
      console.error('Error loading articles:', error);
    } finally {
      setLoading(false);
    }
  }

  const handleCreate = async (articleData) => {
    try {
      await createArticle(articleData);
      await loadArticles();
      setShowEditor(false);
    } catch (error) {
      console.error('Error creating article:', error);
    }
  };

  const handleUpdate = async (articleData) => {
    try {
      await updateArticle(editingArticle.id, articleData);
      await loadArticles();
      setShowEditor(false);
      setEditingArticle(null);
    } catch (error) {
      console.error('Error updating article:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Yakin ingin menghapus artikel ini?')) {
      try {
        await deleteArticle(id);
        await loadArticles();
      } catch (error) {
        console.error('Error deleting article:', error);
      }
    }
  };

  const openEditor = (article = null) => {
    setEditingArticle(article);
    setShowEditor(true);
  };

  if (authLoading || loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="flex min-h-screen bg-gray-100">
      <AdminSidebar />
      
      <div className="flex-1 p-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold">Kelola Berita</h1>
          <Button onClick={() => openEditor()}>
            <Plus size={20} className="mr-2" />
            Tambah Berita
          </Button>
        </div>

        {/* Articles Table */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Judul
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Kategori
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Tanggal
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {articles.map((article) => (
                  <tr key={article.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <p className="text-sm font-medium">{article.title}</p>
                      <p className="text-xs text-gray-500">{article.slug}</p>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      {article.category}
                    </td>
                    <td className="px-6 py-4">
                      <Badge status={article.status} />
                    </td>
                    <td className="px-6 py-4 text-sm">
                      {formatDate(article.created_at)}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() => openEditor(article)}
                        >
                          <Edit size={16} />
                        </Button>
                        <Button
                          size="sm"
                          variant="danger"
                          onClick={() => handleDelete(article.id)}
                        >
                          <Trash2 size={16} />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {articles.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              Belum ada artikel. Klik "Tambah Berita" untuk membuat artikel baru.
            </div>
          )}
        </div>
      </div>

      {/* Article Editor Modal */}
      <Modal
        isOpen={showEditor}
        onClose={() => {
          setShowEditor(false);
          setEditingArticle(null);
        }}
        title={editingArticle ? 'Edit Artikel' : 'Tambah Artikel Baru'}
      >
        <ArticleEditor
          article={editingArticle}
          onSave={editingArticle ? handleUpdate : handleCreate}
          onCancel={() => {
            setShowEditor(false);
            setEditingArticle(null);
          }}
        />
      </Modal>
    </div>
  );
}