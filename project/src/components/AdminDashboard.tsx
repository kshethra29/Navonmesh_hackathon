import { useState, useEffect } from 'react';
import { Search, Download, Filter, Eye, TrendingUp } from 'lucide-react';
import { supabase, Achievement } from '../lib/supabase';
import InsightsSection from './InsightsSection';

export default function AdminDashboard() {
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [filteredAchievements, setFilteredAchievements] = useState<Achievement[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedYear, setSelectedYear] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [viewCertificate, setViewCertificate] = useState<string | null>(null);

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

  useEffect(() => {
    fetchAchievements();
  }, []);

  useEffect(() => {
    filterAchievements();
  }, [achievements, searchTerm, selectedYear, selectedCategory]);

  const fetchAchievements = async () => {
    try {
      const { data, error } = await supabase
        .from('achievements')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setAchievements(data || []);
    } catch (err) {
      console.error('Error fetching achievements:', err);
    } finally {
      setLoading(false);
    }
  };

  const filterAchievements = () => {
    let filtered = [...achievements];

    if (searchTerm) {
      filtered = filtered.filter(
        (a) =>
          a.student_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          a.roll_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
          a.event_name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedYear !== 'all') {
      filtered = filtered.filter((a) => a.academic_year === selectedYear);
    }

    if (selectedCategory !== 'all') {
      filtered = filtered.filter((a) => a.event_category === selectedCategory);
    }

    setFilteredAchievements(filtered);
  };

  const exportToCSV = () => {
    const headers = [
      'Student Name',
      'Roll Number',
      'Academic Year',
      'Event Category',
      'Event Name',
      'Achievement Level',
      'Submission Date',
    ];

    const rows = filteredAchievements.map((a) => [
      a.student_name,
      a.roll_number,
      a.academic_year,
      a.event_category,
      a.event_name,
      a.achievement_level,
      new Date(a.created_at).toLocaleDateString(),
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map((row) => row.map((cell) => `"${cell}"`).join(',')),
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `NBA_Criterion4_Report_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl text-gray-600">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-8 text-white">
        <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
        <p className="text-blue-100">
          NBA Criterion 4: Student Achievement Intelligence
        </p>
      </div>

      <InsightsSection achievements={filteredAchievements} />

      <div className="bg-white rounded-2xl shadow-lg p-6">
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search by name, roll number, or event..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div className="flex gap-3">
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Years</option>
              {academicYears.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Categories</option>
              {eventCategories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => {
                setSelectedYear('all');
                setSelectedCategory('all');
                setSearchTerm('');
              }}
              className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
            >
              <Filter size={16} />
              Clear Filters
            </button>
          </div>
          <button
            onClick={exportToCSV}
            className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors flex items-center gap-2"
          >
            <Download size={20} />
            Generate NBA Report
          </button>
        </div>

        <div className="text-sm text-gray-600 mb-4">
          Showing {filteredAchievements.length} of {achievements.length} achievements
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b-2 border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Student
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Roll No
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Year
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Category
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Event
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Level
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Certificate
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredAchievements.map((achievement) => (
                <tr key={achievement.id} className="hover:bg-gray-50">
                  <td className="px-4 py-4 text-sm font-medium text-gray-900">
                    {achievement.student_name}
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-600">
                    {achievement.roll_number}
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-600">
                    {achievement.academic_year}
                  </td>
                  <td className="px-4 py-4 text-sm">
                    <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                      {achievement.event_category}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-600">
                    {achievement.event_name}
                  </td>
                  <td className="px-4 py-4 text-sm">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        achievement.achievement_level === 'Winner'
                          ? 'bg-green-100 text-green-800'
                          : achievement.achievement_level === 'Runner-up'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {achievement.achievement_level}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-600">
                    {new Date(achievement.created_at).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-4 text-sm">
                    {achievement.certificate_url ? (
                      <button
                        onClick={() => setViewCertificate(achievement.certificate_url)}
                        className="text-blue-600 hover:text-blue-800 flex items-center gap-1"
                      >
                        <Eye size={16} />
                        View
                      </button>
                    ) : (
                      <span className="text-gray-400">N/A</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredAchievements.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              No achievements found matching your filters.
            </div>
          )}
        </div>
      </div>

      {viewCertificate && (
        <div
          className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
          onClick={() => setViewCertificate(null)}
        >
          <div className="max-w-4xl max-h-[90vh] overflow-auto bg-white rounded-lg p-4">
            <img
              src={viewCertificate}
              alt="Certificate"
              className="w-full h-auto"
            />
          </div>
        </div>
      )}
    </div>
  );
}
