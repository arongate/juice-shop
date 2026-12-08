/*
 * Copyright (c) 2014-2026 Bjoern Kimminich & the OWASP Juice Shop contributors.
 * SPDX-License-Identifier: MIT
 */

import { type Request, type Response, type NextFunction } from 'express'

import { CategoryModel } from '../models/category'
import { ProductCategoryModel } from '../models/productCategory'
import { ProductModel } from '../models/product'

export function listCategories () {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const categories = await CategoryModel.findAll({ order: [['name', 'ASC']] })
      const links = await ProductCategoryModel.findAll({
        include: [{ model: ProductModel, attributes: ['id'], required: true }]
      })
      const productIdsByCategory = new Map<number, number[]>()
      for (const link of links) {
        const ids = productIdsByCategory.get(link.CategoryId) ?? []
        ids.push(link.ProductId)
        productIdsByCategory.set(link.CategoryId, ids)
      }
      const data = categories
        .filter(category => productIdsByCategory.has(category.id))
        .map(category => ({
          id: category.id,
          name: req.__(category.name),
          slug: category.slug,
          productIds: productIdsByCategory.get(category.id)!
        }))
      res.json({ status: 'success', data })
    } catch (error: unknown) {
      next(error)
    }
  }
}
