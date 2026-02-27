import { TrendingUp, Award, Users, Target } from 'lucide-react';
import { Achievement } from '../lib/supabase';

interface InsightsSectionProps {
  achievements: Achievement[];
}

export default function InsightsSection({ achievements }: InsightsSectionProps) {
  const totalAchievements = achievements.length;

  const categoryCount = achievements.reduce((acc, a) => {
    acc[a.event_category] = (acc[a.event_category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const topCategory = Object.entries(categoryCount).sort((a, b) => b[1] - a[1])[0];

  const winnerCount = achievements.filter(
    (a) => a.achievement_level === 'Winner'
  ).length;

  const yearCount = achievements.reduce((acc, a) => {
    acc[a.academic_year] = (acc[a.academic_year] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const currentYear = Object.entries(yearCount).sort((a, b) => b[1] - a[1])[0];

  const uniqueStudents = new Set(achievements.map((a) => a.roll_number)).size;

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="flex items-center gap-3 mb-6">
        <TrendingUp className="text-blue-600" size={28} />
        <h2 className="text-2xl font-bold text-gray-900">
          Achievement Intelligence
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 border border-blue-200">
          <div className="flex items-center justify-between mb-2">
            <Award className="text-blue-600" size={24} />
            <span className="text-3xl font-bold text-blue-900">
              {totalAchievements}
            </span>
          </div>
          <p className="text-sm font-semibold text-blue-800">
            Total Achievements
          </p>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 border border-green-200">
          <div className="flex items-center justify-between mb-2">
            <Target className="text-green-600" size={24} />
            <span className="text-3xl font-bold text-green-900">
              {winnerCount}
            </span>
          </div>
          <p className="text-sm font-semibold text-green-800">
            Winners
          </p>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6 border border-purple-200">
          <div className="flex items-center justify-between mb-2">
            <Users className="text-purple-600" size={24} />
            <span className="text-3xl font-bold text-purple-900">
              {uniqueStudents}
            </span>
          </div>
          <p className="text-sm font-semibold text-purple-800">
            Active Students
          </p>
        </div>

        <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-6 border border-orange-200">
          <div className="flex items-center justify-between mb-2">
            <TrendingUp className="text-orange-600" size={24} />
            <span className="text-xl font-bold text-orange-900">
              {topCategory?.[0] || 'N/A'}
            </span>
          </div>
          <p className="text-sm font-semibold text-orange-800">
            Top Category
          </p>
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl p-6 text-white">
        <h3 className="text-lg font-bold mb-3">Key Insights</h3>
        <div className="space-y-2 text-sm">
          {topCategory && (
            <p className="flex items-start gap-2">
              <span className="text-blue-200">•</span>
              <span>
                <strong>{topCategory[0]}</strong> is the department's top-performing area
                with <strong>{topCategory[1]}</strong> achievements (
                {Math.round((topCategory[1] / totalAchievements) * 100)}% of total).
              </span>
            </p>
          )}
          {currentYear && (
            <p className="flex items-start gap-2">
              <span className="text-blue-200">•</span>
              <span>
                Academic year <strong>{currentYear[0]}</strong> has the highest activity
                with <strong>{currentYear[1]}</strong> submissions.
              </span>
            </p>
          )}
          {winnerCount > 0 && (
            <p className="flex items-start gap-2">
              <span className="text-blue-200">•</span>
              <span>
                <strong>{winnerCount}</strong> students have secured winning positions,
                representing <strong>{Math.round((winnerCount / totalAchievements) * 100)}%</strong> of
                all achievements.
              </span>
            </p>
          )}
          {uniqueStudents > 0 && (
            <p className="flex items-start gap-2">
              <span className="text-blue-200">•</span>
              <span>
                On average, each participating student has{' '}
                <strong>{(totalAchievements / uniqueStudents).toFixed(1)}</strong> achievements,
                showing consistent engagement.
              </span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
