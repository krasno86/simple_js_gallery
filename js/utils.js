export const getImageOrientationClass = (width, height) => {
  if (width > height) return 'landscape';
  if (width < height) return 'portrait';
  return 'quadratic';
};
