/*
 * Copyright (c) 2014-2026 Bjoern Kimminich & the OWASP Juice Shop contributors.
 * SPDX-License-Identifier: MIT
 */

import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing'
import { TestBed } from '@angular/core/testing'
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http'

import { CategoryService } from './category.service'

describe('CategoryService', () => {
    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [CategoryService, provideHttpClient(withInterceptorsFromDi()), provideHttpClientTesting()]
        })
    })

    it('should be created', () => {
        expect(TestBed.inject(CategoryService)).toBeTruthy()
    })

    it('should list categories directly from the rest api', () => {
        const service = TestBed.inject(CategoryService)
        const httpMock = TestBed.inject(HttpTestingController)

        let res
        service.list().subscribe((data) => (res = data))
        const req = httpMock.expectOne('http://localhost:3000/rest/products/categories')
        req.flush({ data: [{ id: 1, name: 'Juices', slug: 'juices', productIds: [1] }] })
        expect(req.request.method).toBe('GET')
        expect(res).toEqual([{ id: 1, name: 'Juices', slug: 'juices', productIds: [1] }])
        httpMock.verify()
    })
})
