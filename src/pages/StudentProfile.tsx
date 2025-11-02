import { useState } from 'react'
import './StudentProfile.css'

interface Course {
  id: string
  title: string
  speciality: string
  progress: number
  modulesCompleted: number
  totalModules: number
  thumbnail: string
}

interface Statistic {
  label: string
  value: string | number
  icon: string
}

const StudentProfile = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'courses' | 'progress' | 'settings'>('overview')

  // Mock data - will be replaced with API calls later
  const studentName = 'John Doe'
  const studentEmail = 'john.doe@example.com'
  const mentorName = 'Jane Smith'
  const currentSpeciality = 'QA Testing'
  const joinDate = 'January 2024'

  const courses: Course[] = [
    {
      id: '1',
      title: 'Introduction to QA Testing',
      speciality: 'QA Testing',
      progress: 75,
      modulesCompleted: 3,
      totalModules: 4,
      thumbnail: 'QA'
    },
    {
      id: '2',
      title: 'Automated Testing with Selenium',
      speciality: 'QA Testing',
      progress: 45,
      modulesCompleted: 2,
      totalModules: 5,
      thumbnail: 'AT'
    },
    {
      id: '3',
      title: 'JavaScript Fundamentals',
      speciality: 'Fullstack Developer',
      progress: 90,
      modulesCompleted: 9,
      totalModules: 10,
      thumbnail: 'JS'
    }
  ]

  const statistics: Statistic[] = [
    { label: 'Total Courses', value: courses.length, icon: '' },
    { label: 'Avg. Progress', value: `${Math.round(courses.reduce((acc, c) => acc + c.progress, 0) / courses.length)}%`, icon: '' },
    { label: 'Modules Completed', value: courses.reduce((acc, c) => acc + c.modulesCompleted, 0), icon: '' },
    { label: 'Study Streak', value: '12 days', icon: '' }
  ]

  const recentActivity = [
    { type: 'lesson', title: 'Completed: API Testing Basics', time: '2 hours ago', icon: '•' },
    { type: 'test', title: 'Passed: QA Fundamentals Quiz', time: '1 day ago', icon: '•' },
    { type: 'assignment', title: 'Submitted: Project Assignment #3', time: '2 days ago', icon: '•' },
    { type: 'webinar', title: 'Attended: Testing Strategies Webinar', time: '3 days ago', icon: '•' }
  ]

  return (
    <div className="student-profile">
      {/* Header */}
      <header className="profile-header">
        <div className="container">
          <nav className="navbar">
            <div className="logo">
              <span className="logo-text">IT Platform</span>
            </div>
            <div className="nav-links">
              <a href="/">Home</a>
              <a href="/courses">Courses</a>
              <a href="/webinars">Webinars</a>
              <button className="btn btn-primary">Logout</button>
            </div>
          </nav>
        </div>
      </header>

      <div className="profile-container">
        <div className="container">
          {/* Profile Header Section */}
          <section className="profile-info">
            <div className="profile-avatar">
              <div className="avatar-circle">
                {studentName.split(' ').map(n => n[0]).join('')}
              </div>
              <button className="edit-avatar-btn" title="Edit Profile Picture">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M11.333 2.00001C11.5084 1.82449 11.7163 1.68507 11.945 1.58975C12.1737 1.49443 12.4188 1.44519 12.6663 1.44519C12.9139 1.44519 13.159 1.49443 13.3877 1.58975C13.6164 1.68507 13.8243 1.82449 13.9997 2.00001C14.1752 2.17553 14.3146 2.38346 14.41 2.61213C14.5053 2.8408 14.5545 3.08593 14.5545 3.33346C14.5545 3.58099 14.5053 3.82612 14.41 4.05479C14.3146 4.28346 14.1752 4.49139 13.9997 4.66691L5.33301 13.3336L1.33301 14.6669L2.66634 10.6669L11.333 2.00001Z" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
            <div className="profile-details">
              <h1 className="profile-name">{studentName}</h1>
              <p className="profile-email">{studentEmail}</p>
              <div className="profile-meta">
                <div className="meta-item">
                  <span className="meta-label">Speciality:</span>
                  <span className="meta-value">{currentSpeciality}</span>
                </div>
                <div className="meta-item">
                  <span className="meta-label">Mentor:</span>
                  <span className="meta-value">{mentorName}</span>
                </div>
                <div className="meta-item">
                  <span className="meta-label">Member since:</span>
                  <span className="meta-value">{joinDate}</span>
                </div>
              </div>
            </div>
            <div className="profile-actions">
              <button className="btn btn-primary">Edit Profile</button>
              <button className="btn btn-outline">View Billing</button>
            </div>
          </section>

          {/* Statistics Cards */}
          <section className="statistics-section">
            {statistics.map((stat, index) => (
              <div key={index} className="stat-card">
                <div className="stat-icon">{stat.icon}</div>
                <div className="stat-content">
                  <div className="stat-value">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              </div>
            ))}
          </section>

          {/* Tabs Navigation */}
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
                My Courses
              </button>
              <button
                className={`tab ${activeTab === 'progress' ? 'active' : ''}`}
                onClick={() => setActiveTab('progress')}
              >
                Progress
              </button>
              <button
                className={`tab ${activeTab === 'settings' ? 'active' : ''}`}
                onClick={() => setActiveTab('settings')}
              >
                Settings
              </button>
            </div>
          </section>

          {/* Tab Content */}
          <section className="tab-content">
            {activeTab === 'overview' && (
              <div className="overview-content">
                <div className="content-grid">
                  {/* Recent Activity */}
                  <div className="content-card">
                    <h2 className="card-title">Recent Activity</h2>
                    <div className="activity-list">
                      {recentActivity.map((activity, index) => (
                        <div key={index} className="activity-item">
                          <div className="activity-icon">{activity.icon}</div>
                          <div className="activity-content">
                            <div className="activity-title">{activity.title}</div>
                            <div className="activity-time">{activity.time}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <button className="btn btn-outline btn-full">View All Activity</button>
                  </div>

                  {/* Quick Stats */}
                  <div className="content-card">
                    <h2 className="card-title">Quick Stats</h2>
                    <div className="quick-stats">
                      <div className="quick-stat">
                        <div className="quick-stat-value">{courses.reduce((acc, c) => acc + c.modulesCompleted, 0)}</div>
                        <div className="quick-stat-label">Modules Completed</div>
                      </div>
                      <div className="quick-stat">
                        <div className="quick-stat-value">{courses.filter(c => c.progress === 100).length}</div>
                        <div className="quick-stat-label">Courses Finished</div>
                      </div>
                      <div className="quick-stat">
                        <div className="quick-stat-value">24</div>
                        <div className="quick-stat-label">Hours This Week</div>
                      </div>
                      <div className="quick-stat">
                        <div className="quick-stat-value">85%</div>
                        <div className="quick-stat-label">Avg. Test Score</div>
                      </div>
                    </div>
                  </div>

                  {/* Mentor Section */}
                  <div className="content-card mentor-card">
                    <h2 className="card-title">Your Mentor</h2>
                    <div className="mentor-info">
                      <div className="mentor-avatar">JS</div>
                      <div className="mentor-details">
                        <div className="mentor-name">{mentorName}</div>
                        <div className="mentor-bio">Senior QA Engineer with 10+ years of experience</div>
                        <div className="mentor-rating">
                          <span className="stars">⭐⭐⭐⭐⭐</span>
                          <span className="rating-text">5.0 (24 reviews)</span>
                        </div>
                      </div>
                    </div>
                    <div className="mentor-actions">
                      <button className="btn btn-primary btn-small">Send Message</button>
                      <button className="btn btn-outline btn-small">View Profile</button>
                    </div>
                  </div>

                  {/* Upcoming Events */}
                  <div className="content-card">
                    <h2 className="card-title">Upcoming Events</h2>
                    <div className="events-list">
                      <div className="event-item">
                        <div className="event-date">
                          <div className="event-day">15</div>
                          <div className="event-month">Mar</div>
                        </div>
                        <div className="event-content">
                          <div className="event-title">QA Testing Webinar</div>
                          <div className="event-time">2:00 PM - 3:30 PM</div>
                        </div>
                      </div>
                      <div className="event-item">
                        <div className="event-date">
                          <div className="event-day">20</div>
                          <div className="event-month">Mar</div>
                        </div>
                        <div className="event-content">
                          <div className="event-title">Mentor Session</div>
                          <div className="event-time">10:00 AM - 11:00 AM</div>
                        </div>
                      </div>
                    </div>
                    <button className="btn btn-outline btn-full">View All Events</button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'courses' && (
              <div className="courses-content">
                <div className="courses-header">
                  <h2 className="section-title">My Courses</h2>
                  <button className="btn btn-primary">Browse Courses</button>
                </div>
                <div className="courses-grid">
                  {courses.map((course) => (
                    <div key={course.id} className="course-card">
                      <div className="course-thumbnail">{course.thumbnail}</div>
                      <div className="course-content">
                        <div className="course-badge">{course.speciality}</div>
                        <h3 className="course-title">{course.title}</h3>
                        <div className="course-progress">
                          <div className="progress-bar">
                            <div
                              className="progress-fill"
                              style={{ width: `${course.progress}%` }}
                            ></div>
                          </div>
                          <div className="progress-info">
                            <span>{course.progress}% Complete</span>
                            <span>{course.modulesCompleted}/{course.totalModules} Modules</span>
                          </div>
                        </div>
                        <div className="course-actions">
                          <button className="btn btn-primary btn-small">Continue Learning</button>
                          <button className="btn btn-outline btn-small">View Details</button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'progress' && (
              <div className="progress-content">
                <div className="progress-header">
                  <h2 className="section-title">Learning Progress</h2>
                  <div className="progress-filters">
                    <button className="filter-btn active">All Time</button>
                    <button className="filter-btn">Last Month</button>
                    <button className="filter-btn">Last Week</button>
                  </div>
                </div>
                  <div className="progress-chart-placeholder">
                  <div className="chart-message">
                    Progress charts and analytics will be displayed here
                  </div>
                  <div className="chart-stats">
                    <div className="chart-stat">
                      <div className="chart-stat-value">45</div>
                      <div className="chart-stat-label">Total Hours</div>
                    </div>
                    <div className="chart-stat">
                      <div className="chart-stat-value">12</div>
                      <div className="chart-stat-label">Study Days</div>
                    </div>
                    <div className="chart-stat">
                      <div className="chart-stat-value">23</div>
                      <div className="chart-stat-label">Lessons Completed</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="settings-content">
                <div className="settings-section">
                  <h2 className="section-title">Account Settings</h2>
                  <div className="settings-form">
                    <div className="form-group">
                      <label htmlFor="firstName">First Name</label>
                      <input type="text" id="firstName" defaultValue={studentName.split(' ')[0]} />
                    </div>
                    <div className="form-group">
                      <label htmlFor="lastName">Last Name</label>
                      <input type="text" id="lastName" defaultValue={studentName.split(' ')[1]} />
                    </div>
                    <div className="form-group">
                      <label htmlFor="email">Email</label>
                      <input type="email" id="email" defaultValue={studentEmail} />
                    </div>
                    <div className="form-group">
                      <label htmlFor="language">Language</label>
                      <select id="language">
                        <option value="en">English</option>
                        <option value="ua">Українська</option>
                      </select>
                    </div>
                    <button className="btn btn-primary">Save Changes</button>
                  </div>
                </div>

                <div className="settings-section">
                  <h2 className="section-title">Password</h2>
                  <div className="settings-form">
                    <div className="form-group">
                      <label htmlFor="currentPassword">Current Password</label>
                      <input type="password" id="currentPassword" />
                    </div>
                    <div className="form-group">
                      <label htmlFor="newPassword">New Password</label>
                      <input type="password" id="newPassword" />
                    </div>
                    <div className="form-group">
                      <label htmlFor="confirmPassword">Confirm New Password</label>
                      <input type="password" id="confirmPassword" />
                    </div>
                    <button className="btn btn-primary">Update Password</button>
                  </div>
                </div>

                <div className="settings-section">
                  <h2 className="section-title">Notifications</h2>
                  <div className="notification-settings">
                    <div className="notification-item">
                      <div className="notification-info">
                        <div className="notification-title">Email Notifications</div>
                        <div className="notification-desc">Receive updates about courses and assignments</div>
                      </div>
                      <label className="toggle-switch">
                        <input type="checkbox" defaultChecked />
                        <span className="toggle-slider"></span>
                      </label>
                    </div>
                    <div className="notification-item">
                      <div className="notification-info">
                        <div className="notification-title">Webinar Reminders</div>
                        <div className="notification-desc">Get notified before upcoming webinars</div>
                      </div>
                      <label className="toggle-switch">
                        <input type="checkbox" defaultChecked />
                        <span className="toggle-slider"></span>
                      </label>
                    </div>
                    <div className="notification-item">
                      <div className="notification-info">
                        <div className="notification-title">Assignment Reviews</div>
                        <div className="notification-desc">Notifications when mentor reviews your work</div>
                      </div>
                      <label className="toggle-switch">
                        <input type="checkbox" defaultChecked />
                        <span className="toggle-slider"></span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  )
}

export default StudentProfile

