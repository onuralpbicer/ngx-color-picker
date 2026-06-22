import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NgxColorPicker } from './ngx-color-picker';

describe('NgxColorPicker', () => {
  let component: NgxColorPicker;
  let fixture: ComponentFixture<NgxColorPicker>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NgxColorPicker],
    }).compileComponents();

    fixture = TestBed.createComponent(NgxColorPicker);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
