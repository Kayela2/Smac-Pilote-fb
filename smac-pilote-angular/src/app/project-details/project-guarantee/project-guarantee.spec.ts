import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProjectGuarantee } from './project-guarantee';

describe('ProjectGuarantee', () => {
  let component: ProjectGuarantee;
  let fixture: ComponentFixture<ProjectGuarantee>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectGuarantee]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProjectGuarantee);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
