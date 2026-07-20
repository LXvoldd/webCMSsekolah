export function formatDate(dateString) {
  const options = { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  };
  return new Date(dateString).toLocaleDateString('id-ID', options);
}

export function getStatusBadge(status) {
  const badges = {
    'PENDING': 'bg-yellow-100 text-yellow-800',
    'VERIFIED': 'bg-green-100 text-green-800',
    'REJECTED': 'bg-red-100 text-red-800',
    'DRAFT': 'bg-gray-100 text-gray-800',
    'PUBLISHED': 'bg-blue-100 text-blue-800'
  };
  return badges[status] || 'bg-gray-100 text-gray-800';
}

export function getGenderLabel(gender) {
  return gender === 'L' ? 'Laki-laki' : 'Perempuan';
}

export function getTrackLabel(track) {
  const tracks = {
    'PRESTASI': 'Jalur Prestasi',
    'ZONASI': 'Jalur Zonasi',
    'AFIRMASI': 'Jalur Afirmasi'
  };
  return tracks[track] || track;
}