declare module 'embla-carousel-autoplay' {
  import { EmblaCarouselType } from 'embla-carousel';

  interface AutoplayOptions {
    delay?: number;
    stopOnInteraction?: boolean;
  }

  interface AutoplayType {
    name: string;
    options: AutoplayOptions;
    init: (embla: EmblaCarouselType) => void;
    destroy: () => void;
  }

  function Autoplay(options?: AutoplayOptions): AutoplayType;

  export default Autoplay;
}
