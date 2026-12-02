import type { Props as UTagProps, Emits as UTagEmits, Slots as UTagSlots } from './UTag.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    UTag?: UiloComponentDefault<UTagProps, UTagEmits, UTagSlots>;
  }
}
