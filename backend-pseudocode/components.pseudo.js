// ===================================================================
// SCCS Backend — Component CRUD & Version Management (PSEUDOCODE)
// Endpoints: POST, GET, PUT, DELETE /api/components
// ===================================================================

// ===================================================================
// CREATE COMPONENT — POST /api/components
// Auth: Required (user or admin)
// ===================================================================
FUNCTION createComponent(req, res):
  EXTRACT { name, description, version, language, category_id, code, tags } FROM req.body
  userId = req.user.userId

  // Validate required fields
  VALIDATE_REQUIRED(name, description, version, language, category_id, code)

  // Verify category exists
  category = AWAIT prisma.category.findUnique({ where: { id: category_id } })
  IF NOT category: THROW NotFoundError('Category not found')

  // Create component with tags (transaction)
  component = AWAIT prisma.$transaction(async (tx) => {
    // 1. Create component
    comp = AWAIT tx.component.create({
      data: { name, description, version, language, code, user_id: userId, category_id, status: 'pending' }
    })

    // 2. Resolve or create tags, then link
    FOR EACH tagName IN tags:
      tag = AWAIT tx.tag.upsert({
        where: { name: tagName },
        create: { name: tagName },
        update: {}
      })
      AWAIT tx.componentTag.create({
        data: { component_id: comp.id, tag_id: tag.id }
      })

    // 3. Create initial version entry
    AWAIT tx.versionHistory.create({
      data: { component_id: comp.id, version, changes: 'Initial release', created_at: new Date() }
    })

    RETURN comp
  })

  RETURN res.status(201).json(component)

// ===================================================================
// GET ALL COMPONENTS — GET /api/components
// Auth: None (public)
// Query params: ?page=1&limit=12&sort=downloads&language=React&category=2
// ===================================================================
FUNCTION getAllComponents(req, res):
  EXTRACT { page=1, limit=12, sort='views', language, category } FROM req.query

  // Build filter
  where = { status: 'approved' }
  IF language: where.language = language
  IF category: where.category_id = parseInt(category)

  // Build sort
  orderBy = {}
  SWITCH sort:
    'downloads': orderBy = { downloads: 'desc' }
    'stars':     orderBy = { stars: 'desc' }
    'recent':    orderBy = { updated_at: 'desc' }
    DEFAULT:     orderBy = { views: 'desc' }

  // Query with pagination
  [components, total] = AWAIT prisma.$transaction([
    prisma.component.findMany({
      where, orderBy,
      skip: (page - 1) * limit, take: parseInt(limit),
      include: { category: true, tags: { include: { tag: true } }, user: { select: { id, name, avatar } } }
    }),
    prisma.component.count({ where })
  ])

  RETURN res.json({
    components,
    pagination: { page: parseInt(page), limit: parseInt(limit), total, totalPages: Math.ceil(total / limit) }
  })

// ===================================================================
// GET SINGLE COMPONENT — GET /api/components/:id
// Auth: None (public) — also increments view count
// ===================================================================
FUNCTION getComponentById(req, res):
  id = parseInt(req.params.id)

  component = AWAIT prisma.component.findUnique({
    where: { id },
    include: {
      category: true,
      tags: { include: { tag: true } },
      user: { select: { id, name, avatar } },
      versions: { orderBy: { created_at: 'desc' } }
    }
  })

  IF NOT component: THROW NotFoundError('Component not found')

  // Increment view count (fire-and-forget)
  prisma.component.update({ where: { id }, data: { views: { increment: 1 } } })

  // Log view action
  IF req.user:
    prisma.usageLog.create({ data: { component_id: id, user_id: req.user.userId, action: 'view' } })

  RETURN res.json(component)

// ===================================================================
// UPDATE COMPONENT — PUT /api/components/:id
// Auth: Required (owner or admin)
// ===================================================================
FUNCTION updateComponent(req, res):
  id = parseInt(req.params.id)
  EXTRACT { name, description, version, language, code, tags } FROM req.body

  // Verify ownership
  existing = AWAIT prisma.component.findUnique({ where: { id } })
  IF NOT existing: THROW NotFoundError('Component not found')
  IF existing.user_id !== req.user.userId AND req.user.role !== 'admin':
    THROW ForbiddenError('Not authorized')

  // If version changed, create version history entry
  IF version AND version !== existing.version:
    AWAIT prisma.versionHistory.create({
      data: { component_id: id, version, changes: req.body.changelog || 'Version update' }
    })

  // Update component
  updated = AWAIT prisma.component.update({
    where: { id },
    data: { name, description, version, language, code, updated_at: new Date() }
  })

  RETURN res.json(updated)

// ===================================================================
// DELETE COMPONENT — DELETE /api/components/:id
// Auth: Required (owner or admin)
// ===================================================================
FUNCTION deleteComponent(req, res):
  id = parseInt(req.params.id)

  existing = AWAIT prisma.component.findUnique({ where: { id } })
  IF NOT existing: THROW NotFoundError('Component not found')
  IF existing.user_id !== req.user.userId AND req.user.role !== 'admin':
    THROW ForbiddenError('Not authorized')

  AWAIT prisma.component.delete({ where: { id } })
  RETURN res.json({ message: 'Component deleted' })

// ===================================================================
// DOWNLOAD COMPONENT — POST /api/components/:id/download
// Auth: Optional — tracks download
// ===================================================================
FUNCTION downloadComponent(req, res):
  id = parseInt(req.params.id)

  component = AWAIT prisma.component.findUnique({ where: { id } })
  IF NOT component: THROW NotFoundError('Component not found')

  // Increment download count
  AWAIT prisma.component.update({ where: { id }, data: { downloads: { increment: 1 } } })

  // Log download
  AWAIT prisma.usageLog.create({
    data: { component_id: id, user_id: req.user?.userId || null, action: 'download' }
  })

  RETURN res.json({ code: component.code, filename: `${component.name}.${getExtension(component.language)}` })
