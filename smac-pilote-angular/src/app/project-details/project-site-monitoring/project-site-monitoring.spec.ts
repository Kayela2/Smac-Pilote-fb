import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProjectSiteMonitoring } from './project-site-monitoring';

describe('ProjectSiteMonitoring', () => {
  let component: ProjectSiteMonitoring;
  let fixture: ComponentFixture<ProjectSiteMonitoring>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectSiteMonitoring]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProjectSiteMonitoring);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
