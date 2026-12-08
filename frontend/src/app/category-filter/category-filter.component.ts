/*
 * Copyright (c) 2014-2026 Bjoern Kimminich & the OWASP Juice Shop contributors.
 * SPDX-License-Identifier: MIT
 */

import { ChangeDetectionStrategy, Component, type OnDestroy, type OnInit, inject, output, ChangeDetectorRef } from '@angular/core'
import { NavigationEnd, Router } from '@angular/router'
import { MatButtonModule } from '@angular/material/button'
import { TranslateModule } from '@ngx-translate/core'
import { combineLatest, BehaviorSubject, of, type Subscription } from 'rxjs'
import { catchError, filter, map, startWith } from 'rxjs/operators'
import { CategoryService } from '../Services/category.service'
import { type Category } from '../Models/category.model'

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-category-filter',
  templateUrl: './category-filter.component.html',
  styleUrls: ['./category-filter.component.scss'],
  imports: [MatButtonModule, TranslateModule]
})
export class CategoryFilterComponent implements OnInit, OnDestroy {
  private readonly categoryService = inject(CategoryService)
  private readonly router = inject(Router)
  private readonly cdRef = inject(ChangeDetectorRef)

  public readonly categoryChange = output<number[] | null>()
  public categories: Category[] = []
  public selectedSlug: string | null = null
  private subscription?: Subscription

  ngOnInit () {
    const categories$ = new BehaviorSubject<Category[]>([])
    this.categoryService.list().pipe(catchError(() => of([] as Category[]))).subscribe((categories) => categories$.next(categories))
    const slug$ = this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      startWith(null),
      map(() => (this.router.parseUrl(this.router.url).queryParams.category as string | undefined) ?? null)
    )
    this.subscription = combineLatest([categories$, slug$]).subscribe(([categories, slug]) => {
      this.categories = categories
      const match = categories.find((category) => category.slug === slug)
      this.selectedSlug = match?.slug ?? null
      this.categoryChange.emit(match?.productIds ?? null)
      this.cdRef.detectChanges()
    })
  }

  ngOnDestroy () {
    this.subscription?.unsubscribe()
  }

  select (category: Category | null) {
    void this.router.navigate([], {
      queryParams: { category: category?.slug ?? null },
      queryParamsHandling: 'merge'
    })
  }
}
