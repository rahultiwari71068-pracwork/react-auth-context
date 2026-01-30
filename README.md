/****************************************************************************************
 * React Authentication System (Context API)
 *
 * OBJECTIVE
 * -----------------------------------------------------------------------------
 * A simple user authentication system built using React and the Context API.
 * The app allows users to:
 *   - Register
 *   - Login
 *   - Logout
 * And manages authentication state globally.
 *
 ****************************************************************************************/


/****************************************************************************************
 * FEATURES
 * -----------------------------------------------------------------------------
 * - User Registration
 * - User Login
 * - User Logout
 * - Global Authentication State using Context API
 * - Protected Routes (only logged-in users can access)
 * - Basic Form Validation
 * - Material UI (MUI) used for UI components
 *
 ****************************************************************************************/


/****************************************************************************************
 * TECH STACK
 * -----------------------------------------------------------------------------
 * - React
 * - React Router DOM
 * - Context API
 * - Material UI (MUI)
 * - Vite
 *
 ****************************************************************************************/


/****************************************************************************************
 * PROJECT STRUCTURE
 * -----------------------------------------------------------------------------
 *
 * src/
 * │
 * ├── components/
 * │
 * ├── context/
 * │   └── AuthContext.jsx        // Holds global auth state (user, login, logout)
 * │
 * ├── pages/
 * │   ├── Login.jsx              // Login form UI + logic
 * │   ├── Register.jsx           // Registration form UI + logic
 * │   └── Dashboard.jsx          // Protected page (only after login)
 * │
 * ├── routes/
 * │   └── ProtectedRoute.jsx     // Guards private routes
 * │
 * ├── App.jsx                    // App routes & layout
 * └── main.jsx                   // React root entry
 *
 ****************************************************************************************/


/****************************************************************************************
 * AUTHENTICATION FLOW
 * -----------------------------------------------------------------------------
 * 1. Authentication state is stored globally using React Context.
 *
 * 2. When a user logs in or registers:
 *    - The `user` state inside AuthContext is updated.
 *
 * 3. Protected routes:
 *    - If user is NOT authenticated → redirect to Login page.
 *    - If user IS authenticated → allow access.
 *
 * 4. Logout:
 *    - Clears user data from global state.
 *    - User is redirected to Login page.
 *
 ****************************************************************************************/


/****************************************************************************************
 * FORM VALIDATION
 * -----------------------------------------------------------------------------
 * - Email:
 *   - Required
 *   - Must be a valid email format
 *
 * - Password:
 *   - Required
 *   - Cannot be empty
 *
 ****************************************************************************************/


/****************************************************************************************
 * HOW TO RUN THE PROJECT LOCALLY
 * -----------------------------------------------------------------------------
 *
 * STEP 1: Clone the repository
 *   git clone https://github.com/YOUR_USERNAME/react-auth-context.git
 *
 * STEP 2: Navigate to project folder
 *   cd react-auth-context
 *
 * STEP 3: Install dependencies
 *   npm install
 *
 * STEP 4: Start development server
 *   npm run dev
 *
 * STEP 5: Open in browser
 *   http://localhost:5173
 *
 ****************************************************************************************/


/****************************************************************************************
 * NOTES
 * -----------------------------------------------------------------------------
 * - This project uses MOCK authentication logic.
 * - No backend or database is involved.
 * - Ideal for:
 *   - Frontend assignments
 *   - Learning Context API
 *   - Demonstration projects
 *
 ****************************************************************************************/


/****************************************************************************************
 * AUTHOR
 * -----------------------------------------------------------------------------
 * Rahul
 *
 ****************************************************************************************/
