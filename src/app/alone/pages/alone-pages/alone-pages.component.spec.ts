import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlonePagesComponent } from './alone-pages.component';

describe('AlonePagesComponent', () => {
  let component: AlonePagesComponent;
  let fixture: ComponentFixture<AlonePagesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AlonePagesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AlonePagesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
