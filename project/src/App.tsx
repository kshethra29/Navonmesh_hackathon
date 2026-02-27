import { useState } from 'react';
import { GraduationCap, LayoutDashboard, Menu, X } from 'lucide-react';
import StudentForm from './components/StudentForm';
import AdminDashboard from './components/AdminDashboard';

function App() {
  const [view, setView] = useState<'home' | 'student' | 'admin'>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const renderHome = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-blue-900 mb-4">
            NBA Criterion 4
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-2">
            Student Achievement Intelligence
          </p>
          <p className="text-lg text-gray-600">
            & Automated Report Generation System
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <button
            onClick={() => setView('student')}
            className="bg-white hover:bg-blue-50 border-2 border-blue-200 rounded-2xl p-8 text-left transition-all hover:shadow-xl hover:scale-105 group"
          >
            <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mb-4 group-hover:bg-blue-200 transition-colors">
              <GraduationCap className="text-blue-600" size={32} />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Student Portal
            </h2>
            <p className="text-gray-600">
              Submit your achievements, certificates, and accomplishments for NBA
              accreditation.
            </p>
          </button>

          <button
            onClick={() => setView('admin')}
            className="bg-white hover:bg-blue-50 border-2 border-blue-200 rounded-2xl p-8 text-left transition-all hover:shadow-xl hover:scale-105 group"
          >
            <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mb-4 group-hover:bg-blue-200 transition-colors">
              <LayoutDashboard className="text-blue-600" size={32} />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Faculty Dashboard
            </h2>
            <p className="text-gray-600">
              View submissions, analyze data, and generate comprehensive NBA
              criterion reports.
            </p>
          </button>
        </div>

        <div className="mt-12 bg-white rounded-xl p-6 border border-blue-100">
          <h3 className="font-semibold text-gray-900 mb-3">System Features</h3>
          <ul className="grid md:grid-cols-2 gap-3 text-sm text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-blue-600">✓</span>
              <span>Easy achievement submission</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600">✓</span>
              <span>Certificate upload & storage</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600">✓</span>
              <span>Advanced filtering & search</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600">✓</span>
              <span>AI-powered insights</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600">✓</span>
              <span>One-click report generation</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600">✓</span>
              <span>Mobile-friendly interface</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (view) {
      case 'home':
        return renderHome();
      case 'student':
        return (
          <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 py-12 px-4">
            <StudentForm />
          </div>
        );
      case 'admin':
        return (
          <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 py-12 px-4">
            <AdminDashboard />
          </div>
        );
      default:
        return renderHome();
    }
  };

  return (
    <div className="min-h-screen">
      {view !== 'home' && (
        <nav className="bg-white shadow-md sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <button
                onClick={() => setView('home')}
                className="flex items-center gap-2 text-blue-900 font-bold text-xl hover:text-blue-700 transition-colors"
              >
                <GraduationCap size={28} />
                <span className="hidden sm:inline">NBA Criterion 4</span>
              </button>

              <div className="hidden md:flex items-center gap-4">
                <button
                  onClick={() => setView('student')}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    view === 'student'
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  Student Portal
                </button>
                <button
                  onClick={() => setView('admin')}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    view === 'admin'
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  Faculty Dashboard
                </button>
              </div>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden text-gray-700"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden border-t border-gray-200 bg-white">
              <div className="px-4 py-2 space-y-2">
                <button
                  onClick={() => {
                    setView('student');
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full text-left px-4 py-3 rounded-lg font-medium transition-colors ${
                    view === 'student'
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  Student Portal
                </button>
                <button
                  onClick={() => {
                    setView('admin');
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full text-left px-4 py-3 rounded-lg font-medium transition-colors ${
                    view === 'admin'
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  Faculty Dashboard
                </button>
              </div>
            </div>
          )}
        </nav>
      )}

      {renderContent()}
    </div>
  );
}

export default App;
