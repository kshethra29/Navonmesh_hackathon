import { useState } from 'react';
import { Upload, Send, CheckCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function StudentForm() {
  const [formData, setFormData] = useState({
    student_name: '',
    roll_number: '',
    academic_year: '',
    event_category: '',
    event_name: '',
    achievement_level: '',
  });
  const [certificateFile, setCertificateFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const academicYears = ['2023-24', '2024-25', '2025-26', '2026-27'];
  const eventCategories = [
    'Hackathon',
    'Workshop',
    'Internship',
    'Paper Publication',
    'Certification',
    'Competition',
    'Project',
  ];
  const achievementLevels = ['Winner', 'Runner-up', 'Participant', 'Presenter'];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      let certificateUrl = null;

      if (certificateFile) {
        const fileExt = certificateFile.name.split('.').pop();
        const fileName = `${Date.now()}_${Math.random().toString(36).substring(7)}.${fileExt}`;
        const { error: uploadError } = await supabase.storage
          .from('certificates')
          .upload(fileName, certificateFile);

        if (uploadError) throw uploadError;

        const { data: { publicUrl } } = supabase.storage
          .from('certificates')
          .getPublicUrl(fileName);

        certificateUrl = publicUrl;
      }

      const { error: insertError } = await supabase
        .from('achievements')
        .insert([{ ...formData, certificate_url: certificateUrl }]);

      if (insertError) throw insertError;

      setSuccess(true);
      setFormData({
        student_name: '',
        roll_number: '',
        academic_year: '',
        event_category: '',
        event_name: '',
        achievement_level: '',
      });
      setCertificateFile(null);

      setTimeout(() => setSuccess(false), 5000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to submit achievement');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-lg p-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-blue-900 mb-2">
          Submit Your Achievement
        </h2>
        <p className="text-gray-600">
          Share your academic accomplishments for NBA Criterion 4
        </p>
      </div>

      {success && (
        <div className="mb-6 bg-green-50 border border-green-200 rounded-lg p-4 flex items-center gap-3">
          <CheckCircle className="text-green-600" size={24} />
          <p className="text-green-800 font-medium">
            Achievement submitted successfully!
          </p>
        </div>
      )}

      {error && (
        <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-800">{error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Student Name *
          </label>
          <input
            type="text"
            required
            value={formData.student_name}
            onChange={(e) =>
              setFormData({ ...formData, student_name: e.target.value })
            }
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Enter your full name"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Roll Number *
          </label>
          <input
            type="text"
            required
            value={formData.roll_number}
            onChange={(e) =>
              setFormData({ ...formData, roll_number: e.target.value })
            }
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Enter your roll number"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Academic Year *
            </label>
            <select
              required
              value={formData.academic_year}
              onChange={(e) =>
                setFormData({ ...formData, academic_year: e.target.value })
              }
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Select year</option>
              {academicYears.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Event Category *
            </label>
            <select
              required
              value={formData.event_category}
              onChange={(e) =>
                setFormData({ ...formData, event_category: e.target.value })
              }
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Select category</option>
              {eventCategories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Event Name *
          </label>
          <input
            type="text"
            required
            value={formData.event_name}
            onChange={(e) =>
              setFormData({ ...formData, event_name: e.target.value })
            }
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="e.g., Smart India Hackathon 2024"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Achievement Level *
          </label>
          <select
            required
            value={formData.achievement_level}
            onChange={(e) =>
              setFormData({ ...formData, achievement_level: e.target.value })
            }
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Select level</option>
            {achievementLevels.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Certificate Upload
          </label>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-500 transition-colors">
            <Upload className="mx-auto text-gray-400 mb-2" size={32} />
            <input
              type="file"
              accept="image/*,.pdf"
              onChange={(e) =>
                setCertificateFile(e.target.files?.[0] || null)
              }
              className="hidden"
              id="certificate-upload"
            />
            <label
              htmlFor="certificate-upload"
              className="cursor-pointer text-blue-600 hover:text-blue-700 font-medium"
            >
              Click to upload certificate
            </label>
            {certificateFile && (
              <p className="mt-2 text-sm text-green-600">
                {certificateFile.name}
              </p>
            )}
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            'Submitting...'
          ) : (
            <>
              <Send size={20} />
              Submit Achievement
            </>
          )}
        </button>
      </form>
    </div>
  );
}
