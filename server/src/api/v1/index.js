import { Router } from 'express'

// ── Module Routers ────────────────────────────────────────────
// Uncomment each router as the module is implemented:
// import authRouter    from '../../modules/auth/auth.routes.js'
// import firmsRouter   from '../../modules/firms/firms.routes.js'
// import usersRouter   from '../../modules/users/users.routes.js'
// import reviewsRouter from '../../modules/reviews/reviews.routes.js'
// import compareRouter from '../../modules/compare/compare.routes.js'

const router = Router()

// ── v1 route registry ─────────────────────────────────────────
// router.use('/auth',    authRouter)
// router.use('/firms',   firmsRouter)
// router.use('/users',   usersRouter)
// router.use('/reviews', reviewsRouter)
// router.use('/compare', compareRouter)

router.get('/', (_req, res) => {
  res.json({
    success: true,
    version: 'v1',
    service: 'TradeOS API',
    endpoints: ['/auth', '/firms', '/users', '/reviews', '/compare'],
  })
})

export default router
