/*
 * Copyright (c) 2014-2026 Bjoern Kimminich & the OWASP Juice Shop contributors.
 * SPDX-License-Identifier: MIT
 */

import { TranslateModule } from '@ngx-translate/core'
import { type ComponentFixture, TestBed } from '@angular/core/testing'
import { Router, provideRouter } from '@angular/router'
import { of, throwError } from 'rxjs'
import { CategoryFilterComponent } from './category-filter.component'
import { CategoryService } from '../Services/category.service'

const categories = [
    { id: 1, name: 'Apparel', slug: 'apparel', productIds: [3, 4] },
    { id: 2, name: 'Juices', slug: 'juices', productIds: [1, 2] }
]

describe('CategoryFilterComponent', () => {
    let fixture: ComponentFixture<CategoryFilterComponent>
    let component: CategoryFilterComponent
    let categoryService: { list: ReturnType<typeof vi.fn> }
    let router: Router

    async function create () {
        await TestBed.configureTestingModule({
            imports: [TranslateModule.forRoot(), CategoryFilterComponent],
            providers: [provideRouter([{ path: 'search', component: CategoryFilterComponent }]), { provide: CategoryService, useValue: categoryService }]
        }).compileComponents()
        router = TestBed.inject(Router)
        fixture = TestBed.createComponent(CategoryFilterComponent)
        component = fixture.componentInstance
    }

    beforeEach(() => {
        categoryService = { list: vi.fn().mockReturnValue(of(categories)) }
    })

    it('renders an "All" button plus one button per category', async () => {
        await create()
        fixture.detectChanges()
        const buttons = fixture.nativeElement.querySelectorAll('button.category-chip')
        expect(buttons.length).toBe(3)
        expect(buttons[0].getAttribute('aria-pressed')).toBe('true')
        expect(buttons[1].textContent).toContain('Apparel')
    })

    it('emits null initially when no category is in the URL', async () => {
        await create()
        const emitted: (number[] | null)[] = []
        component.categoryChange.subscribe((ids) => emitted.push(ids))
        fixture.detectChanges()
        expect(emitted[emitted.length - 1]).toBeNull()
    })

    it('selects the category given in the URL and emits its product ids', async () => {
        await create()
        await router.navigateByUrl('/search?category=juices')
        const emitted: (number[] | null)[] = []
        component.categoryChange.subscribe((ids) => emitted.push(ids))
        fixture.detectChanges()
        expect(component.selectedSlug).toBe('juices')
        expect(emitted[emitted.length - 1]).toEqual([1, 2])
    })

    it('ignores an unknown category slug', async () => {
        await create()
        await router.navigateByUrl('/search?category=nope')
        fixture.detectChanges()
        expect(component.selectedSlug).toBeNull()
    })

    it('writes the selected category to the URL and keeps other query params', async () => {
        await create()
        await router.navigateByUrl('/search?q=apple')
        fixture.detectChanges()
        component.select(categories[0])
        await fixture.whenStable()
        expect(router.url).toContain('category=apparel')
        expect(router.url).toContain('q=apple')
        expect(component.selectedSlug).toBe('apparel')
    })

    it('clears the category from the URL when "All" is selected', async () => {
        await create()
        await router.navigateByUrl('/search?category=juices')
        fixture.detectChanges()
        component.select(null)
        await fixture.whenStable()
        expect(router.url).not.toContain('category')
        expect(component.selectedSlug).toBeNull()
    })

    it('renders nothing when the category request fails', async () => {
        categoryService.list.mockReturnValue(throwError(() => new Error('boom')))
        await create()
        fixture.detectChanges()
        expect(fixture.nativeElement.querySelectorAll('button').length).toBe(0)
    })
})
