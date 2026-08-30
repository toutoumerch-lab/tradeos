import * as firmModel from '../../db/models/firm.model.js'
import { BadRequestError } from '../../utils/errors.js'
import { buildComparison } from './compare.logic.js'

/**
 * Build a side-by-side comparison of 2–4 prop firms.
 * Loads the rows, then delegates every rule to compare.logic.js.
 */
export async function compareFirms(firmIds) {
  const firms = await firmModel.findManyByIds(firmIds)

  if (firms.length !== firmIds.length) {
    const found = new Set(firms.map((f) => f.id))
    const missing = firmIds.filter((id) => !found.has(id))
    throw new BadRequestError('One or more firms could not be found', [
      { field: 'firmIds', message: `Unknown or inactive: ${missing.join(', ')}` },
    ])
  }

  // Preserve the caller's ordering so the columns match what they asked for.
  const ordered = firmIds.map((id) => firms.find((f) => f.id === id))
  return buildComparison(ordered)
}
