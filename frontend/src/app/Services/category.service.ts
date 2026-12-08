/*
 * Copyright (c) 2014-2026 Bjoern Kimminich & the OWASP Juice Shop contributors.
 * SPDX-License-Identifier: MIT
 */

import { environment } from '../../environments/environment'
import { Injectable, inject } from '@angular/core'
import { HttpClient } from '@angular/common/http'
import { catchError, map } from 'rxjs/operators'
import { type Category } from '../Models/category.model'
import { type Observable } from 'rxjs'

@Injectable({
  providedIn: 'root'
})
export class CategoryService {
  private readonly http = inject(HttpClient)

  private readonly host = environment.hostServer + '/rest/products/categories'

  list (): Observable<Category[]> {
    return this.http.get(this.host).pipe(map((response: any) => response.data as Category[]), catchError((err) => { throw err }))
  }
}
