import { Component, computed, model } from '@angular/core';
import { hexToHSV, hsvToHex } from '../shared/conversions';

@Component({
  selector: 'inline-color-picker',
  imports: [],
  templateUrl: './inline-color-picker.html',
  styleUrl: './inline-color-picker.scss',
})
export class InlineColorPicker {
  readonly color = model.required<string>();

  readonly hsv = computed(() => {
    // todo detect color type here, for now assuming hex only
    if (!this.color().startsWith('#')) {
      throw new Error('Invalid color picker');
    }

    return hexToHSV(this.color());
  });

  handleHueChange(newHue: string) {
    this.color.set(
      hsvToHex({
        ...this.hsv(),
        h: parseInt(newHue),
      }),
    );
  }
}
