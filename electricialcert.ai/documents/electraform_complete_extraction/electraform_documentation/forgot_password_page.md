# Forgot Password Page Documentation

## Page Overview
**URL:** https://admin.electraform.co.uk/user/forgot-password
**Title:** electraform | Forgot password
**Purpose:** Allow users to reset their password when they cannot remember it.

## Navigation Elements

### Top Navigation Bar
- **Sign-up** - Navigate to account creation page
- **Log-in** - Return to login page

## Page-Specific Elements

### Password Reset Form
- **Please enter your email address** - Input field for account email
- **Send reset email** - Button to submit the password reset request

### Visual Elements
- Clean, focused interface
- Minimal design focusing on the email input
- Consistent styling with other authentication pages
- Form validation indicators (not visible in current state)

## Functional Elements
- Email validation
- Password reset workflow initiation
- Email delivery system for reset instructions
- Form validation and error handling
- Navigation between authentication pages

## Process Flow
1. User enters registered email address
2. System validates email format and existence in database
3. User submits the form via "Send reset email" button
4. System generates password reset token and sends email
5. User receives email with instructions to complete password reset
6. User follows link in email to create new password (not visible in current view)
