import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ArticleEditor from '../components/admin/ArticleEditor';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import { getAllArticles, createArticle, updateArticle, deleteArticle } from '../services/articleService';
import { getSession } from '../services/authService';
import { formatDate } from '../lib/utils';
import { 
  Plus, Edit, Trash2, Newspaper, Search, Filter, 
  Eye, EyeOff, Calendar, Tag, MoreHorizontal, Sparkles,
  FileText, TrendingUp, Clock
} from 'lucide-react';

export default function AdminBerita() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [articles, setArticles] = useState([]);
  const [filteredArticles, setFilteredArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showEditor, setShowEditor] = useState(false);
  const [editingArticle, setEditingArticle] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [viewMode, setViewMode] = useState('table'); // table or grid

  useEffect(() => { checkAuth(); }, []);

  async function checkAuth() {
    try {
      const session = await getSession();
      if (!session) { navigate('/login'); return; }
      setUser(session.user);
    } catch (error) { navigate('/login'); }
    finally { setAuthLoading(false); }
  }

  useEffect(() => { if (user) loadArticles(); }, [user]);

  useEffect(() => { filterArticles(); }, [articles, searchTerm, categoryFilter, statusFilter]);

  async function loadArticles() {
    try {
      const data = await getAllArticles();
      setArticles(data || []);
    } catch (error) {
      console.error('Error loading articles:', error);
    } finally { setLoading(false); }
  }

  function filterArticles() {
    let filtered = articles;
    if (searchTerm) {
      filtered = filtered.filter(a => 
        a.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        a.slug.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (categoryFilter !== 'all') {
      filtered = filtered.filter(a => a.category === categoryFilter);
    }
    if (statusFilter !== 'all') {
      filtered = filtered.filter(a => a.status === statusFilter);
    }
    setFilteredArticles(filtered);
  }

  const handleCreate = async (articleData) => {
    try { await createArticle(articleData); await loadArticles(); setShowEditor(false); } 
    catch (error) { console.error('Error creating article:', error); }
  };

  const handleUpdate = async (articleData) => {
    try { await updateArticle(editingArticle.id, articleData); await loadArticles(); setShowEditor(false); setEditingArticle(null); } 
    catch (error) { console.error('Error updating article:', error); }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Yakin ingin menghapus artikel ini?')) {
      try { await deleteArticle(id); await loadArticles(); } 
      catch (error) { console.error('Error deleting article:', error); }
    }
  };

  const handleToggleStatus = async (article) => {
    const newStatus = article.status === 'PUBLISHED' ? 'DRAFT' : 'PUBLISHED';
    try { await updateArticle(article.id, { status: newStatus }); await loadArticles(); } 
    catch (error) { console.error('Error toggling status:', error); }
  };

  const openEditor = (article = null) => {
    setEditingArticle(article);
    setShowEditor(true);
  };

  // Stats
  const publishedCount = articles.filter(a => a.status === 'PUBLISHED').length;
  const draftCount = articles.filter(a => a.status === 'DRAFT').length;

  if (authLoading || loading) {
    return (
      <div className="flex items-center justify-center py-40">
        <div className="text-center">
          <div className="animate-spin rounded-full h-14 w-14 border-3 border-brand-orange/20 border-t-brand-orange mx-auto" />
          <p className="text-brand-dark/40 mt-4 font-light">Memuat artikel...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-heading text-3xl font-semibold text-brand-dark tracking-tight">
            Kelola <span className="text-brand-orange">Berita</span>
          </h1>
          <p className="text-brand-dark/50 mt-1 font-light">
            {articles.length} artikel • {publishedCount} published • {draftCount} draft
          </p>
        </div>
        <Button onClick={() => openEditor()}>
          <Plus size={20} className="mr-2" />
          Tambah Berita
        </Button>
      </div>

      {/* Stats Mini */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-brand-dark/5 p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-orange/10 flex items-center justify-center">
              <FileText size={20} className="text-brand-orange" />
            </div>
            <div>
              <p className="text-2xl font-bold text-brand-dark">{articles.length}</p>
              <p className="text-xs text-brand-dark/40">Total Artikel</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-brand-dark/5 p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-green/10 flex items-center justify-center">
              <Eye size={20} className="text-brand-green" />
            </div>
            <div>
              <p className="text-2xl font-bold text-brand-dark">{publishedCount}</p>
              <p className="text-xs text-brand-dark/40">Published</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-brand-dark/5 p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-yellow/10 flex items-center justify-center">
              <Clock size={20} className="text-brand-yellow" />
            </div>
            <div>
              <p className="text-2xl font-bold text-brand-dark">{draftCount}</p>
              <p className="text-xs text-brand-dark/40">Draft</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-brand-dark/5 p-4 shadow-sm">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-dark/30" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Cari judul atau slug artikel..."
              className="w-full pl-11 pr-4 py-3 bg-brand-dark/[0.02] border-2 border-transparent rounded-xl focus:border-brand-orange focus:bg-white transition-all outline-none text-sm"
            />
          </div>

          {/* Category Filter */}
          <div className="flex gap-2 flex-wrap">
            {[
              { value: 'all', label: 'Semua Kategori' },
              { value: 'BERITA', label: 'Berita' },
              { value: 'PENGUMUMAN', label: 'Pengumuman' },
              { value: 'PRESTASI', label: 'Prestasi' }
            ].map((cat) => (
              <button
                key={cat.value}
                onClick={() => setCategoryFilter(cat.value)}
                className={`px-4 py-2.5 rounded-full text-sm font-medium transition-all ${
                  categoryFilter === cat.value
                    ? 'bg-brand-orange text-white shadow-lg shadow-brand-orange/20'
                    : 'bg-brand-dark/[0.02] text-brand-dark/60 hover:bg-brand-dark/[0.05] border border-transparent hover:border-brand-dark/10'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2.5 bg-brand-dark/[0.02] border-2 border-transparent rounded-xl focus:border-brand-orange outline-none text-sm text-brand-dark/70"
          >
            <option value="all">Semua Status</option>
            <option value="PUBLISHED">Published</option>
            <option value="DRAFT">Draft</option>
          </select>

          {/* View Toggle */}
          <div className="flex bg-brand-dark/[0.02] rounded-xl p-1">
            <button
              onClick={() => setViewMode('table')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                viewMode === 'table' ? 'bg-white text-brand-dark shadow-sm' : 'text-brand-dark/40'
              }`}
            >
              📋 List
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                viewMode === 'grid' ? 'bg-white text-brand-dark shadow-sm' : 'text-brand-dark/40'
              }`}
            >
              🎴 Grid
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      {filteredArticles.length > 0 ? (
        viewMode === 'table' ? (
          /* Table View */
          <div className="bg-white rounded-2xl border border-brand-dark/5 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-brand-dark/[0.02] border-b border-brand-dark/5 text-brand-dark/40 text-xs font-bold uppercase tracking-wider">
                    <th className="py-4 px-6">Artikel</th>
                    <th className="py-4 px-6">Kategori</th>
                    <th className="py-4 px-6">Status</th>
                    <th className="py-4 px-6">Tanggal</th>
                    <th className="py-4 px-6 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-dark/5">
                  {filteredArticles.map((article) => (
                    <tr key={article.id} className="hover:bg-brand-dark/[0.01] transition-colors group">
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-4">
                          {article.cover_image_url ? (
                            <img src={article.cover_image_url} alt="" className="w-12 h-12 rounded-xl object-cover shrink-0" />
                          ) : (
                            <div className="w-12 h-12 rounded-xl bg-brand-dark/5 flex items-center justify-center shrink-0">
                              <Newspaper size={20} className="text-brand-dark/30" />
                            </div>
                          )}
                          <div className="min-w-0">
                            <p className="font-semibold text-brand-dark truncate">{article.title}</p>
                            <p className="text-xs text-brand-dark/40 truncate mt-0.5">/{article.slug}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium ${
                          article.category === 'BERITA' ? 'bg-blue-50 text-blue-600' :
                          article.category === 'PENGUMUMAN' ? 'bg-purple-50 text-purple-600' :
                          'bg-amber-50 text-amber-600'
                        }`}>
                          <Tag size={12} />
                          {article.category === 'BERITA' ? 'Berita' : 
                           article.category === 'PENGUMUMAN' ? 'Pengumuman' : 'Prestasi'}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <button
                          onClick={() => handleToggleStatus(article)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                            article.status === 'PUBLISHED'
                              ? 'bg-brand-green/10 text-brand-green hover:bg-brand-green/20'
                              : 'bg-brand-yellow/10 text-brand-yellow hover:bg-brand-yellow/20'
                          }`}
                          title="Klik untuk toggle status"
                        >
                          {article.status === 'PUBLISHED' ? <Eye size={12} /> : <EyeOff size={12} />}
                          {article.status === 'PUBLISHED' ? 'Published' : 'Draft'}
                        </button>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-2 text-sm text-brand-dark/50">
                          <Calendar size={14} />
                          {formatDate(article.published_at || article.created_at)}
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex justify-end gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button onClick={() => handleToggleStatus(article)}
                            className={`w-9 h-9 flex items-center justify-center rounded-xl transition-all ${
                              article.status === 'PUBLISHED'
                                ? 'bg-brand-yellow/5 text-brand-yellow hover:bg-brand-yellow/10'
                                : 'bg-brand-green/5 text-brand-green hover:bg-brand-green/10'
                            }`}
                            title={article.status === 'PUBLISHED' ? 'Unpublish' : 'Publish'}>
                            {article.status === 'PUBLISHED' ? <EyeOff size={16} /> : <Eye size={16} />}
                          </button>
                          <button onClick={() => openEditor(article)}
                            className="w-9 h-9 flex items-center justify-center rounded-xl bg-brand-dark/5 text-brand-dark/50 hover:bg-brand-dark/10 hover:text-brand-dark transition-all">
                            <Edit size={16} />
                          </button>
                          <button onClick={() => handleDelete(article.id)}
                            className="w-9 h-9 flex items-center justify-center rounded-xl bg-brand-red/5 text-brand-red/50 hover:bg-brand-red/10 hover:text-brand-red transition-all">
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          /* Grid View */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredArticles.map((article) => (
              <div key={article.id} className="bg-white rounded-2xl border border-brand-dark/5 shadow-sm overflow-hidden hover:shadow-md transition-all group">
                <div className="h-40 bg-gradient-to-br from-brand-dark/5 to-brand-dark/[0.02] relative overflow-hidden">
                  {article.cover_image_url ? (
                    <img src={article.cover_image_url} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <Newspaper size={48} className="absolute inset-0 m-auto text-brand-dark/10" />
                  )}
                  <div className="absolute top-3 left-3 flex gap-2">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                      article.category === 'BERITA' ? 'bg-white/90 text-blue-600' :
                      article.category === 'PENGUMUMAN' ? 'bg-white/90 text-purple-600' :
                      'bg-white/90 text-amber-600'
                    }`}>
                      {article.category === 'BERITA' ? 'Berita' : 
                       article.category === 'PENGUMUMAN' ? 'Pengumuman' : 'Prestasi'}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                      article.status === 'PUBLISHED' ? 'bg-brand-green/90 text-white' : 'bg-brand-yellow/90 text-white'
                    }`}>
                      {article.status === 'PUBLISHED' ? 'Published' : 'Draft'}
                    </span>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-brand-dark line-clamp-2 mb-2">{article.title}</h3>
                  <p className="text-xs text-brand-dark/40 mb-4 flex items-center gap-1.5">
                    <Calendar size={12} />
                    {formatDate(article.published_at || article.created_at)}
                  </p>
                  <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => handleToggleStatus(article)}
                      className="flex-1 py-2 rounded-xl text-xs font-medium bg-brand-dark/5 text-brand-dark/60 hover:bg-brand-dark/10 transition-all">
                      {article.status === 'PUBLISHED' ? 'Unpublish' : 'Publish'}
                    </button>
                    <button onClick={() => openEditor(article)}
                      className="py-2 px-3 rounded-xl text-xs font-medium bg-brand-dark/5 text-brand-dark/60 hover:bg-brand-dark/10 transition-all">
                      <Edit size={14} />
                    </button>
                    <button onClick={() => handleDelete(article.id)}
                      className="py-2 px-3 rounded-xl text-xs font-medium bg-brand-red/5 text-brand-red/60 hover:bg-brand-red/10 transition-all">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )
      ) : (
        <div className="bg-white rounded-2xl border border-brand-dark/5 shadow-sm p-16 text-center">
          <div className="w-20 h-20 rounded-full bg-brand-dark/5 flex items-center justify-center mx-auto mb-6">
            <Newspaper size={36} className="text-brand-dark/20" />
          </div>
          <h3 className="text-xl font-semibold text-brand-dark mb-2">Belum Ada Artikel</h3>
          <p className="text-brand-dark/40 mb-6 max-w-md mx-auto">
            Klik tombol "Tambah Berita" untuk membuat artikel pertama Anda.
          </p>
          <Button onClick={() => openEditor()}>
            <Plus size={20} className="mr-2" />
            Tambah Berita Pertama
          </Button>
        </div>
      )}

      {/* Editor Modal */}
      <Modal
        isOpen={showEditor}
        onClose={() => { setShowEditor(false); setEditingArticle(null); }}
        title={editingArticle ? 'Edit Artikel' : 'Tambah Artikel Baru'}
      >
        <ArticleEditor
          article={editingArticle}
          onSave={editingArticle ? handleUpdate : handleCreate}
          onCancel={() => { setShowEditor(false); setEditingArticle(null); }}
        />
      </Modal>
    </div>
  );
}