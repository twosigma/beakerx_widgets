import { deepStrictEqual } from 'assert';
import { PlotUtils } from './PlotUtils';

describe('PlotUtils.getDataRange', () => {
  it('expands constant negative coordinates without reversing either axis', () => {
    const item = { getRange: () => ({ xl: -10, xr: -10, yl: -20, yr: -20 }) };
    const { dataRange } = PlotUtils.getDataRange([item]);

    deepStrictEqual(dataRange, { xl: -11, xr: -9, yl: -22, yr: -18, xSpan: 2, ySpan: 4 });
  });

  it('preserves the padding for zero and positive coordinates', () => {
    const item = { getRange: () => ({ xl: 0, xr: 0, yl: 10, yr: 10 }) };
    const { dataRange } = PlotUtils.getDataRange([item]);

    deepStrictEqual(dataRange, { xl: -0.1, xr: 0.1, yl: 9, yr: 11, xSpan: 0.2, ySpan: 2 });
  });
});
