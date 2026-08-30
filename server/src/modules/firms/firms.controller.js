import * as firmsService from './firms.service.js'
import { sendSuccess, sendPaginated } from '../../utils/response.js'

export async function list(req, res, next) {
  try {
    const result = await firmsService.listFirms(req.query)
    sendPaginated(res, result, 'Prop firms fetched')
  } catch (err) {
    next(err)
  }
}

export async function getBySlug(req, res, next) {
  try {
    const firm = await firmsService.getFirmBySlug(req.params.slug)
    sendSuccess(res, firm)
  } catch (err) {
    next(err)
  }
}
