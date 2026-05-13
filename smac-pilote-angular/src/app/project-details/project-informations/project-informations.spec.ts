import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProjectInformations } from './project-informations';

describe('ProjectInformations', () => {
  let component: ProjectInformations;
  let fixture: ComponentFixture<ProjectInformations>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectInformations]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProjectInformations);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
