import fontData from 'three/examples/fonts/helvetiker_bold.typeface.json';
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js';

export const designerFont = new FontLoader().parse(fontData);
