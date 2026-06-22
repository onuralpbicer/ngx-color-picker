import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InlineColorPicker } from './inline-color-picker';

describe('InlineColorPicker', () => {
  let component: InlineColorPicker;
  let fixture: ComponentFixture<InlineColorPicker>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InlineColorPicker],
    }).compileComponents();

    fixture = TestBed.createComponent(InlineColorPicker);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
