import { useState, useEffect } from 'react';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import { getAllMessages, markAsRead, deleteMessage } from '../services/contactService';
import { formatDate } from '../lib/utils';
import { 
  Mail, Trash2, MessageSquare, User, Phone, 
  Search, Inbox, MailOpen, Clock, Sparkles,
  Star, ArrowRight, X, CheckCircle2, Send,
  AlertCircle
} from 'lucide-react';

export default function AdminPesan() {
  const [messages, setMessages] = useState([]);
  const [filteredMessages, setFilteredMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => { loadMessages(); }, []);
  useEffect(() => { filterMessages(); }, [messages, searchTerm, statusFilter]);

  async function loadMessages() {
    try {
      const data = await getAllMessages();
      setMessages(data || []);
    } catch (error) {
      console.error('Error loading messages:', error);
    } finally { setLoading(false); }
  }

  function filterMessages() {
    let filtered = messages;
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(m =>
        m.sender_name?.toLowerCase().includes(term) ||
        m.email?.toLowerCase().includes(term) ||
        m.subject?.toLowerCase().includes(term) ||
        m.message?.toLowerCase().includes(term)
      );
    }
    if (statusFilter === 'unread') {
      filtered = filtered.filter(m => !m.is_read);
    } else if (statusFilter === 'read') {
      filtered = filtered.filter(m => m.is_read);
    }
    setFilteredMessages(filtered);
  }

  const handleReadMessage = async (message) => {
    setSelectedMessage(message);
    if (!message.is_read) {
      try {
        await markAsRead(message.id);
        setMessages(messages.map(m => m.id === message.id ? { ...m, is_read: true } : m));
      } catch (error) {
        console.error('Error marking as read:', error);
      }
    }
  };

  const handleDelete = async (id, e) => {
    if (e) e.stopPropagation();
    if (window.confirm('Yakin ingin menghapus pesan ini?')) {
      try {
        await deleteMessage(id);
        if (selectedMessage?.id === id) setSelectedMessage(null);
        await loadMessages();
      } catch (error) {
        console.error('Error deleting message:', error);
      }
    }
  };

  // Stats
  const totalMessages = messages.length;
  const unreadCount = messages.filter(m => !m.is_read).length;
  const readCount = messages.filter(m => m.is_read).length;

  if (loading) {
    return (
      <div className="flex items-center justify-center py-40">
        <div className="text-center">
          <div className="animate-spin rounded-full h-14 w-14 border-3 border-brand-orange/20 border-t-brand-orange mx-auto" />
          <p className="text-brand-dark/40 mt-4 font-light">Memuat pesan...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-heading text-3xl font-semibold text-brand-dark tracking-tight flex items-center gap-3">
            <Inbox className="text-brand-orange" size={32} />
            Pesan <span className="text-brand-orange">Masuk</span>
            {unreadCount > 0 && (
              <span className="bg-brand-red text-white text-sm font-bold px-3 py-1 rounded-full animate-pulse">
                {unreadCount} Baru
              </span>
            )}
          </h1>
          <p className="text-brand-dark/50 mt-1 font-light">{totalMessages} pesan • {unreadCount} belum dibaca</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-brand-dark/5 p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-orange/10 flex items-center justify-center">
              <Inbox size={20} className="text-brand-orange" />
            </div>
            <div>
              <p className="text-2xl font-bold text-brand-dark">{totalMessages}</p>
              <p className="text-xs text-brand-dark/40 uppercase tracking-wider font-medium">Total</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-brand-dark/5 p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-red/10 flex items-center justify-center">
              <Mail size={20} className="text-brand-red" />
            </div>
            <div>
              <p className="text-2xl font-bold text-brand-dark">{unreadCount}</p>
              <p className="text-xs text-brand-dark/40 uppercase tracking-wider font-medium">Belum Dibaca</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-brand-dark/5 p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-green/10 flex items-center justify-center">
              <MailOpen size={20} className="text-brand-green" />
            </div>
            <div>
              <p className="text-2xl font-bold text-brand-dark">{readCount}</p>
              <p className="text-xs text-brand-dark/40 uppercase tracking-wider font-medium">Sudah Dibaca</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-brand-dark/5 p-4 shadow-sm">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-dark/30" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Cari pengirim, subjek, atau isi pesan..."
              className="w-full pl-11 pr-4 py-3 bg-brand-dark/[0.02] border-2 border-transparent rounded-xl focus:border-brand-orange focus:bg-white transition-all outline-none text-sm"
            />
          </div>
          <div className="flex gap-2">
            {[
              { value: 'all', label: 'Semua' },
              { value: 'unread', label: '🔴 Belum Dibaca' },
              { value: 'read', label: '✅ Sudah Dibaca' }
            ].map((s) => (
              <button
                key={s.value}
                onClick={() => setStatusFilter(s.value)}
                className={`px-4 py-2.5 rounded-full text-sm font-medium transition-all ${
                  statusFilter === s.value
                    ? 'bg-brand-orange text-white shadow-lg shadow-brand-orange/20'
                    : 'bg-brand-dark/[0.02] text-brand-dark/60 hover:bg-brand-dark/[0.05] border border-transparent hover:border-brand-dark/10'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Messages List */}
      {filteredMessages.length > 0 ? (
        <div className="bg-white rounded-2xl border border-brand-dark/5 shadow-sm overflow-hidden">
          <div className="divide-y divide-brand-dark/5">
            {filteredMessages.map((message) => (
              <div
                key={message.id}
                onClick={() => handleReadMessage(message)}
                className={`flex items-start gap-4 p-5 cursor-pointer transition-all hover:bg-brand-dark/[0.01] group ${
                  !message.is_read ? 'bg-brand-orange/[0.02] border-l-4 border-l-brand-orange' : ''
                }`}
              >
                {/* Avatar */}
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                  !message.is_read ? 'bg-brand-orange/10 text-brand-orange' : 'bg-brand-dark/5 text-brand-dark/40'
                }`}>
                  <User size={22} />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className={`font-semibold ${!message.is_read ? 'text-brand-dark' : 'text-brand-dark/70'}`}>
                      {message.sender_name}
                    </h3>
                    {!message.is_read && (
                      <span className="w-2 h-2 rounded-full bg-brand-orange animate-pulse shrink-0" />
                    )}
                  </div>
                  <p className={`text-sm font-medium mb-1 ${!message.is_read ? 'text-brand-dark/80' : 'text-brand-dark/50'}`}>
                    {message.subject || 'Tanpa Subjek'}
                  </p>
                  <p className="text-sm text-brand-dark/40 line-clamp-1">{message.message}</p>
                  <div className="flex items-center gap-4 mt-2">
                    <span className="text-xs text-brand-dark/30 flex items-center gap-1">
                      <Mail size={12} /> {message.email}
                    </span>
                    <span className="text-xs text-brand-dark/30 flex items-center gap-1">
                      <Clock size={12} /> {formatDate(message.created_at)}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                  <button
                    onClick={(e) => handleReadMessage(message)}
                    className="w-9 h-9 flex items-center justify-center rounded-xl bg-brand-dark/5 text-brand-dark/40 hover:bg-brand-dark/10 hover:text-brand-dark transition-all"
                    title="Baca"
                  >
                    <ArrowRight size={16} />
                  </button>
                  <button
                    onClick={(e) => handleDelete(message.id, e)}
                    className="w-9 h-9 flex items-center justify-center rounded-xl bg-brand-red/5 text-brand-red/40 hover:bg-brand-red/10 hover:text-brand-red transition-all"
                    title="Hapus"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-brand-dark/5 shadow-sm p-16 text-center">
          <div className="w-20 h-20 rounded-full bg-brand-dark/5 flex items-center justify-center mx-auto mb-6">
            <Inbox size={36} className="text-brand-dark/20" />
          </div>
          <h3 className="text-xl font-semibold text-brand-dark mb-2">
            {searchTerm || statusFilter !== 'all' ? 'Tidak Ada Hasil' : 'Belum Ada Pesan'}
          </h3>
          <p className="text-brand-dark/40">
            {searchTerm || statusFilter !== 'all'
              ? 'Coba ubah filter atau kata kunci pencarian.'
              : 'Pesan dari pengunjung website akan muncul di sini.'}
          </p>
        </div>
      )}

      {/* Detail Modal */}
      {selectedMessage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-brand-dark/50 backdrop-blur-sm" onClick={() => setSelectedMessage(null)} />
          <div className="relative bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="sticky top-0 bg-white border-b border-brand-dark/5 px-8 py-5 rounded-t-3xl flex items-center justify-between z-10">
              <h2 className="font-heading text-xl font-semibold text-brand-dark flex items-center gap-2">
                <MessageSquare size={22} className="text-brand-orange" />
                Detail Pesan
              </h2>
              <button
                onClick={() => setSelectedMessage(null)}
                className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-brand-dark/5 text-brand-dark/40 hover:text-brand-dark transition-all"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-8 space-y-6">
              {/* Sender Info */}
              <div className="flex items-center gap-4 p-5 bg-brand-dark/[0.02] rounded-2xl">
                <div className="w-14 h-14 rounded-2xl bg-brand-orange/10 flex items-center justify-center">
                  <User size={28} className="text-brand-orange" />
                </div>
                <div className="flex-1">
                  <h3 className="font-heading font-semibold text-brand-dark text-lg">{selectedMessage.sender_name}</h3>
                  <div className="flex flex-wrap gap-3 mt-1">
                    <a href={`mailto:${selectedMessage.email}`} className="flex items-center gap-1.5 text-sm text-brand-dark/50 hover:text-brand-orange transition-colors">
                      <Mail size={14} /> {selectedMessage.email}
                    </a>
                    {selectedMessage.phone && (
                      <a href={`tel:${selectedMessage.phone}`} className="flex items-center gap-1.5 text-sm text-brand-dark/50 hover:text-brand-orange transition-colors">
                        <Phone size={14} /> {selectedMessage.phone}
                      </a>
                    )}
                  </div>
                </div>
                <span className="text-xs text-brand-dark/40 flex items-center gap-1">
                  <Clock size={12} /> {formatDate(selectedMessage.created_at)}
                </span>
              </div>

              {/* Subject */}
              <div>
                <p className="text-xs font-bold text-brand-dark/40 uppercase tracking-wider mb-2">Subjek</p>
                <h4 className="font-heading text-lg font-semibold text-brand-dark">
                  {selectedMessage.subject || 'Tanpa Subjek'}
                </h4>
              </div>

              {/* Message */}
              <div>
                <p className="text-xs font-bold text-brand-dark/40 uppercase tracking-wider mb-2">Pesan</p>
                <div className="bg-brand-orange/[0.02] border border-brand-orange/10 rounded-2xl p-6 text-brand-dark/70 leading-relaxed whitespace-pre-wrap">
                  {selectedMessage.message}
                </div>
              </div>

              {/* Actions */}
              <div className="flex justify-between items-center pt-6 border-t border-brand-dark/5">
                <div className="flex items-center gap-2">
                  {selectedMessage.is_read ? (
                    <span className="flex items-center gap-1.5 text-sm text-brand-green">
                      <CheckCircle2 size={16} /> Sudah dibaca
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5 text-sm text-brand-yellow">
                      <AlertCircle size={16} /> Belum dibaca
                    </span>
                  )}
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={(e) => { handleDelete(selectedMessage.id, e); setSelectedMessage(null); }}
                    className="flex items-center gap-2 px-5 py-2.5 bg-brand-red/5 text-brand-red hover:bg-brand-red/10 rounded-full font-medium text-sm transition-all"
                  >
                    <Trash2 size={16} /> Hapus
                  </button>
                  <a
                    href={`mailto:${selectedMessage.email}?subject=Re: ${selectedMessage.subject || ''}`}
                    className="flex items-center gap-2 px-5 py-2.5 bg-brand-orange text-white hover:bg-brand-orange/90 rounded-full font-medium text-sm transition-all shadow-lg shadow-brand-orange/20"
                  >
                    <Send size={16} /> Balas Email
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}