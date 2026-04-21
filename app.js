// Data Demo functionality
let currentData = {
    projects: [],
    people: [],
    issues: []
};

function loadDataDemo() {
    // Initialize data
    initializeData();
    updateOverdueIssues();
    
    // Load current data
    const data = getAllData();
    currentData.projects = getAllProjects();
    currentData.people = getAllPeople();
    currentData.issues = getAllIssues();
    
    // Update UI
    updateLastUpdateTime();
    renderStats();
    renderDataTables();
    renderIssuesTable();
}

function updateLastUpdateTime() {
    const lastUpdateEl = document.getElementById('lastUpdateTime');
    lastUpdateEl.textContent = `Last updated: ${new Date().toLocaleString()}`;
}
function getProjectName(projectId) {
    const project = currentData.projects.find(p => p.id === projectId);
    return project ? project.name : 'Unknown Project';
}

function getPersonName(personId) {
    const person = currentData.people.find(p => p.id === personId);
    return person ? person.name : 'Unknown Person';
}

// Pre-populated People (Team Members)
const initialPeople = [
    {
        id: 'person-1',
        name: 'Sarah Johnson',
        email: 'sarah.johnson@example.com',
        role: 'Senior Developer'
    },
    {
        id: 'person-2',
        name: 'Michael Chen',
        email: 'michael.chen@example.com',
        role: 'Frontend Developer'
    },
    {
        id: 'person-3',
        name: 'Emily Rodriguez',
        email: 'emily.rodriguez@example.com',
        role: 'Backend Developer'
    },
    {
        id: 'person-4',
        name: 'David Kim',
        email: 'david.kim@example.com',
        role: 'Full Stack Developer'
    },
    {
        id: 'person-5',
        name: 'Lisa Anderson',
        email: 'lisa.anderson@example.com',
        role: 'QA Engineer'
    },
    {
        id: 'person-6',
        name: 'James Wilson',
        email: 'james.wilson@example.com',
        role: 'DevOps Engineer'
    }
];

// Pre-populated Projects
const initialProjects = [
    {
        id: 'project-1',
        name: 'E-Commerce Platform',
        description: 'Online shopping platform with payment integration',
        createdDate: '2025-01-15',
        status: 'Active'
    },
    {
        id: 'project-2',
        name: 'Mobile App',
        description: 'Cross-platform mobile application for iOS and Android',
        createdDate: '2025-02-01',
        status: 'Active'
    },
    {
        id: 'project-3',
        name: 'Admin Dashboard',
        description: 'Internal admin dashboard for managing users and content',
        createdDate: '2024-11-10',
        status: 'Active'
    },
    {
        id: 'project-4',
        name: 'API Gateway',
        description: 'Centralized API gateway for microservices',
        createdDate: '2024-12-05',
        status: 'Active'
    }
];

// Pre-populated Issues (15 realistic issues)
const initialIssues = [
    {
        id: 'issue-1',
        summary: 'Login button not responding on mobile devices',
        description: 'Users report that the login button does not respond to taps on iOS devices. The button appears to be clickable but no action occurs when tapped.',
        projectId: 'project-2',
        assignedTo: 'person-2',
        reportedBy: 'person-5',
        priority: 'High',
        status: 'Open',
        createdDate: '2026-04-10',
        targetDate: '2026-04-18'
    },
    {
        id: 'issue-2',
        summary: 'Payment gateway timeout on checkout',
        description: 'Customers experience timeout errors when processing payments during checkout. The issue occurs intermittently, approximately 15% of the time.',
        projectId: 'project-1',
        assignedTo: 'person-3',
        reportedBy: 'person-1',
        priority: 'High',
        status: 'Open',
        createdDate: '2026-04-12',
        targetDate: '2026-04-17'
    },
    {
        id: 'issue-3',
        summary: 'Product images not loading in grid view',
        description: 'Product thumbnail images fail to load in the grid view layout. Individual product pages display images correctly.',
        projectId: 'project-1',
        assignedTo: 'person-2',
        reportedBy: 'person-5',
        priority: 'Medium',
        status: 'Resolved',
        createdDate: '2026-04-05',
        targetDate: '2026-04-12',
        resolvedDate: '2026-04-11',
        resolutionSummary: 'Fixed image path resolution in the grid component. Updated lazy loading logic to properly handle thumbnail URLs.'
    },
    {
        id: 'issue-4',
        summary: 'Dashboard charts display incorrect data',
        description: 'Sales analytics charts on the admin dashboard show incorrect revenue figures. The data appears to be aggregating incorrectly for monthly views.',
        projectId: 'project-3',
        assignedTo: 'person-4',
        reportedBy: 'person-1',
        priority: 'High',
        status: 'Open',
        createdDate: '2026-04-08',
        targetDate: '2026-04-15'
    },
    {
        id: 'issue-5',
        summary: 'Search autocomplete suggestions are slow',
        description: 'The search bar autocomplete feature takes 3-5 seconds to display suggestions. Expected response time should be under 500ms.',
        projectId: 'project-1',
        assignedTo: 'person-4',
        reportedBy: 'person-2',
        priority: 'Medium',
        status: 'Open',
        createdDate: '2026-04-11',
        targetDate: '2026-04-20'
    },
    {
        id: 'issue-6',
        summary: 'API rate limiting not working correctly',
        description: 'The rate limiting middleware in the API gateway is not throttling requests as configured. Some endpoints are receiving excessive traffic.',
        projectId: 'project-4',
        assignedTo: 'person-6',
        reportedBy: 'person-3',
        priority: 'High',
        status: 'Open',
        createdDate: '2026-04-09',
        targetDate: '2026-04-14'
    },
    {
        id: 'issue-7',
        summary: 'User profile update fails with special characters',
        description: 'Users cannot save profile information when their name contains special characters (e.g., apostrophes, hyphens). Validation error is displayed.',
        projectId: 'project-3',
        assignedTo: 'person-3',
        reportedBy: 'person-5',
        priority: 'Medium',
        status: 'Resolved',
        createdDate: '2026-04-01',
        targetDate: '2026-04-10',
        resolvedDate: '2026-04-09',
        resolutionSummary: 'Updated input validation regex to allow common special characters in names. Added proper character escaping for database queries.'
    },
    {
        id: 'issue-8',
        summary: 'Email notifications contain broken links',
        description: 'Order confirmation emails include broken links to order tracking pages. Links appear to have incorrect domain configuration.',
        projectId: 'project-1',
        assignedTo: 'person-1',
        reportedBy: 'person-5',
        priority: 'Medium',
        status: 'Resolved',
        createdDate: '2026-03-28',
        targetDate: '2026-04-05',
        resolvedDate: '2026-04-04',
        resolutionSummary: 'Fixed email template configuration to use correct production domain. Updated environment variables for email service.'
    },
    {
        id: 'issue-9',
        summary: 'Mobile app crashes on Android 12',
        description: 'App crashes immediately after login on Android 12 devices. Stack trace indicates memory allocation issue in the image caching library.',
        projectId: 'project-2',
        assignedTo: 'person-4',
        reportedBy: 'person-5',
        priority: 'High',
        status: 'Overdue',
        createdDate: '2026-04-01',
        targetDate: '2026-04-10'
    },
    {
        id: 'issue-10',
        summary: 'Cart total calculation error with discount codes',
        description: 'When applying multiple discount codes, the cart total sometimes shows negative values. Issue appears when percentage and fixed-amount discounts are combined.',
        projectId: 'project-1',
        assignedTo: 'person-3',
        reportedBy: 'person-1',
        priority: 'High',
        status: 'Open',
        createdDate: '2026-04-13',
        targetDate: '2026-04-19'
    },
    {
        id: 'issue-11',
        summary: 'Dark mode toggle not persisting across sessions',
        description: 'Users report that dark mode preference is not saved. The setting resets to light mode on every page refresh.',
        projectId: 'project-3',
        assignedTo: 'person-2',
        reportedBy: 'person-4',
        priority: 'Low',
        status: 'Open',
        createdDate: '2026-04-14',
        targetDate: '2026-04-25'
    },
    {
        id: 'issue-12',
        summary: 'File upload progress bar stuck at 99%',
        description: 'When uploading large files (>10MB), the progress bar gets stuck at 99% even after upload completes. Files are successfully uploaded despite the UI issue.',
        projectId: 'project-3',
        assignedTo: 'person-2',
        reportedBy: 'person-1',
        priority: 'Low',
        status: 'Resolved',
        createdDate: '2026-03-25',
        targetDate: '2026-04-08',
        resolvedDate: '2026-04-07',
        resolutionSummary: 'Fixed progress calculation logic to properly handle multipart upload completion events. Added proper state cleanup after upload finishes.'
    },
    {
        id: 'issue-13',
        summary: 'Database connection pool exhaustion',
        description: 'API server occasionally runs out of database connections during peak traffic. Connection pool appears to not be releasing connections properly.',
        projectId: 'project-4',
        assignedTo: 'person-6',
        reportedBy: 'person-3',
        priority: 'High',
        status: 'Overdue',
        createdDate: '2026-04-03',
        targetDate: '2026-04-12'
    },
    {
        id: 'issue-14',
        summary: 'Pagination breaks after applying filters',
        description: 'Product listing pagination shows incorrect page numbers when category or price filters are applied. Page 2+ shows no results.',
        projectId: 'project-1',
        assignedTo: 'person-4',
        reportedBy: 'person-5',
        priority: 'Medium',
        status: 'Open',
        createdDate: '2026-04-15',
        targetDate: '2026-04-22'
    },
    {
        id: 'issue-15',
        summary: 'Push notifications not working on iOS',
        description: 'iOS users are not receiving push notifications for order updates. Android notifications work correctly. APNs certificate appears to be valid.',
        projectId: 'project-2',
        assignedTo: 'person-1',
        reportedBy: 'person-5',
        priority: 'Medium',
        status: 'Open',
        createdDate: '2026-04-07',
        targetDate: '2026-04-21'
    }
];

// Complete initial data structure
const seedData = {
    projects: initialProjects,
    people: initialPeople,
    issues: initialIssues,
    lastUpdated: new Date().toISOString()
};

/**
 * Initialize the bug tracker data
 * Loads from localStorage if available, otherwise uses seed data
 */
function initializeData() {
    const storageKey = getStorageKey();
    const existingData = getFromLocalStorage(storageKey);
    
    if (existingData) {
        return existingData;
    }
    
    // No existing data, use seed data
    saveToLocalStorage(storageKey, seedData);
    return seedData;
}

/**
 * Get all data from localStorage
 */
function getAllData() {
    const storageKey = getStorageKey();
    const data = getFromLocalStorage(storageKey);
    return data || seedData;
}

/**
 * Save all data to localStorage
 */
function saveAllData(data) {
    const storageKey = getStorageKey();
    const updatedData = {
        ...data,
        lastUpdated: new Date().toISOString()
    };
    return saveToLocalStorage(storageKey, updatedData);
}

// ============================================
// PROJECT OPERATIONS
// ============================================

/**
 * Get all projects
 */
function getAllProjects() {
    const data = getAllData();
    return data.projects;
}

/**
 * Get a project by ID
 */
function getProjectById(id) {
    const projects = getAllProjects();
    return projects.find(p => p.id === id);
}

/**
 * Add a new project
 */
function addProject(project) {
    const data = getAllData();
    data.projects.push(project);
    return saveAllData(data);
}

/**
 * Update a project
 */
function updateProject(id, updates) {
    const data = getAllData();
    const index = data.projects.findIndex(p => p.id === id);
    
    if (index === -1) return false;
    
    data.projects[index] = { ...data.projects[index], ...updates };
    return saveAllData(data);
}

/**
 * Delete a project
 */
function deleteProject(id) {
    const data = getAllData();
    data.projects = data.projects.filter(p => p.id !== id);
    return saveAllData(data);
}

// ============================================
// PEOPLE OPERATIONS
// ============================================

/**
 * Get all people
 */
function getAllPeople() {
    const data = getAllData();
    return data.people;
}

/**
 * Get a person by ID
 */
function getPersonById(id) {
    const people = getAllPeople();
    return people.find(p => p.id === id);
}

/**
 * Add a new person
 */
function addPerson(person) {
    const data = getAllData();
    data.people.push(person);
    return saveAllData(data);
}

/**
 * Update a person
 */
function updatePerson(id, updates) {
    const data = getAllData();
    const index = data.people.findIndex(p => p.id === id);
    
    if (index === -1) return false;
    
    data.people[index] = { ...data.people[index], ...updates };
    return saveAllData(data);
}

/**
 * Delete a person
 */
function deletePerson(id) {
    const data = getAllData();
    data.people = data.people.filter(p => p.id !== id);
    return saveAllData(data);
}

// ============================================
// ISSUE OPERATIONS
// ============================================

/**
 * Get all issues
 */
function getAllIssues() {
    const data = getAllData();
    return data.issues;
}

/**
 * Get an issue by ID
 */
function getIssueById(id) {
    const issues = getAllIssues();
    return issues.find(i => i.id === id);
}

/**
 * Add a new issue
 */
function addIssue(issue) {
    const data = getAllData();
    data.issues.push(issue);
    return saveAllData(data);
}

/**
 * Update an issue
 */
function updateIssue(id, updates) {
    const data = getAllData();
    const index = data.issues.findIndex(i => i.id === id);
    
    if (index === -1) return false;
    
    data.issues[index] = { ...data.issues[index], ...updates };
    return saveAllData(data);
}

/**
 * Delete an issue
 */
function deleteIssue(id) {
    const data = getAllData();
    data.issues = data.issues.filter(i => i.id !== id);
    return saveAllData(data);
}

/**
 * Get issues by project ID
 */
function getIssuesByProject(projectId) {
    const issues = getAllIssues();
    return issues.filter(i => i.projectId === projectId);
}

/**
 * Get issues assigned to a person
 */
function getIssuesByAssignee(personId) {
    const issues = getAllIssues();
    return issues.filter(i => i.assignedTo === personId);
}

/**
 * Get issues by status
 */
function getIssuesByStatus(status) {
    const issues = getAllIssues();
    return issues.filter(i => i.status === status);
}

/**
 * Get issues by priority
 */
function getIssuesByPriority(priority) {
    const issues = getAllIssues();
    return issues.filter(i => i.priority === priority);
}

/**
 * Mark an issue as resolved
 */
function resolveIssue(id, resolutionSummary) {
    return updateIssue(id, {
        status: 'Resolved',
        resolvedDate: new Date().toISOString().split('T')[0],
        resolutionSummary: resolutionSummary
    });
}

/**
 * Check and update overdue issues
 * Issues past their target date that are not resolved should be marked as overdue
 */
function updateOverdueIssues() {
    const data = getAllData();
    const today = new Date().toISOString().split('T')[0];
    let updated = false;
    
    data.issues.forEach((issue, index) => {
        if (issue.status !== 'Resolved' && issue.targetDate < today && issue.status !== 'Overdue') {
            data.issues[index].status = 'Overdue';
            updated = true;
        }
    });
    
    if (updated) {
        return saveAllData(data);
    }
    
    return true;
}

/**
 * localStorage Helper Functions
 * Provides reusable utilities for saving and retrieving data
 */

const STORAGE_KEY = 'bugTrackerData';

/**
 * Save data to localStorage
 * @param {string} key - The key to store data under
 * @param {*} data - The data to store (will be stringified)
 * @returns {boolean} indicating success
 */
function saveToLocalStorage(key, data) {
    try {
        const serialized = JSON.stringify(data);
        localStorage.setItem(key, serialized);
        return true;
    } catch (error) {
        console.error('Error saving to localStorage:', error);
        return false;
    }
}

/**
 * Get data from localStorage
 * @param {string} key - The key to retrieve data from
 * @returns {*} The parsed data or null if not found
 */
function getFromLocalStorage(key) {
    try {
        const serialized = localStorage.getItem(key);
        if (serialized === null) {
            return null;
        }
        return JSON.parse(serialized);
    } catch (error) {
        console.error('Error reading from localStorage:', error);
        return null;
    }
}

/**
 * Remove data from localStorage
 * @param {string} key - The key to remove
 * @returns {boolean} indicating success
 */
function removeFromLocalStorage(key) {
    try {
        localStorage.removeItem(key);
        return true;
    } catch (error) {
        console.error('Error removing from localStorage:', error);
        return false;
    }
}

/**
 * Clear all localStorage data
 * @returns {boolean} indicating success
 */
function clearLocalStorage() {
    try {
        localStorage.clear();
        return true;
    } catch (error) {
        console.error('Error clearing localStorage:', error);
        return false;
    }
}

/**
 * Check if a key exists in localStorage
 * @param {string} key - The key to check
 * @returns {boolean} indicating if key exists
 */
function hasInLocalStorage(key) {
    return localStorage.getItem(key) !== null;
}

/**
 * Get the main storage key for the bug tracker
 * @returns {string}
 */
function getStorageKey() {
    return STORAGE_KEY;
}
