// Google Apps Script Backend Code (Code.gs)

// Initialize spreadsheet for user data storage
function initializeUserData() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName('Users');
  
  if (!sheet) {
    sheet = ss.insertSheet('Users');
    sheet.getRange(1, 1, 1, 6).setValues([['ID', 'Email', 'Password', 'Role', 'Name', 'Created']]);
  }
  
  return sheet;
}

// Serve HTML pages
function doGet(e) {
  const page = e.parameter.page || 'login';
  
  switch(page) {
    case 'login':
      return HtmlService.createHtmlOutputFromFile('login')
        .setTitle('Login System')
        .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
    case 'register':
      return HtmlService.createHtmlOutputFromFile('register')
        .setTitle('Registration')
        .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
    case 'dashboard':
      return HtmlService.createHtmlOutputFromFile('dashboard')
        .setTitle('Dashboard')
        .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
    case 'admin':
      return HtmlService.createHtmlOutputFromFile('admin')
        .setTitle('Admin Dashboard')
        .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
    default:
      return HtmlService.createHtmlOutputFromFile('login')
        .setTitle('Login System')
        .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
  }
}

// User registration
function registerUser(userData) {
  try {
    const sheet = initializeUserData();
    const data = sheet.getDataRange().getValues();
    
    // Check if email already exists
    for (let i = 1; i < data.length; i++) {
      if (data[i][1] === userData.email) {
        return { success: false, message: 'Email already registered' };
      }
    }
    
    // Generate unique ID
    const id = 'USER_' + Date.now();
    
    // Add new user
    const newRow = [
      id,
      userData.email,
      userData.password, // In production, hash this password
      userData.role || 'user',
      userData.name,
      new Date().toISOString()
    ];
    
    sheet.appendRow(newRow);
    
    return { success: true, message: 'Registration successful', userId: id };
  } catch (error) {
    return { success: false, message: 'Registration failed: ' + error.toString() };
  }
}

// User login
function loginUser(email, password) {
  try {
    const sheet = initializeUserData();
    const data = sheet.getDataRange().getValues();
    
    // Find user
    for (let i = 1; i < data.length; i++) {
      if (data[i][1] === email && data[i][2] === password) {
        const user = {
          id: data[i][0],
          email: data[i][1],
          role: data[i][3],
          name: data[i][4],
          created: data[i][5]
        };
        
        return { success: true, user: user, message: 'Login successful' };
      }
    }
    
    return { success: false, message: 'Invalid email or password' };
  } catch (error) {
    return { success: false, message: 'Login failed: ' + error.toString() };
  }
}

// Get all users (admin only)
function getAllUsers() {
  try {
    const sheet = initializeUserData();
    const data = sheet.getDataRange().getValues();
    
    const users = [];
    for (let i = 1; i < data.length; i++) {
      users.push({
        id: data[i][0],
        email: data[i][1],
        role: data[i][3],
        name: data[i][4],
        created: data[i][5]
      });
    }
    
    return { success: true, users: users };
  } catch (error) {
    return { success: false, message: 'Failed to fetch users: ' + error.toString() };
  }
}

// Update user role (admin only)
function updateUserRole(userId, newRole) {
  try {
    const sheet = initializeUserData();
    const data = sheet.getDataRange().getValues();
    
    for (let i = 1; i < data.length; i++) {
      if (data[i][0] === userId) {
        sheet.getRange(i + 1, 4).setValue(newRole);
        return { success: true, message: 'Role updated successfully' };
      }
    }
    
    return { success: false, message: 'User not found' };
  } catch (error) {
    return { success: false, message: 'Failed to update role: ' + error.toString() };
  }
}

// Delete user (admin only)
function deleteUser(userId) {
  try {
    const sheet = initializeUserData();
    const data = sheet.getDataRange().getValues();
    
    for (let i = 1; i < data.length; i++) {
      if (data[i][0] === userId) {
        sheet.deleteRow(i + 1);
        return { success: true, message: 'User deleted successfully' };
      }
    }
    
    return { success: false, message: 'User not found' };
  } catch (error) {
    return { success: false, message: 'Failed to delete user: ' + error.toString() };
  }
}

// Get user statistics
function getUserStats() {
  try {
    const sheet = initializeUserData();
    const data = sheet.getDataRange().getValues();
    
    let totalUsers = data.length - 1; // Exclude header
    let adminCount = 0;
    let userCount = 0;
    let moderatorCount = 0;
    
    for (let i = 1; i < data.length; i++) {
      const role = data[i][3];
      switch(role) {
        case 'admin':
          adminCount++;
          break;
        case 'moderator':
          moderatorCount++;
          break;
        case 'user':
          userCount++;
          break;
      }
    }
    
    return {
      success: true,
      stats: {
        total: totalUsers,
        admin: adminCount,
        moderator: moderatorCount,
        user: userCount
      }
    };
  } catch (error) {
    return { success: false, message: 'Failed to get stats: ' + error.toString() };
  }
}