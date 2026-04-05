// EduTrack shared navigation
function studentSidebar(active) {
  return `
  <div class="sidebar">
    <div class="sidebar-logo">
      <div class="logo-mark">Edu<span>Track</span></div>
      <div class="role-badge">Student Portal</div>
    </div>
    <nav class="sidebar-nav">
      <a href="frame2-student-home.html" class="nav-item ${active==='home'?'active':''}"><span class="icon">🏠</span> Dashboard</a>
      <a href="frame3-student-grades.html" class="nav-item ${active==='grades'?'active':''}"><span class="icon">📊</span> My Grades</a>
      <a href="frame4-student-attendance.html" class="nav-item ${active==='attendance'?'active':''}"><span class="icon">📅</span> Attendance</a>
      <a href="frame5-student-insights.html" class="nav-item ${active==='insights'?'active':''}"><span class="icon">🤖</span> AI Insights</a>
      <a href="frame5b-student-notifications.html" class="nav-item ${active==='notif'?'active':''}"><span class="icon">🔔</span> Notifications</a>
      <a href="frame1-login.html" class="nav-item"><span class="icon">🚪</span> Logout</a>
    </nav>
    <div class="sidebar-user">
      <div class="avatar av-teal">JD</div>
      <div class="user-info">
        <div class="uname">Juan Dela Cruz</div>
        <div class="urole">Grade 11 — STEM</div>
      </div>
    </div>
  </div>`;
}

function teacherSidebar(active) {
  return `
  <div class="sidebar">
    <div class="sidebar-logo">
      <div class="logo-mark">Edu<span>Track</span></div>
      <div class="role-badge">Teacher Portal</div>
    </div>
    <nav class="sidebar-nav">
      <a href="frame6-teacher-home.html" class="nav-item ${active==='home'?'active':''}"><span class="icon">🏠</span> Dashboard</a>
      <a href="frame7-teacher-classes.html" class="nav-item ${active==='classes'?'active':''}"><span class="icon">📋</span> My Classes</a>
      <a href="frame8-teacher-grades.html" class="nav-item ${active==='grades'?'active':''}"><span class="icon">📝</span> Upload Grades</a>
      <a href="frame9-teacher-attendance.html" class="nav-item ${active==='attendance'?'active':''}"><span class="icon">📅</span> Attendance</a>
      <a href="frame9b-teacher-feedback.html" class="nav-item ${active==='feedback'?'active':''}"><span class="icon">💬</span> Feedback</a>
      <a href="frame1-login.html" class="nav-item"><span class="icon">🚪</span> Logout</a>
    </nav>
    <div class="sidebar-user">
      <div class="avatar av-orange">MS</div>
      <div class="user-info">
        <div class="uname">Ms. Santos</div>
        <div class="urole">Science Teacher</div>
      </div>
    </div>
  </div>`;
}

function parentSidebar(active) {
  return `
  <div class="sidebar">
    <div class="sidebar-logo">
      <div class="logo-mark">Edu<span>Track</span></div>
      <div class="role-badge">Parent Portal</div>
    </div>
    <nav class="sidebar-nav">
      <a href="frame10-parent-home.html" class="nav-item ${active==='home'?'active':''}"><span class="icon">🏠</span> Overview</a>
      <a href="frame11-parent-progress.html" class="nav-item ${active==='progress'?'active':''}"><span class="icon">📊</span> Progress</a>
      <a href="frame12-parent-alerts.html" class="nav-item ${active==='alerts'?'active':''}"><span class="icon">🔔</span> Alerts</a>
      <a href="frame12b-parent-messages.html" class="nav-item ${active==='messages'?'active':''}"><span class="icon">💬</span> Messages</a>
      <a href="frame1-login.html" class="nav-item"><span class="icon">🚪</span> Logout</a>
    </nav>
    <div class="sidebar-user">
      <div class="avatar av-green">RD</div>
      <div class="user-info">
        <div class="uname">Roberto Dela Cruz</div>
        <div class="urole">Parent</div>
      </div>
    </div>
  </div>`;
}

function adminSidebar(active) {
  return `
  <div class="sidebar">
    <div class="sidebar-logo">
      <div class="logo-mark">Edu<span>Track</span></div>
      <div class="role-badge">Analytics Module</div>
    </div>
    <nav class="sidebar-nav">
      <a href="frame13-analytics.html" class="nav-item ${active==='overview'?'active':''}"><span class="icon">📊</span> Overview</a>
      <a href="frame14-performance.html" class="nav-item ${active==='performance'?'active':''}"><span class="icon">🎯</span> Performance</a>
      <a href="frame15-reports.html" class="nav-item ${active==='reports'?'active':''}"><span class="icon">📈</span> Reports</a>
      <a href="frame15b-ai-insights.html" class="nav-item ${active==='insights'?'active':''}"><span class="icon">🤖</span> AI Insights</a>
      <a href="frame1-login.html" class="nav-item"><span class="icon">🚪</span> Logout</a>
    </nav>
    <div class="sidebar-user">
      <div class="avatar av-red">AD</div>
      <div class="user-info">
        <div class="uname">Administrator</div>
        <div class="urole">System Admin</div>
      </div>
    </div>
  </div>`;
}
