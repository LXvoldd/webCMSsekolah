import Badge from '../ui/Badge';
import Button from '../ui/Button';
import { getGenderLabel, getTrackLabel } from '../../lib/utils';
import { Check, X } from 'lucide-react';

export default function PPDBTable({ applicants, onStatusUpdate }) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                No. Pendaftaran
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Nama
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Jalur
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {applicants.map((applicant) => (
              <tr key={applicant.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm font-mono">
                  {applicant.registration_number}
                </td>
                <td className="px-6 py-4">
                  <div>
                    <p className="text-sm font-medium">{applicant.full_name}</p>
                    <p className="text-xs text-gray-500">
                      {getGenderLabel(applicant.gender)} • {applicant.nisn}
                    </p>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm">
                  {getTrackLabel(applicant.track)}
                </td>
                <td className="px-6 py-4">
                  <Badge status={applicant.status} />
                </td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    {applicant.status === 'PENDING' && (
                      <>
                        <Button
                          size="sm"
                          variant="success"
                          onClick={() => onStatusUpdate(applicant.id, 'VERIFIED')}
                        >
                          <Check size={16} className="mr-1" />
                          Verifikasi
                        </Button>
                        <Button
                          size="sm"
                          variant="danger"
                          onClick={() => onStatusUpdate(applicant.id, 'REJECTED')}
                        >
                          <X size={16} className="mr-1" />
                          Tolak
                        </Button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {applicants.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          Tidak ada data pendaftar.
        </div>
      )}
    </div>
  );
}