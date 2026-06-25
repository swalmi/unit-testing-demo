
const { sum, positive } = require('../index.js');

describe("testing math utilities", () => {
  it("sum function should equal to sum of the values", () => {
    expect(sum([1, 2, 3])).toEqual(6);
    expect(sum([-1, -2, 3])).toEqual(0);
    expect(sum([0, 0, 0])).toEqual(0);
  });

  it("positive function should equal to positive values", () => {
    expect(positive([1, -2, 3, -4, 5])).toEqual([1, 3, 5]);
    expect(positive([-1, -2, -3])).toEqual([]);
    expect(positive([0, 1, 2])).toEqual([1, 2]);
  });
});





