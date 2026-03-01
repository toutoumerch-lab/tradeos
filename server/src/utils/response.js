/**
 * Standardized API response helpers.
 *
 * Usage in a controller:
 *   return sendSuccess(res, data, 'Firms fetched', 200)
 *   return sendError(res, 'Not found', 404)
 */

/**
 * @param {import('express').Response} res
 * @param {*} data
 * @param {string} message
 * @param {number} statusCode
 */
export function sendSuccess(res, data = null, message = 'Success', statusCode = 200) {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
  })
}

/**
 * @param {import('express').Response} res
 * @param {string} message
 * @param {number} statusCode
 * @param {Array} [errors]
 */
export function sendError(res, message = 'Error', statusCode = 500, errors = null) {
  return res.status(statusCode).json({
    success: false,
    message,
    ...(errors && { errors }),
  })
}

/**
 * Paginated response envelope.
 */
export function sendPaginated(res, { data, total, page, limit }, message = 'Success') {
  return res.status(200).json({
    success: true,
    message,
    data,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
      hasNext: page * limit < total,
      hasPrev: page > 1,
    },
  })
}
