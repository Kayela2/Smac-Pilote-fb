import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProjectFinancialMonitoring } from './project-financial-monitoring';

describe('ProjectFinancialMonitoring', () => {
  let component: ProjectFinancialMonitoring;
  let fixture: ComponentFixture<ProjectFinancialMonitoring>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectFinancialMonitoring]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProjectFinancialMonitoring);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
