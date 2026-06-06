This backend provides comprehensive APIs for ISO Standard Management, User Management, and Authentication. Below is the complete list of all available APIs with detailed request/response specifications.

🔐 Authentication APIs
POST /auth/register
Register a new user account

Request Body:

JSON
{
  "email": "user@example.com",        // Required, valid email
  "password": "securePassword123",    // Required, min 8 characters
  "username": "john_doe",             // Required
  "firstName": "John",                // Required
  "lastName": "Doe"                   // Required
}
Response (201 Created):

JSON
{
  "code": 0,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": 1,
      "username": "john_doe",
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "phoneNumber": null,
      "jobTitle": null,
      "status": "ACTIVE",
      "createdAt": "2026-06-01 10:30:45",
      "lastLoginAt": null,
      "kcId": "keycloak-user-id-123"
    },
    "keycloak_user": { /* keycloak user data */ }
  }
}
Error Responses:

409 CONFLICT - User already registered
JSON
{
  "code": 3001,
  "message": "User already registered",
  "data": { "email": "user@example.com" }
}
POST /auth/login
Authenticate user and retrieve JWT access token

Request Body:

JSON
{
  "email": "user@example.com",        // Required, valid email
  "password": "securePassword123"     // Required, min 8 characters
}
Response (200 OK):

JSON
{
  "code": 0,
  "message": "Success",
  "data": {
    "user": {
      "id": 1,
      "username": "john_doe",
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "phoneNumber": "1234567890",
      "jobTitle": "Manager",
      "status": "ACTIVE",
      "createdAt": "2026-06-01 10:30:45",
      "lastLoginAt": "2026-06-01 11:45:30",
      "kcId": "keycloak-user-id-123"
    },
    "accessToken": "eyJhbGciOiJSUzI1NiIsInR5cCIgOiAiSldUIiwia2lkIiA6ICJrZXkxIn0...",
    "type": "Bearer"
  }
}
Error Responses:

401 UNAUTHORIZED - Invalid credentials
JSON
{
  "code": 3000,
  "message": "Email or password incorrect",
  "data": { "email": "user@example.com" }
}
👥 User Management APIs
GET /user
Retrieve list of users (role-based filtering)

Headers Required:

Code
Authorization: Bearer <accessToken>
Response (200 OK):

JSON
{
  "code": 0,
  "message": "User list fetched successfully",
  "data": [
    {
      "id": 1,
      "username": "john_doe",
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "phoneNumber": "1234567890",
      "jobTitle": "Manager",
      "status": "ACTIVE",
      "createdAt": "2026-06-01 10:30:45",
      "lastLoginAt": "2026-06-01 11:45:30",
      "kcId": "keycloak-user-id-123"
    },
    {
      "id": 2,
      "username": "jane_smith",
      "email": "jane@example.com",
      "firstName": "Jane",
      "lastName": "Smith",
      "phoneNumber": "9876543210",
      "jobTitle": "Developer",
      "status": "ACTIVE",
      "createdAt": "2026-06-01 11:00:00",
      "lastLoginAt": "2026-06-01 12:00:00",
      "kcId": "keycloak-user-id-124"
    }
  ]
}
Note: Admins see all users; non-admins see only users in their organizations.

GET /user/{userId}
Retrieve specific user details

Path Parameters:

userId (Long) - User ID
Headers Required:

Code
Authorization: Bearer <accessToken>
Response (200 OK):

JSON
{
  "code": 0,
  "message": "User list fetched successfully",
  "data": {
    "users": [
      {
        "id": 1,
        "username": "john_doe",
        "email": "user@example.com",
        "firstName": "John",
        "lastName": "Doe",
        "phoneNumber": "1234567890",
        "jobTitle": "Manager",
        "status": "ACTIVE",
        "createdAt": "2026-06-01 10:30:45",
        "lastLoginAt": "2026-06-01 11:45:30",
        "kcId": "keycloak-user-id-123"
      }
    ]
  }
}
PUT /user
Update current user's profile

Headers Required:

Code
Authorization: Bearer <accessToken>
Request Body:

JSON
{
  "username": "john_doe_new",      // Optional
  "firstName": "John",              // Optional
  "lastName": "Doe",                // Optional
  "phoneNumber": "1234567890",     // Optional
  "jobTitle": "Senior Manager"      // Optional
}
Response (200 OK):

JSON
{
  "code": 0,
  "message": "User info updated successfully",
  "data": {
    "user": {
      "id": 1,
      "username": "john_doe_new",
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "phoneNumber": "1234567890",
      "jobTitle": "Senior Manager",
      "status": "ACTIVE",
      "createdAt": "2026-06-01 10:30:45",
      "lastLoginAt": "2026-06-01 11:45:30",
      "kcId": "keycloak-user-id-123"
    }
  }
}
PUT /user/{userId}
Update specific user (Admin only)

Path Parameters:

userId (Long) - User ID to update
Headers Required:

Code
Authorization: Bearer <accessToken>
Request Body:

JSON
{
  "username": "john_doe_updated",  // Optional
  "firstName": "John",              // Optional
  "lastName": "Doe",                // Optional
  "phoneNumber": "1234567890",     // Optional
  "jobTitle": "Senior Manager"      // Optional
}
Response (200 OK):

JSON
{
  "code": 0,
  "message": "User info updated successfully",
  "data": {
    "user": {
      "id": 1,
      "username": "john_doe_updated",
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "phoneNumber": "1234567890",
      "jobTitle": "Senior Manager",
      "status": "ACTIVE",
      "createdAt": "2026-06-01 10:30:45",
      "lastLoginAt": "2026-06-01 11:45:30",
      "kcId": "keycloak-user-id-123"
    }
  }
}
📋 ISO Standards Management APIs
GET /iso-standards
Retrieve all ISO standards

Response (200 OK):

JSON
[
  {
    "id": 1,
    "uuid": "550e8400-e29b-41d4-a716-446655440000",
    "code": "ISO 9001",
    "classification_code": "03.100.01",
    "title": "Quality management systems",
    "description": "Requirements for quality management systems",
    "version": "2015",
    "publishedDate": "2015-09-23",
    "createdAt": "2026-06-01 10:30:45"
  },
  {
    "id": 2,
    "uuid": "550e8400-e29b-41d4-a716-446655440001",
    "code": "ISO 14001",
    "classification_code": "13.020.01",
    "title": "Environmental management systems",
    "description": "Requirements for environmental management systems",
    "version": "2015",
    "publishedDate": "2015-09-15",
    "createdAt": "2026-06-01 11:00:00"
  }
]
GET /iso-standards/{id}
Retrieve specific ISO standard by ID

Path Parameters:

id (Long) - ISO Standard ID
Response (200 OK):

JSON
{
  "id": 1,
  "uuid": "550e8400-e29b-41d4-a716-446655440000",
  "code": "ISO 9001",
  "classification_code": "03.100.01",
  "title": "Quality management systems",
  "description": "Requirements for quality management systems",
  "version": "2015",
  "publishedDate": "2015-09-23",
  "createdAt": "2026-06-01 10:30:45"
}
Error Response:

404 NOT FOUND - Standard not found
POST /iso-standards
Create new ISO standard

Request Body:

JSON
{
  "code": "ISO 27001",              // Required, max 20 chars
  "classification_code": "35.030",  // Required, max 50 chars
  "title": "Information Security",  // Required
  "description": "Information security management systems", // Optional
  "version": "2022",                // Optional, max 20 chars
  "publishedDate": "2022-10-25"     // Optional (YYYY-MM-DD format)
}
Response (201 Created):

JSON
{
  "id": 3,
  "uuid": "550e8400-e29b-41d4-a716-446655440002",
  "code": "ISO 27001",
  "classification_code": "35.030",
  "title": "Information Security",
  "description": "Information security management systems",
  "version": "2022",
  "publishedDate": "2022-10-25",
  "createdAt": "2026-06-01 12:30:45"
}
PUT /iso-standards/{id}
Update ISO standard

Path Parameters:

id (Long) - ISO Standard ID
Request Body:

JSON
{
  "code": "ISO 27001",              // Optional
  "classification_code": "35.030",  // Optional
  "title": "Information Security",  // Optional
  "description": "Updated description", // Optional
  "version": "2022",                // Optional
  "publishedDate": "2022-10-25"     // Optional
}
Response (200 OK):

JSON
{
  "id": 3,
  "uuid": "550e8400-e29b-41d4-a716-446655440002",
  "code": "ISO 27001",
  "classification_code": "35.030",
  "title": "Information Security",
  "description": "Updated description",
  "version": "2022",
  "publishedDate": "2022-10-25",
  "createdAt": "2026-06-01 12:30:45"
}
DELETE /iso-standards/{id}
Delete ISO standard

Path Parameters:

id (Long) - ISO Standard ID
Response (204 No Content):

Code
No body
Error Response:

404 NOT FOUND - Standard not found
📄 Data Models Reference
User Model
JSON
{
  "id": 1,                          // Long - Primary key
  "username": "john_doe",           // String, max 120, unique
  "email": "user@example.com",      // String, max 120, unique, valid email
  "firstName": "John",              // String, max 120
  "lastName": "Doe",                // String, max 120
  "phoneNumber": "1234567890",      // String, max 120, optional
  "jobTitle": "Manager",            // String, max 120, optional
  "status": "ACTIVE",               // Enum: ACTIVE, INACTIVE, SUSPENDED
  "createdAt": "2026-06-01 10:30:45", // Timestamp, auto-set
  "lastLoginAt": "2026-06-01 11:45:30", // Timestamp, auto-updated
  "kcId": "keycloak-id-123"         // String, max 120, auto-set
}
Organization Model
JSON
{
  "id": 1,                          // Long - Primary key
  "kcUuid": "organization-uuid",    // String, unique, auto-generated
  "name": "ACME Corporation",       // String
  "userCount": 50,                  // Integer
  "industry": "Technology",         // String, max 120
  "createdAt": "2026-06-01 10:30:45" // Timestamp, auto-set
}
Role Model
JSON
{
  "id": 1,                          // Long - Primary key
  "name": "ROLE_ADMIN",             // Enum: ROLE_ADMIN, ROLE_USER, ROLE_MANAGER
  "description": "Administrator role", // String, max 255
  "actionRoles": "read,write,delete", // String, max 255
}
IsoStandard Model
JSON
{
  "id": 1,                          // Long - Primary key
  "uuid": "550e8400-...",           // String, unique, auto-generated
  "code": "ISO 9001",               // String, max 20
  "classification_code": "03.100.01", // String, max 50
  "title": "Quality management",    // String, required
  "description": "Requirements...",  // String, optional
  "version": "2015",                // String, max 20
  "publishedDate": "2015-09-23",    // LocalDate (YYYY-MM-DD)
  "createdAt": "2026-06-01 10:30:45" // Timestamp, auto-set
}
IsoClause Model
JSON
{
  "id": 1,                          // Long - Primary key
  "uuid": "clause-uuid-...",        // String, unique, auto-generated
  "standard": { /* IsoStandard */ }, // ManyToOne relationship
  "parentClause": { /* IsoClause */ }, // Self-referencing ManyToOne
  "subClauses": [ /* List<IsoClause> */ ], // OneToMany relationship
  "clauseNumber": "4.1.1",          // String, max 20 (e.g., "4", "4.1")
  "title": "Clause Title",          // String
  "description": "Clause description", // String
  "createdAt": "2026-06-01 10:30:45" // Timestamp, auto-set
}
IsoTerminology Model
JSON
{
  "id": 1,                          // Long - Primary key
  "uuid": "term-uuid-...",          // String, unique, auto-generated
  "standard": { /* IsoStandard */ }, // ManyToOne relationship
  "termNumber": "3.1",              // String, max 20
  "termMn": "Mongol term",          // String, Mongolian term
  "termEn": "English term",         // String, English term
  "definitionMn": "Mongol definition", // String, Mongolian definition
  "definitionEn": "English definition", // String, English definition
  "createdAt": "2026-06-01 10:30:45" // Timestamp, auto-set
}
General Response Wrapper
All API responses follow this standard format:

JSON
{
  "code": 0,                        // Integer: 0 for success, non-zero for errors
  "message": "Success",             // String: Human-readable message
  "data": {}                        // Object/Array: Response payload (null on errors)
}
🔑 Authentication
All protected endpoints require the Authorization header with JWT Bearer token:

Code
Authorization: Bearer <accessToken>
Token obtained from:

POST /auth/login response → data.accessToken
Token Type: Bearer JWT (from Keycloak)

📊 Error Codes Reference
Code	Message	HTTP Status	Description
0	Success	200/201	Successful operation
1000	Query execution failed	500	Database query error
1001	Failed to retrieve user	500	User retrieval error
2000	JSON serialization failed	500	Serialization error
3000	Email or password incorrect	401	Invalid login credentials
3001	User already registered	409	Duplicate user registration
3100	User is not admin	403	Insufficient permissions
3101	User not found	404	User does not exist
4000	Keycloak user creation failed	500	User creation in Keycloak failed
🎯 Key Features
✅ Authentication: Keycloak OAuth2 integration
✅ User Management: Role-based access control (RBAC)
✅ ISO Standards: Full CRUD operations
✅ ISO Clauses: Hierarchical clause management
✅ ISO Terminology: Bilingual (English/Mongolian) terminology
✅ Organizations: Multi-tenant support
✅ Timestamps: Automatic created_at and last_login_at tracking