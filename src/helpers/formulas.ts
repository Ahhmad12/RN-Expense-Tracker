import {Dimensions, PixelRatio} from 'react-native';

const {width: DEVICE_WIDTH, height: DEVICE_HEIGHT} = Dimensions.get('window');
const DESIGN_WIDTH = 430;
const DESIGN_HEIGHT = 932;
const FONT_SCALE_BASE = 375;

export const WIDTH_BASE_RATIO = (value: number) => (DEVICE_WIDTH * value) / DESIGN_WIDTH;
export const HEIGHT_BASE_RATIO = (value: number) => (DEVICE_HEIGHT * value) / DESIGN_HEIGHT;

// Kept for compatibility with your PlotPick naming typo usage.
export const WITHD_BASE_RATIO = WIDTH_BASE_RATIO;

export const FONT_SIZE = (value: number) =>
  PixelRatio.roundToNearestPixel((DEVICE_WIDTH / FONT_SCALE_BASE) * value);
