import avocadoImg from '../assets/salad/avocado.svg';
import carrotImg from '../assets/salad/carrot.svg';
import cucumberImg from '../assets/salad/cucumber.svg';
import eggplantImg from '../assets/salad/eggplant.svg';
import lemonImg from '../assets/salad/lemon.svg';
import lettuceImg from '../assets/salad/lettuce.svg';
import oliveImg from '../assets/salad/olive.svg';
import pepperImg from '../assets/salad/pepper.svg';
import testImg from '../assets/salad/test.svg';
import tomatoImg from '../assets/salad/tomato.svg';
import type { SaladItemId } from '../data/saladItems';

interface SaladIconProps {
  id: SaladItemId;
  className?: string;
  alt?: string;
}

const SALAD_ICON_SRC: Record<SaladItemId, string> = {
  olive: oliveImg,
  lemon: lemonImg,
  cucumber: cucumberImg,
  pepper: pepperImg,
  tomato: tomatoImg,
  carrot: carrotImg,
  avocado: avocadoImg,
  eggplant: eggplantImg,
  lettuce: lettuceImg,
  test: testImg,
};

export function SaladIcon({
  id,
  className = 'h-16 w-16',
  alt = '',
}: SaladIconProps) {
  return (
    <img
      src={SALAD_ICON_SRC[id]}
      alt={alt}
      aria-hidden={alt === '' ? true : undefined}
      draggable={false}
      className={`${className} select-none object-contain`}
    />
  );
}
