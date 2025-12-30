import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Addcart } from './addcart';

describe('Addcart', () => {
  let component: Addcart;
  let fixture: ComponentFixture<Addcart>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Addcart]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Addcart);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
