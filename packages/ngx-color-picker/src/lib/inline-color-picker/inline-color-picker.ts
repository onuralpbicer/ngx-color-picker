import { Component, computed, model, output, signal } from '@angular/core';
import { hexToHSV, hsvToHex } from '../shared/conversions';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'inline-color-picker',
  imports: [JsonPipe],
  templateUrl: './inline-color-picker.html',
  styleUrl: './inline-color-picker.scss',
})
export class InlineColorPicker {
  readonly color = model.required<string>();
  readonly touched = output<void>();

  readonly hsv = computed(() => {
    // todo detect color type here, for now assuming hex only
    if (!this.color().startsWith('#')) {
      throw new Error('Invalid color picker');
    }

    return hexToHSV(this.color());
  });
  readonly colorSelectionStyle = computed(() => {
    const x = this.hsv().s;
    const y = 100 - this.hsv().v;
    return {
      left: `calc(${x}% - 6px)`,
      top: `calc(${y}% - 6px)`,
    };
  });
  private isSelectingColor = signal(false);

  handleHueChange(newHue: string) {
    this.color.set(
      hsvToHex({
        ...this.hsv(),
        h: parseInt(newHue),
      }),
    );
  }

  protected handleColorSectionPointerDown(event: PointerEvent): void {
    this.isSelectingColor.set(true);
    event.preventDefault();
    if (event.currentTarget instanceof HTMLElement) {
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    this.updateColorFromPointer(event);
  }

  protected handleColorSectionPointerMove(event: PointerEvent): void {
    if (!this.isSelectingColor()) {
      return;
    }

    event.preventDefault();
    this.updateColorFromPointer(event);
  }

  protected handleColorSectionPointerUp(event: PointerEvent): void {
    if (!this.isSelectingColor()) {
      return;
    }

    this.isSelectingColor.set(false);
    if (event.currentTarget instanceof HTMLElement) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    this.touched.emit();
  }

  private updateColorFromPointer(event: PointerEvent): void {
    if (!(event.currentTarget instanceof HTMLElement)) {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const x = this.clamp((event.clientX - rect.left) / rect.width, 0, 1);
    const y = this.clamp((event.clientY - rect.top) / rect.height, 0, 1);

    const hsv = {
      h: this.hsv().h,
      s: Math.round(x * 100),
      v: Math.round((1 - y) * 100),
    };

    this.color.set(hsvToHex(hsv));
  }

  private clamp(value: number, min: number, max: number): number {
    return Math.min(Math.max(value, min), max);
  }
}
