import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PopupImage } from './popup-image';

describe('PopupImage', () => {
  let component: PopupImage;
  let fixture: ComponentFixture<PopupImage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PopupImage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PopupImage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
