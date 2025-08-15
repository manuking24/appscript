System Components:
1. Google Apps Script Backend (Code.gs)

User data management using Google Sheets
Authentication functions (login/register)
User management functions (CRUD operations)
Role-based access control
Statistics and analytics

2. Login Page (login.html)

Modern, responsive design with Tailwind CSS
Form validation and user feedback
Demo account credentials displayed
Session management
Animated UI elements and loading states

3. Registration Page (register.html)

User-friendly registration form
Real-time password strength indicator
Password confirmation validation
Role selection dropdown
Terms and conditions checkbox

4. User Dashboard (dashboard.html)

Personalized welcome section
Profile information display
Quick action buttons
Recent activity feed
Notifications panel
Statistics cards

5. Admin Dashboard (admin.html)

Advanced user management interface
User statistics overview
Search and filter functionality
Role editing capabilities
User deletion with confirmation
Real-time data updates

Key Features:
Authentication & Security

Session-based authentication using sessionStorage
Role-based access control (User, Moderator, Admin)
Protected routes and redirections
Password validation and strength checking

User Management

Complete CRUD operations for users
Role assignment and modification
User statistics and analytics
Search and filter capabilities
### you must change password column to text format beacuse we are storing palin number google automatically convert then to scintific number if it has higher number
UI/UX Design

Responsive design using Tailwind CSS
Modern gradient backgrounds and shadows
Interactive hover effects and animations
Font Awesome icons throughout
Modal dialogs for confirmations
Loading states and error handling

Role-Based Features

Users: Basic dashboard with profile and notifications
Admins: Full user management, statistics, and system control
Moderators: (Framework ready for additional permissions)

Setup Instructions:

Create a Google Apps Script project
Add the Code.gs file with the backend functions
Create HTML files for login.html, register.html, dashboard.html, and admin.html
Deploy as web app with execute permissions set to "Anyone"
The system will automatically create a "Users" sheet in the connected Google Spreadsheet
