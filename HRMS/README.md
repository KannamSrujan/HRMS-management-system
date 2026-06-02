# Employee Management System (EMS)

## Project Overview

Employee Management System (EMS) is a full-stack enterprise application developed to streamline Human Resource Management operations including All these features:

* Employee Management
* Authentication & Authorization
* Asset Management
* Leave Management
* Payroll Management
* Dashboard Analytics
* Bulk Employee Onboarding
* Email Notification System

The application follows a modern client-server architecture using Spring Boot for backend services and React (Vite) for frontend development.

---

# Technology Stack

## Backend

* Java 21
* Spring Boot
* Spring Security
* JWT Authentication
* Spring Data JPA
* Hibernate
* MySQL
* Lombok
* Java Mail Sender
* Apache POI
* OpenPDF

## Frontend

* React.js (Vite)
* Tailwind CSS
* Zustand
* Axios
* React Router DOM
* Recharts

---

# Implemented Modules

---

# Task 1: Authentication & Authorization Module

## Features Implemented

### User Authentication

* JWT Based Authentication
* Secure Login System
* Role Based Access Control

### Roles

* ADMIN
* EMPLOYEE

### Password Management

* Forgot Password
* Reset Password
* First Login Password Change
* Password Encryption using BCrypt

### Security

* Spring Security Integration
* JWT Authentication Filter
* Protected API Endpoints
* Role-Based Route Protection

---

# Task 2: Employee Management Module

## Features Implemented

### Employee CRUD Operations

* Add Employee
* Update Employee
* Delete Employee
* View Employee Details
* Employee Listing

### Employee Information

* Name
* Email
* Phone
* Address
* Department
* Salary
* Gender
* Joining Date
* Employment Status

### User Creation

Whenever an employee is created:

* User Account is automatically generated
* Temporary Password is generated
* Login Credentials are emailed

---

# Task 3: Email Notification System

## Employee Onboarding Emails

Automatically sends:

* Employee Credentials
* Temporary Password
* Login Instructions

## Password Reset Emails

* Temporary Password Delivery
* Security Notifications

## Leave Request Emails

### Admin Notification

When employee applies leave:

* Admin receives email

### Employee Notification

When admin reviews leave:

* Employee receives:

  * Approved Notification
  * Rejected Notification

## Bulk Email Support

Implemented asynchronous email sending for:

* Employee onboarding
* Bulk employee creation

---

# Task 4: Asset Management Module

## Database Design

### Asset Entity

Fields:

* Id
* Name
* Type
* Tracking Id
* Specifications
* Status
* Date Given
* Submission Date
* Employee Reference

## Relationship

Employee (1) → (Many) Assets

One employee can own multiple assets.

## Asset Status Workflow

### GIVEN

Default status when asset is assigned.

### IN_REPAIR

Asset is currently under maintenance.

### SUBMITTED

Asset returned by employee.

## Features

### Admin

* Add Asset
* View Employee Assets
* Manage Asset Status

### Employee

* View Assigned Assets

### UI Features

* Asset Tooltips
* Asset Status Indicators
* Employee Profile Asset View

---

# Task 5: Leave Request Management System

## Leave Lifecycle

### Employee

Can:

* Apply Leave
* View Leave History

### Admin

Can:

* View Leave Inbox
* Approve Leave
* Reject Leave

## Leave Workflow

Employee Applies Leave
↓
Admin Receives Email
↓
Admin Reviews Request
↓
Employee Receives Status Email

## Leave Status

* PENDING
* APPROVED
* REJECTED

## Features

### Validation

* Date Validation
* Leave Duration Calculation

### Notifications

* Admin Notification Email
* Employee Status Notification Email

---

# Task 6: Bulk Employee Upload System

## Purpose

Reduce manual employee onboarding effort.

## Supported File Formats

* CSV
* XLSX

## Features

### Bulk Upload Endpoint

POST /api/employees/bulk-upload

### File Processing

* Parse File
* Validate Records
* Generate Temporary Passwords
* Create User Accounts
* Create Employee Records

### Database Optimization

Implemented Hibernate Batch Processing:

* JDBC Batch Inserts
* Ordered Inserts
* Optimized Save Operations

### Email Optimization

Bulk employee emails sent asynchronously.

## Response Summary

Returns:

* Total Records
* Successful Records
* Failed Records
* Processing Message

---

# Task 7: Payroll Management Module

## Payroll Entity

### Earnings

* Basic Salary
* HRA

### Deductions

* PF
* PT
* BT
* EST
* Insurance

## Calculations

### Gross Salary

Gross = Basic + HRA

### Net Salary

Net = Gross - Deductions

## Features

### Admin

* Create Payroll
* Manage Payroll Records
* View Payroll History

### Employee

* View Payroll Records
* Download Payslips

## PDF Generation

Implemented PDF Payslip Generation.

### Contains

* Employee Information
* Salary Breakdown
* Deductions
* Gross Salary
* Net Salary

---

# Task 8: Dashboard Analytics System

## Backend Analytics APIs

### Admin Dashboard

GET /api/dashboard/admin

Provides:

### Employee Analytics

* Total Employees
* Active Employees
* Recently Joined Employees
* Department Distribution
* Employee Status Distribution

### Asset Analytics

* Total Assets
* Assets by Status
* Assets by Type

### Leave Analytics

* Total Leave Requests
* Pending Leaves
* Leave Status Distribution
* Leave Type Distribution

### Payroll Analytics

* Total Payroll Records
* Gross Salary Summary
* Net Salary Summary
* Deduction Summary
* Monthly Payroll Statistics

---

### Employee Dashboard

GET /api/dashboard/employee

Provides:

* Profile Summary
* Asset Summary
* Leave Summary
* Payroll Summary
* Recent Payroll Records

Security is based on authenticated user email and does not expose other employee data.

---

# Task 9: Frontend Dashboard Experience

## Admin Dashboard

Implemented:

### Dashboard Sections

* Employee Analytics
* Asset Analytics
* Leave Analytics
* Payroll Analytics

### Components

* Metric Cards
* Analytics Charts
* Dashboard Tabs

### Visual Features

* Responsive Layout
* Modern Tailwind Design
* Interactive Charts
* Operational Analytics View

---

## Employee Dashboard

Implemented:

### Personal Summary

* Employee Information
* Assets Overview
* Leave Overview
* Payroll Overview

### Recent Activity

* Recent Payroll Records
* Leave Status Information

### Security

Employee only sees their own records.

---

# UI/UX Improvements

## Dashboard Layout

Implemented:

* Responsive Sidebar
* Top Navigation Bar
* Dashboard Containers
* Mobile Friendly Navigation

## Sidebar

Role Based Navigation

### Admin Menu

* Dashboard
* Employees
* Assets
* Payroll
* Leaves

### Employee Menu

* Dashboard
* My Assets
* My Payroll
* My Leaves

## Design Improvements

* Gradient Elements
* Hover Animations
* Modern Cards
* Responsive Grid Layouts
* Clean Dashboard Experience

---

# Current Project Status

## Backend

Status: Completed

Modules Completed:

* Authentication
* Employee Management
* Asset Management
* Leave Management
* Payroll Management
* Dashboard Analytics
* Bulk Employee Upload
* Email Notifications

---

## Frontend

Status: In Progress

Completed:

* Authentication UI
* Employee Management UI
* Asset Management UI
* Leave Management UI
* Payroll UI
* Dashboard Components
* Admin Dashboard
* Employee Dashboard
* Sidebar Navigation Updates

Remaining:

* Final Dashboard Integration Testing
* Chart Rendering Verification
* Responsive UI Fine-Tuning
* End-to-End Testing

---

# Future Enhancements

* Attendance Management
* Performance Reviews
* Organization Hierarchy
* Advanced Payroll Reports
* Audit Logs
* Export to Excel
* Advanced Analytics Dashboard
* Real-Time Notifications
* Employee Self-Service Portal Enhancements

---

# Author

Developed as a Full Stack HRMS / EMS platform using Spring Boot and React following enterprise application architecture and industry-standard practices.
