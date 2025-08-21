import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { AuthContext, type IAuthContext } from "../../../App";
import "../../styles/AuthHomePage.css";

export interface IAuthUserList {
  _id: string;
  name: string;
  email: string;
  password: string;
  role: string;
  __v: number;
}

function AuthHomePage() {
  const [users, setUsers] = useState<IAuthUserList[]>([]);
  const [loading, setLoading] = useState(true);
  const { role } = useContext<IAuthContext>(AuthContext);

  useEffect(() => {
    const accessToken = localStorage.getItem("accessToken");
    async function fetchData() {
      try {
        const response = await axios.get("http://localhost:3000/users/list", {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });
        const userList: IAuthUserList[] = response?.data?.users || [];
        setUsers(userList);
      } catch (error) {
        console.log("error => ", error);
        const errors = error?.response?.data?.message || "An error occurred";
        alert(errors);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="auth-homepage">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-homepage">
      {/* Dashboard Header */}
      <section className="dashboard-header">
        <div className="header-content">
          <div className="welcome-section">
            <h1 className="welcome-title">Welcome to Your Dashboard</h1>
            <p className="welcome-subtitle">
              {role === "admin" 
                ? "Manage quiz sets and monitor user activity" 
                : "Track your progress and discover new challenges"
              }
            </p>
          </div>
          
          <div className="quick-actions">
            <NavLink to="/questionset/list" className="action-btn primary">
              Browse Quizzes
            </NavLink>
            {role === "admin" && (
              <NavLink to="/admin/questionset/create" className="action-btn secondary">
                Create New Quiz
              </NavLink>
            )}
          </div>
        </div>
      </section>

      {/* Stats Overview */}
      <section className="stats-overview">
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </div>
            <div className="stat-info">
              <div className="stat-number">0</div>
              <div className="stat-label">Quizzes Completed</div>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M13 10V3L4 14h7v7l9-11h-7z"/>
              </svg>
            </div>
            <div className="stat-info">
              <div className="stat-number">0%</div>
              <div className="stat-label">Average Score</div>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
            </div>
            <div className="stat-info">
              <div className="stat-number">0</div>
              <div className="stat-label">Current Streak</div>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20a3 3 0 01-3-3v-2a3 3 0 016 0v2a3 3 0 01-3 3zM11 3a3 3 0 11-6 0 3 3 0 016 0z"/>
              </svg>
            </div>
            <div className="stat-info">
              <div className="stat-number">{users.length}</div>
              <div className="stat-label">{role === "admin" ? "Total Users" : "Community Size"}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="main-content">
        <div className="content-grid">
          {/* Recent Activity */}
          <div className="dashboard-card">
            <div className="card-header">
              <h3>Recent Activity</h3>
              <NavLink to="/questionset/list" className="view-all">View All</NavLink>
            </div>
            <div className="activity-list">
              <div className="activity-item">
                <div className="activity-icon completed">✓</div>
                <div className="activity-details">
                  <span className="activity-title">JavaScript Fundamentals</span>
                  <span className="activity-time">No attempts yet</span>
                </div>
              </div>
              <div className="activity-item">
                <div className="activity-icon pending">?</div>
                <div className="activity-details">
                  <span className="activity-title">Start your first quiz</span>
                  <span className="activity-time">Get started now</span>
                </div>
              </div>
            </div>
          </div>

          {/* User Management (Admin) or Recommended (User) */}
          <div className="dashboard-card">
            <div className="card-header">
              <h3>{role === "admin" ? "User Management" : "Recommended for You"}</h3>
              {role === "admin" && (
                <span className="user-count">{users.length} users</span>
              )}
            </div>
            
            {role === "admin" ? (
              <div className="user-list">
                {users.slice(0, 5).map((user, index) => (
                  <div key={index} className="user-item">
                    <div className="user-avatar">
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="user-details">
                      <span className="user-name">{user.name}</span>
                      <span className="user-role">{user.role}</span>
                    </div>
                    <span className={`user-status ${user.role}`}>
                      {user.role}
                    </span>
                  </div>
                ))}
                {users.length > 5 && (
                  <div className="view-more">
                    <span>+{users.length - 5} more users</span>
                  </div>
                )}
              </div>
            ) : (
              <div className="recommendations">
                <div className="rec-item">
                  <span className="rec-title">JavaScript Basics</span>
                  <span className="rec-difficulty">Beginner</span>
                </div>
                <div className="rec-item">
                  <span className="rec-title">React Fundamentals</span>
                  <span className="rec-difficulty">Intermediate</span>
                </div>
                <div className="rec-item">
                  <span className="rec-title">TypeScript Essentials</span>
                  <span className="rec-difficulty">Advanced</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Quick Start Section */}
      <section className="quick-start">
        <div className="quick-start-content">
          <h2>Ready for Your Next Challenge?</h2>
          <div className="quick-start-buttons">
            <NavLink to="/questionset/list" className="quick-btn">
              Browse All Quizzes
            </NavLink>
            {role === "admin" && (
              <NavLink to="/admin/questionset/create" className="quick-btn admin">
                Create New Quiz Set
              </NavLink>
            )}
            <NavLink to="/profile" className="quick-btn outline">
              View Profile
            </NavLink>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AuthHomePage;