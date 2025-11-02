import { useState } from 'react'
import './StudentDashboard.css'

interface Course {
  id: string
  title: string
  speciality: string
  progress: number
  thumbnail: string
  modulesCompleted: number
  totalModules: number
}

interface Stat {
  label: string
  value: string | number
  icon: string
  trend?: string
}

const StudentDashboard = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'courses' | 'progress'>('overview')

  // Mock data - will be replaced with API calls later
  const studentName = 'John Doe'
  const studentEmail = 'john.doe@example.com'
  const mentorName = 'Sarah Johnson'
  
  const courses: Course[] = [
    {
      id: '1',
      title: 'QA Testing Fundamentals',
      speciality: 'QA Testing',
      progress: 65,
      thumbnail: '🧪',
      modulesCompleted: 4,
      totalModules: 6
    },
    {
      id: '2',
      title: 'Fullstack Development Bootcamp',
      speciality: 'Fullstack Developer',
      progress: 30,
      thumbnail: '💻',
      modulesCompleted: 2,
      totalModules: 8
    },
    {
      id: '3',
      title: 'Advanced JavaScript',
      speciality: 'Fullstack Developer',
      progress: 90,
      thumbnail: '📚',
      modulesCompleted: 9,
      totalModules: 10
    }
  ]

  const stats: Stat[] = [
    { label: 'Courses Enrolled', value: courses.length, icon: '📚', trend: '+2' },
    { label: 'Hours Studied', value: '142', icon: '⏱️', trend: '+15h' },
    { label: 'Assignments Completed', value: '23', icon: '✅', trend: '+5' },
    { label: 'Test Score Average', value: '87%', icon: '🎯' },
    { label: 'Current Streak', value: '12 days', icon: '🔥' },
    { label: 'Points Earned', value: '2,450', icon: '⭐', trend: '+120' }
  ]

  const overallProgress = Math.round(
    courses.reduce((sum, course) => sum + course.progress, 0) / courses.length
  )

  return (
    <div className="student-dashboard">
      {/* Header */}
      <header className="dashboard-header">
        <div className="container">
          <div className="header-content">
            <div className="header-left">
              <div className="logo">
                <span className="logo-icon">🎓</span>
                <span className="logo-text">IT Platform</span>
              </div>
            </div>
            <nav className="header-nav">
              <a href="/">Home</a>
              <a href="/dashboard" className="active">Dashboard</a>
              <a href="/courses">Courses</a>
              <a href="/profile">Profile</a>
              <button className="btn btn-outline">Logout</button>
            </nav>
          </div>
        </div>
      </header>

      <div className="dashboard-container">
        <div className="container">
          {/* Welcome Section */}
          <section className="welcome-section">
            <div className="welcome-content">
              <div className="user-info">
                <div className="avatar">
                  <span>{studentName.charAt(0)}</span>
                </div>
                <div className="user-details">
                  <h1 className="welcome-title">
                    Welcome back, <span className="user-name">{studentName}</span>!
                  </h1>
                  <p className="user-email">{studentEmail}</p>
                </div>
              </div>
              <div className="mentor-info">
                <span className="mentor-label">Your Mentor</span>
                <div className="mentor-card">
                  <div className="mentor-avatar">SJ</div>
                  <div className="mentor-details">
                    <div className="mentor-name">{mentorName}</div>
                    <button className="btn-contact">Contact Mentor</button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Stats Grid */}
          <section className="stats-section">
            <div className="stats-grid">
              {stats.map((stat, index) => (
                <div key={index} className="stat-card">
                  <div className="stat-icon">{stat.icon}</div>
                  <div className="stat-content">
                    <div className="stat-value">{stat.value}</div>
                    <div className="stat-label">{stat.label}</div>
                    {stat.trend && (
                      <div className="stat-trend positive">{stat.trend}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Overall Progress */}
          <section className="progress-section">
            <div className="progress-card">
              <div className="progress-header">
                <h2 className="section-title">Overall Progress</h2>
                <span className="progress-percentage">{overallProgress}%</span>
              </div>
              <div className="progress-bar-container">
                <div 
                  className="progress-bar-fill" 
                  style={{ width: `${overallProgress}%` }}
                ></div>
              </div>
              <div className="progress-details">
                <span>You're making great progress! Keep it up! 🎉</span>
              </div>
            </div>
          </section>

          {/* Tabs */}
          <section className="tabs-section">
            <div className="tabs">
              <button
                className={`tab ${activeTab === 'overview' ? 'active' : ''}`}
                onClick={() => setActiveTab('overview')}
              >
                Overview
              </button>
              <button
                className={`tab ${activeTab === 'courses' ? 'active' : ''}`}
                onClick={() => setActiveTab('courses')}
              >
                My Courses ({courses.length})
              </button>
              <button
                className={`tab ${activeTab === 'progress' ? 'active' : ''}`}
                onClick={() => setActiveTab('progress')}
              >
                Progress
              </button>
            </div>
          </section>

          {/* Tab Content */}
          <section className="tab-content-section">
            {activeTab === 'overview' && (
              <div className="overview-content">
                {/* Active Courses */}
                <div className="content-section">
                  <h3 className="content-title">Active Courses</h3>
                  <div className="courses-grid">
                    {courses.slice(0, 2).map((course) => (
                      <div key={course.id} className="course-card">
                        <div className="course-thumbnail">{course.thumbnail}</div>
                        <div className="course-info">
                          <div className="course-speciality">{course.speciality}</div>
                          <h4 className="course-title">{course.title}</h4>
                          <div className="course-progress">
                            <div className="progress-info">
                              <span>Progress: {course.progress}%</span>
                              <span>{course.modulesCompleted}/{course.totalModules} modules</span>
                            </div>
                            <div className="progress-bar-small">
                              <div
                                className="progress-bar-fill-small"
                                style={{ width: `${course.progress}%` }}
                              ></div>
                            </div>
                          </div>
                          <button className="btn btn-primary btn-small">
                            Continue Learning
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recent Activity */}
                <div className="content-section">
                  <h3 className="content-title">Recent Activity</h3>
                  <div className="activity-list">
                    <div className="activity-item">
                      <div className="activity-icon">✅</div>
                      <div className="activity-content">
                        <div className="activity-text">
                          Completed module "Advanced Testing Techniques"
                        </div>
                        <div className="activity-time">2 hours ago</div>
                      </div>
                    </div>
                    <div className="activity-item">
                      <div className="activity-icon">📝</div>
                      <div className="activity-content">
                        <div className="activity-text">
                          Submitted assignment "Test Automation Project"
                        </div>
                        <div className="activity-time">1 day ago</div>
                      </div>
                    </div>
                    <div className="activity-item">
                      <div className="activity-icon">🎯</div>
                      <div className="activity-content">
                        <div className="activity-text">
                          Scored 92% on "JavaScript Fundamentals Test"
                        </div>
                        <div className="activity-time">2 days ago</div>
                      </div>
                    </div>
                    <div className="activity-item">
                      <div className="activity-icon">👨‍🏫</div>
                      <div className="activity-content">
                        <div className="activity-text">
                          Received feedback from mentor on assignment
                        </div>
                        <div className="activity-time">3 days ago</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'courses' && (
              <div className="courses-content">
                <div className="courses-header">
                  <h3 className="content-title">All My Courses</h3>
                  <button className="btn btn-primary">Browse More Courses</button>
                </div>
                <div className="courses-grid-full">
                  {courses.map((course) => (
                    <div key={course.id} className="course-card-large">
                      <div className="course-thumbnail-large">{course.thumbnail}</div>
                      <div className="course-info-large">
                        <div className="course-speciality">{course.speciality}</div>
                        <h4 className="course-title">{course.title}</h4>
                        <div className="course-progress-large">
                          <div className="progress-info">
                            <span>Progress: {course.progress}%</span>
                          </div>
                          <div className="progress-bar-small">
                            <div
                              className="progress-bar-fill-small"
                              style={{ width: `${course.progress}%` }}
                            ></div>
                          </div>
                          <div className="modules-info">
                            {course.modulesCompleted} of {course.totalModules} modules completed
                          </div>
                        </div>
                        <div className="course-actions">
                          <button className="btn btn-primary">Continue</button>
                          <button className="btn btn-outline">View Details</button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'progress' && (
              <div className="progress-content">
                <h3 className="content-title">Detailed Progress</h3>
                <div className="progress-details-list">
                  {courses.map((course) => (
                    <div key={course.id} className="progress-detail-card">
                      <div className="progress-detail-header">
                        <div className="progress-course-info">
                          <span className="course-thumbnail-small">{course.thumbnail}</span>
                          <div>
                            <div className="progress-course-title">{course.title}</div>
                            <div className="progress-course-speciality">{course.speciality}</div>
                          </div>
                        </div>
                        <div className="progress-course-stats">
                          <div className="stat-item-small">
                            <span className="stat-label-small">Progress</span>
                            <span className="stat-value-small">{course.progress}%</span>
                          </div>
                          <div className="stat-item-small">
                            <span className="stat-label-small">Modules</span>
                            <span className="stat-value-small">
                              {course.modulesCompleted}/{course.totalModules}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="progress-bar-container">
                        <div
                          className="progress-bar-fill"
                          style={{ width: `${course.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  )
}

export default StudentDashboard

