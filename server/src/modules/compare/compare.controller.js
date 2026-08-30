import * as compareService from './compare.service.js'
import { sendSuccess } from '../../utils/response.js'

export async function compare(req, res, next) {
  try {
    const result = await compareService.compareFirms(req.body.firmIds)
    sendSuccess(res, result, 'Comparison built')
  } catch (err) {
    next(err)
  }
}
