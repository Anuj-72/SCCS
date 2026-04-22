// ===================================================================
// SCCS Backend — Authentication Module (PSEUDOCODE)
// Handles: Signup, Login, Logout, Token Refresh, Password Reset
// Security: bcrypt hashing, JWT access + refresh tokens, RBAC
// ===================================================================

// ===================================================================
// SIGNUP — POST /api/auth/signup
// ===================================================================
FUNCTION signup(req, res):
  EXTRACT { name, email, password } FROM req.body

  // Validate input
  IF NOT isValidEmail(email):
    THROW ValidationError('Invalid email format')
  IF password.length < 8:
    THROW ValidationError('Password must be at least 8 characters')

  // Check if user exists
  existingUser = AWAIT prisma.user.findUnique({ where: { email } })
  IF existingUser:
    THROW ConflictError('Email already registered')

  // Hash password with bcrypt (12 rounds)
  hashedPassword = AWAIT bcrypt.hash(password, BCRYPT_ROUNDS)

  // Create user
  user = AWAIT prisma.user.create({
    data: {
      name,
      email,
      password_hash: hashedPassword,
      role: 'user',                       // Default role
      created_at: new Date()
    }
  })

  // Generate tokens
  accessToken  = generateAccessToken(user)
  refreshToken = generateRefreshToken(user)

  // Store refresh token in httpOnly cookie
  res.cookie('refreshToken', refreshToken, {
    httpOnly: true,
    secure: true,                         // HTTPS only
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000      // 7 days
  })

  RETURN res.status(201).json({
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
    accessToken
  })

// ===================================================================
// LOGIN — POST /api/auth/login
// ===================================================================
FUNCTION login(req, res):
  EXTRACT { email, password } FROM req.body

  // Find user
  user = AWAIT prisma.user.findUnique({ where: { email } })
  IF NOT user:
    THROW AuthError('Invalid credentials')

  // Verify password
  isValid = AWAIT bcrypt.compare(password, user.password_hash)
  IF NOT isValid:
    THROW AuthError('Invalid credentials')

  // Generate tokens
  accessToken  = generateAccessToken(user)
  refreshToken = generateRefreshToken(user)

  // Set refresh token cookie
  res.cookie('refreshToken', refreshToken, { httpOnly: true, secure: true, sameSite: 'strict' })

  RETURN res.json({
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
    accessToken
  })

// ===================================================================
// LOGOUT — POST /api/auth/logout
// ===================================================================
FUNCTION logout(req, res):
  // Clear the refresh token cookie
  res.clearCookie('refreshToken')
  // Optionally: add token to blacklist in Redis
  RETURN res.json({ message: 'Logged out successfully' })

// ===================================================================
// REFRESH TOKEN — POST /api/auth/refresh
// ===================================================================
FUNCTION refreshToken(req, res):
  token = req.cookies.refreshToken
  IF NOT token:
    THROW AuthError('No refresh token')

  TRY:
    decoded = jwt.verify(token, JWT_REFRESH_SECRET)
    user = AWAIT prisma.user.findUnique({ where: { id: decoded.userId } })
    IF NOT user:
      THROW AuthError('User not found')

    newAccessToken = generateAccessToken(user)
    RETURN res.json({ accessToken: newAccessToken })
  CATCH:
    THROW AuthError('Invalid refresh token')

// ===================================================================
// JWT TOKEN HELPERS
// ===================================================================
FUNCTION generateAccessToken(user):
  RETURN jwt.sign(
    { userId: user.id, email: user.email, role: user.role },
    JWT_SECRET,
    { expiresIn: '15m' }
  )

FUNCTION generateRefreshToken(user):
  RETURN jwt.sign(
    { userId: user.id },
    JWT_REFRESH_SECRET,
    { expiresIn: '7d' }
  )

// ===================================================================
// AUTH MIDDLEWARE — Protect routes
// ===================================================================
FUNCTION authenticate(req, res, next):
  token = req.headers.authorization?.split(' ')[1]   // Bearer <token>
  IF NOT token:
    THROW AuthError('Authentication required')

  TRY:
    decoded = jwt.verify(token, JWT_SECRET)
    req.user = decoded
    next()
  CATCH:
    THROW AuthError('Invalid or expired token')

// ===================================================================
// RBAC MIDDLEWARE — Role-based access control
// ===================================================================
FUNCTION authorize(...allowedRoles):
  RETURN (req, res, next) => {
    IF NOT allowedRoles.includes(req.user.role):
      THROW ForbiddenError('Insufficient permissions')
    next()
  }

// Usage examples:
// router.GET('/admin',  authenticate, authorize('admin'),       adminHandler)
// router.POST('/upload', authenticate, authorize('user','admin'), uploadHandler)
