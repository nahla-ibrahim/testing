import { TestBed } from '@angular/core/testing';
import { HeroServiceForLab } from '../hero-service/hero.lab.service';
import {
  provideHttpClientTesting,
  HttpTestingController,
} from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideZonelessChangeDetection } from '@angular/core';
import { Ihero } from '../../models/ihero';

describe('hero service (for lab) http testing:', () => {
  let heroService: HeroServiceForLab;
  let httpCtrl: HttpTestingController;
  const heroesUrl = 'http://localhost:3000/heroes';

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideZonelessChangeDetection(),
      ],
    });
    heroService = TestBed.inject(HeroServiceForLab);
    httpCtrl = TestBed.inject(HttpTestingController);
  });

  it('getHeroes function: send request and receive response successfully', () => {
    const mockHeroes: Ihero[] = [
      { id: 10, name: 'bat man', strength: 20 },
      { id: 20, name: 'super man', strength: 50 },
    ];

    heroService.getHeroes().subscribe({
      next: (data) => {
        expect(data.length).toBe(2);
        expect(data).toEqual(mockHeroes);
      },
    });

    const req = httpCtrl.expectOne(heroesUrl);
    expect(req.request.method).toBe('GET');

    req.flush(mockHeroes);
  });

  it('updateHero function: send request and receive response successfully)', () => {
    const mockHero: Ihero = { id: 1, name: 'hero1 (updated)', strength: 10 };

    heroService.updateHero(mockHero).subscribe({
      next: (data) => {
        expect(data).toEqual(mockHero);
      },
    });

    const req = httpCtrl.expectOne(heroesUrl);
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(mockHero);
    req.flush(mockHero);
  });

  afterEach(() => {
    httpCtrl.verify();
  });
});
