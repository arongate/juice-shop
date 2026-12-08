/*
 * Copyright (c) 2014-2026 Bjoern Kimminich & the OWASP Juice Shop contributors.
 * SPDX-License-Identifier: MIT
 */

import { describe, it, before } from 'node:test'
import assert from 'node:assert/strict'
import request from 'supertest'
import type { Express } from 'express'
import { createTestApp } from './helpers/setup'

let app: Express

before(async () => {
  const result = await createTestApp()
  app = result.app
}, { timeout: 60000 })

void describe('/rest/products/categories', () => {
  void it('GET all categories with their product ids', async () => {
    const res = await request(app).get('/rest/products/categories')
    assert.equal(res.status, 200)
    assert.ok(res.headers['content-type']?.includes('application/json'))
    assert.equal(res.body.status, 'success')
    assert.ok(res.body.data.length > 0)
    for (const category of res.body.data) {
      assert.equal(typeof category.id, 'number')
      assert.equal(typeof category.name, 'string')
      assert.match(category.slug, /^[a-z0-9]+(-[a-z0-9]+)*$/)
      assert.ok(Array.isArray(category.productIds) && category.productIds.length > 0)
    }
  })

  void it('GET categories are sorted by name', async () => {
    const res = await request(app).get('/rest/products/categories')
    const names: string[] = res.body.data.map((category: { name: string }) => category.name)
    assert.deepEqual(names, [...names].sort())
  })

  void it('GET categories assign each product to at most one category', async () => {
    const res = await request(app).get('/rest/products/categories')
    const ids: number[] = res.body.data.flatMap((category: { productIds: number[] }) => category.productIds)
    assert.equal(new Set(ids).size, ids.length)
  })

  void it('POST on categories is not supported', async () => {
    const res = await request(app).post('/rest/products/categories').send({ name: 'Hacked' })
    assert.notEqual(res.status, 200)
  })
})
