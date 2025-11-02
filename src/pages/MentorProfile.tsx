import { useState } from 'react'
import './MentorProfile.css'

interface StudentRequest {
  id: string
  type: 'help' | 'meeting' | 'review' | 'question'
  message: string
  createdAt: string
  priority: 'high' | 'medium' | 'low'
}

interface Student {
  id: string
  name: string
  email: string
  speciality: string
  progress: number
  coursesEnrolled: number
  lastActive: string
  avatar: string
  assignmentsPending: number
  requests?: StudentRequest[]
}

interface Assignment {
  id: string
  studentName: string
  courseTitle: string
  assignmentTitle: string
  submittedAt: string
  status: 'pending' | 'reviewing' | 'needs_revision'
  priority: 'high' | 'medium' | 'low'
}

const MentorProfile = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'students' | 'assignments' | 'webinars' | 'analytics' | 'settings'>('overview')

  // Mock data - will be replaced with API calls later
  const mentorName = 'Jane Smith'
  const mentorEmail = 'jane.smith@example.com'
  const mentorBio = 'Senior QA Engineer with 10+ years of experience in software testing and quality assurance. Specialized in automation testing and test strategy.'
  const rating = 5.0
  const totalReviews = 24
  const currentStudents = 8
  const maxStudents = 10
  const totalStudentsHelped = 156

  const students: Student[] = [
    {
      id: '1',
      name: 'John Doe',
      email: 'john.doe@example.com',
      speciality: 'QA Testing',
      progress: 75,
      coursesEnrolled: 3,
      lastActive: '2 hours ago',
      avatar: 'JD',
      assignmentsPending: 2,
      requests: [
        {
          id: 'req1',
          type: 'help',
          message: 'Need help understanding API testing concepts',
          createdAt: '1 hour ago',
          priority: 'high'
        }
      ]
    },
    {
      id: '2',
      name: 'Alice Johnson',
      email: 'alice.j@example.com',
      speciality: 'Fullstack Developer',
      progress: 90,
      coursesEnrolled: 4,
      lastActive: '5 hours ago',
      avatar: 'AJ',
      assignmentsPending: 0,
      requests: []
    },
    {
      id: '3',
      name: 'Bob Wilson',
      email: 'bob.w@example.com',
      speciality: 'QA Testing',
      progress: 45,
      coursesEnrolled: 2,
      lastActive: '1 day ago',
      avatar: 'BW',
      assignmentsPending: 1,
      requests: [
        {
          id: 'req2',
          type: 'meeting',
          message: 'Would like to schedule a session to discuss test strategies',
          createdAt: '3 hours ago',
          priority: 'medium'
        },
        {
          id: 'req3',
          type: 'question',
          message: 'Can you clarify the difference between unit and integration testing?',
          createdAt: '5 hours ago',
          priority: 'low'
        }
      ]
    },
    {
      id: '4',
      name: 'Emma Davis',
      email: 'emma.d@example.com',
      speciality: 'Fullstack Developer',
      progress: 60,
      coursesEnrolled: 3,
      lastActive: '3 hours ago',
      avatar: 'ED',
      assignmentsPending: 3,
      requests: []
    }
  ]

  const assignments: Assignment[] = [
    {
      id: '1',
      studentName: 'John Doe',
      courseTitle: 'Introduction to QA Testing',
      assignmentTitle: 'API Testing Basics Project',
      submittedAt: '2 hours ago',
      status: 'pending',
      priority: 'high'
    },
    {
      id: '2',
      studentName: 'Emma Davis',
      courseTitle: 'JavaScript Fundamentals',
      assignmentTitle: 'DOM Manipulation Exercise',
      submittedAt: '5 hours ago',
      status: 'pending',
      priority: 'medium'
    },
    {
      id: '3',
      studentName: 'Bob Wilson',
      courseTitle: 'Automated Testing',
      assignmentTitle: 'Selenium Test Cases',
      submittedAt: '1 day ago',
      status: 'needs_revision',
      priority: 'low'
    }
  ]

  const statistics = [
    { label: 'Current Students', value: currentStudents, max: maxStudents },
    { label: 'Total Helped', value: totalStudentsHelped },
    { label: 'Avg. Rating', value: `${rating}`, icon: '★' },
    { label: 'Active Reviews', value: assignments.filter(a => a.status === 'pending').length }
  ]

  const upcomingWebinars = [
    {
      id: '1',
      title: 'QA Testing Webinar',
      date: '15 Mar',
      time: '2:00 PM - 3:30 PM',
      participants: 12,
      maxParticipants: 30
    },
    {
      id: '2',
      title: 'Test Strategy Session',
      date: '20 Mar',
      time: '10:00 AM - 11:00 AM',
      participants: 8,
      maxParticipants: 20
    }
  ]

  return (
    <div className="mentor-profile">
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
          {/* Profile Info Section */}
          <section className="profile-info">
            <div className="profile-avatar">
              <div className="avatar-circle">
                {mentorName.split(' ').map(n => n[0]).join('')}
              </div>
              <button className="edit-avatar-btn" title="Edit Profile Picture">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M11.333 2.00001C11.5084 1.82449 11.7163 1.68507 11.945 1.58975C12.1737 1.49443 12.4188 1.44519 12.6663 1.44519C12.9139 1.44519 13.159 1.49443 13.3877 1.58975C13.6164 1.68507 13.8243 1.82449 13.9997 2.00001C14.1752 2.17553 14.3146 2.38346 14.41 2.61213C14.5053 2.8408 14.5545 3.08593 14.5545 3.33346C14.5545 3.58099 14.5053 3.82612 14.41 4.05479C14.3146 4.28346 14.1752 4.49139 13.9997 4.66691L5.33301 13.3336L1.33301 14.6669L2.66634 10.6669L11.333 2.00001Z" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
            <div className="profile-details">
              <div className="profile-header-row">
                <div>
                  <h1 className="profile-name">{mentorName}</h1>
                  <p className="profile-email">{mentorEmail}</p>
                </div>
                <div className="rating-badge">
                  <span className="rating-stars">★★★★★</span>
                  <span className="rating-value">{rating}</span>
                  <span className="rating-count">({totalReviews})</span>
                </div>
              </div>
              <p className="profile-bio">{mentorBio}</p>
              <div className="profile-meta">
                <div className="meta-item">
                  <span className="meta-label">Specialities:</span>
                  <span className="meta-value">QA Testing, Test Automation</span>
                </div>
                <div className="meta-item">
                  <span className="meta-label">Capacity:</span>
                  <span className="meta-value">{currentStudents}/{maxStudents} students</span>
                </div>
              </div>
            </div>
            <div className="profile-actions">
              <button className="btn btn-primary">Edit Profile</button>
              <button className="btn btn-outline">View Schedule</button>
            </div>
          </section>

          {/* Statistics Cards */}
          <section className="statistics-section">
            {statistics.map((stat, index) => (
              <div key={index} className="stat-card">
                <div className="stat-content">
                  <div className="stat-value">
                    {stat.value}
                    {stat.max && (
                      <span className="stat-max">/{stat.max}</span>
                    )}
                  </div>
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
                className={`tab ${activeTab === 'students' ? 'active' : ''}`}
                onClick={() => setActiveTab('students')}
              >
                Students
              </button>
              <button
                className={`tab ${activeTab === 'assignments' ? 'active' : ''}`}
                onClick={() => setActiveTab('assignments')}
              >
                Assignments
                {assignments.filter(a => a.status === 'pending').length > 0 && (
                  <span className="tab-badge">{assignments.filter(a => a.status === 'pending').length}</span>
                )}
              </button>
              <button
                className={`tab ${activeTab === 'webinars' ? 'active' : ''}`}
                onClick={() => setActiveTab('webinars')}
              >
                Webinars
              </button>
              <button
                className={`tab ${activeTab === 'analytics' ? 'active' : ''}`}
                onClick={() => setActiveTab('analytics')}
              >
                Analytics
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
                    <h2 className="card-title">Pending Reviews</h2>
                    <div className="assignments-list">
                      {assignments.filter(a => a.status === 'pending').slice(0, 3).map((assignment) => (
                        <div key={assignment.id} className="assignment-item">
                          <div className="assignment-priority priority-high"></div>
                          <div className="assignment-item-wrapper">
                            <div className="assignment-content">
                              <div className="assignment-title">{assignment.assignmentTitle}</div>
                              <div className="assignment-meta">
                                <span>{assignment.studentName}</span>
                                <span>•</span>
                                <span>{assignment.courseTitle}</span>
                              </div>
                              <div className="assignment-time">{assignment.submittedAt}</div>
                            </div>
                          </div>
                          <button className="btn btn-primary btn-small">Review</button>
                        </div>
                      ))}
                    </div>
                    <button className="btn btn-outline btn-full">View All Assignments</button>
                  </div>

                  {/* Recent Students */}
                  <div className="content-card">
                    <h2 className="card-title">Recent Students</h2>
                    <div className="students-list">
                      {students.slice(0, 4).map((student) => (
                        <div key={student.id} className="student-item">
                          <div className="student-avatar-small">{student.avatar}</div>
                          <div className="student-info">
                            <div className="student-name">
                              {student.name}
                              {student.requests && student.requests.length > 0 && (
                                <span className="request-indicator-small" title={`${student.requests.length} request(s)`}>
                                  {student.requests.length}
                                </span>
                              )}
                            </div>
                            <div className="student-progress">
                              <div className="progress-bar-small">
                                <div
                                  className="progress-fill-small"
                                  style={{ width: `${student.progress}%` }}
                                ></div>
                              </div>
                              <span className="progress-text">{student.progress}%</span>
                            </div>
                          </div>
                          {student.assignmentsPending > 0 && (
                            <div className="pending-badge">{student.assignmentsPending}</div>
                          )}
                        </div>
                      ))}
                    </div>
                    <button className="btn btn-outline btn-full">View All Students</button>
                  </div>

                  {/* Upcoming Webinars */}
                  <div className="content-card">
                    <h2 className="card-title">Upcoming Webinars</h2>
                    <div className="webinars-list">
                      {upcomingWebinars.map((webinar) => (
                        <div key={webinar.id} className="webinar-item">
                          <div className="webinar-date">
                            <div className="webinar-day">{webinar.date}</div>
                            <div className="webinar-time">{webinar.time}</div>
                          </div>
                          <div className="webinar-content">
                            <div className="webinar-title">{webinar.title}</div>
                            <div className="webinar-participants">
                              {webinar.participants}/{webinar.maxParticipants} participants
                            </div>
                          </div>
                          <button className="btn btn-outline btn-small">Manage</button>
                        </div>
                      ))}
                    </div>
                    <button className="btn btn-outline btn-full">Create New Webinar</button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'students' && (
              <div className="students-content">
                <div className="students-header">
                  <h2 className="section-title">My Students</h2>
                  <div className="header-actions">
                    <input
                      type="text"
                      placeholder="Search students..."
                      className="search-input"
                    />
                    <button className="btn btn-primary">Add Student</button>
                  </div>
                </div>
                <div className="students-grid">
                  {students.map((student) => (
                    <div key={student.id} className="student-card">
                      <div className="student-card-header">
                        <div className="student-avatar">{student.avatar}</div>
                        <div className="student-card-info">
                          <h3 className="student-card-name">{student.name}</h3>
                          <p className="student-card-email">{student.email}</p>
                          <span className="student-speciality">{student.speciality}</span>
                        </div>
                      </div>
                      <div className="student-card-progress">
                        <div className="progress-header-small">
                          <span>Overall Progress</span>
                          <span>{student.progress}%</span>
                        </div>
                        <div className="progress-bar">
                          <div
                            className="progress-fill"
                            style={{ width: `${student.progress}%` }}
                          ></div>
                        </div>
                      </div>
                      {student.requests && student.requests.length > 0 && (
                        <div className="student-requests">
                          <div className="requests-header">
                            <span className="requests-title">Student Requests</span>
                            <span className="requests-count">{student.requests.length}</span>
                          </div>
                          {student.requests.map((request) => (
                            <div key={request.id} className={`request-item priority-${request.priority}`}>
                              <div className="request-header">
                                <span className={`request-type request-type-${request.type}`}>
                                  {request.type === 'help' && '🆘'}
                                  {request.type === 'meeting' && '📅'}
                                  {request.type === 'review' && '📝'}
                                  {request.type === 'question' && '❓'}
                                  {request.type.charAt(0).toUpperCase() + request.type.slice(1)}
                                </span>
                                <span className="request-time">{request.createdAt}</span>
                              </div>
                              <p className="request-message">{request.message}</p>
                              <div className="request-actions">
                                <button className="btn btn-primary btn-small">Respond</button>
                                <button className="btn btn-outline btn-small">View Details</button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                      <div className="student-card-stats">
                        <div className="student-stat">
                          <span className="stat-label-small">Courses</span>
                          <span className="stat-value-small">{student.coursesEnrolled}</span>
                        </div>
                        <div className="student-stat">
                          <span className="stat-label-small">Pending</span>
                          <span className="stat-value-small">{student.assignmentsPending}</span>
                        </div>
                        <div className="student-stat">
                          <span className="stat-label-small">Last Active</span>
                          <span className="stat-value-small">{student.lastActive}</span>
                        </div>
                      </div>
                      <div className="student-card-actions">
                        <button className="btn btn-primary btn-small">View Profile</button>
                        <button className="btn btn-outline btn-small">Message</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'assignments' && (
              <div className="assignments-content">
                <div className="assignments-header">
                  <h2 className="section-title">Assignments Review</h2>
                  <div className="filter-buttons">
                    <button className="filter-btn active">All</button>
                    <button className="filter-btn">Pending</button>
                    <button className="filter-btn">Needs Revision</button>
                    <button className="filter-btn">Completed</button>
                  </div>
                </div>
                <div className="assignments-table">
                  {assignments.map((assignment) => (
                    <div key={assignment.id} className="assignment-row">
                      <div className="assignment-row-main">
                        <div className="assignment-priority-indicator priority-high"></div>
                        <div className="assignment-row-content">
                          <h4 className="assignment-row-title">{assignment.assignmentTitle}</h4>
                          <div className="assignment-row-meta">
                            <span>{assignment.studentName}</span>
                            <span>•</span>
                            <span>{assignment.courseTitle}</span>
                            <span>•</span>
                            <span className={`status-badge status-${assignment.status}`}>
                              {assignment.status.replace('_', ' ')}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="assignment-row-actions">
                        <span className="assignment-time">{assignment.submittedAt}</span>
                        <button className="btn btn-primary btn-small">Review</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'webinars' && (
              <div className="webinars-content">
                <div className="webinars-header">
                  <h2 className="section-title">My Webinars</h2>
                  <button className="btn btn-primary">Create Webinar</button>
                </div>
                <div className="webinars-grid">
                  {upcomingWebinars.map((webinar) => (
                    <div key={webinar.id} className="webinar-card">
                      <div className="webinar-card-header">
                        <div className="webinar-card-date">
                          <div className="webinar-card-day">{webinar.date}</div>
                        </div>
                        <div className="webinar-card-info">
                          <h3 className="webinar-card-title">{webinar.title}</h3>
                          <p className="webinar-card-time">{webinar.time}</p>
                        </div>
                      </div>
                      <div className="webinar-card-participants">
                        <span>{webinar.participants} / {webinar.maxParticipants} participants</span>
                        <div className="progress-bar-small">
                          <div
                            className="progress-fill-small"
                            style={{ width: `${(webinar.participants / webinar.maxParticipants) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                      <div className="webinar-card-actions">
                        <button className="btn btn-primary btn-small">Manage</button>
                        <button className="btn btn-outline btn-small">View Details</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'analytics' && (
              <div className="analytics-content">
                <div className="analytics-header">
                  <h2 className="section-title">Analytics Dashboard</h2>
                  <div className="analytics-filters">
                    <button className="filter-btn active">Last 30 Days</button>
                    <button className="filter-btn">Last 3 Months</button>
                    <button className="filter-btn">All Time</button>
                  </div>
                </div>
                <div className="analytics-stats-grid">
                  <div className="analytics-stat-card">
                    <div className="analytics-stat-label">Avg. Student Progress</div>
                    <div className="analytics-stat-value">72%</div>
                    <div className="analytics-stat-change positive">↑ 5% from last month</div>
                  </div>
                  <div className="analytics-stat-card">
                    <div className="analytics-stat-label">Reviews Completed</div>
                    <div className="analytics-stat-value">48</div>
                    <div className="analytics-stat-change positive">↑ 12% from last month</div>
                  </div>
                  <div className="analytics-stat-card">
                    <div className="analytics-stat-label">Avg. Response Time</div>
                    <div className="analytics-stat-value">4.2h</div>
                    <div className="analytics-stat-change negative">↓ 0.8h from last month</div>
                  </div>
                  <div className="analytics-stat-card">
                    <div className="analytics-stat-label">Student Satisfaction</div>
                    <div className="analytics-stat-value">4.8</div>
                    <div className="analytics-stat-change positive">↑ 0.2 from last month</div>
                  </div>
                </div>
                <div className="analytics-chart-placeholder">
                  <div className="chart-message">
                    Analytics charts and detailed metrics will be displayed here
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="settings-content">
                <div className="settings-section">
                  <h2 className="section-title">Profile Settings</h2>
                  <div className="settings-form">
                    <div className="form-group">
                      <label htmlFor="mentorName">Full Name</label>
                      <input type="text" id="mentorName" defaultValue={mentorName} />
                    </div>
                    <div className="form-group">
                      <label htmlFor="mentorEmail">Email</label>
                      <input type="email" id="mentorEmail" defaultValue={mentorEmail} />
                    </div>
                    <div className="form-group">
                      <label htmlFor="bio">Bio</label>
                      <textarea id="bio" rows={4} defaultValue={mentorBio}></textarea>
                    </div>
                    <div className="form-group">
                      <label htmlFor="maxStudents">Max Students</label>
                      <input type="number" id="maxStudents" defaultValue={maxStudents} min={1} max={20} />
                    </div>
                    <button className="btn btn-primary">Save Changes</button>
                  </div>
                </div>

                <div className="settings-section">
                  <h2 className="section-title">Availability</h2>
                  <div className="notification-settings">
                    <div className="notification-item">
                      <div className="notification-info">
                        <div className="notification-title">Available for New Students</div>
                        <div className="notification-desc">Allow new students to request mentorship</div>
                      </div>
                      <label className="toggle-switch">
                        <input type="checkbox" defaultChecked />
                        <span className="toggle-slider"></span>
                      </label>
                    </div>
                    <div className="notification-item">
                      <div className="notification-info">
                        <div className="notification-title">Email Notifications</div>
                        <div className="notification-desc">Receive notifications about assignments and messages</div>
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

export default MentorProfile

