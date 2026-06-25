const assert = require('assert');
const { capitalizeText, createArray } = require('../index');

describe('capitalizeText function', () => {
  it('should return a string', () => {
    const result = capitalizeText('hello');
    assert.strictEqual(typeof result, 'string');
  });

  it('should return the string capitalized', () => {
    const result = capitalizeText('iti');
    assert.strictEqual(result, 'ITI');
  });

  it('should throw TypeError when input is not a string', () => {
    assert.throws(() => capitalizeText(12), TypeError, 'parameter should be string');
  });

  it('should not equal "hello" when input is "iti"', () => {
    const result = capitalizeText('iti');
    assert.notStrictEqual(result, 'hello');
  });
});

describe('createArray function', () => {
  let testNumber = 1;

  beforeEach(() => {
    testNumber += 1;
  });

  it('should return an array', () => {
    const result = createArray(testNumber);
    assert.strictEqual(Array.isArray(result), true);
  });
 
  it('should return array of length 3 and include 1 when passing 3', () => {
    const result = createArray(3);
    assert.strictEqual(result.length, 3);
    assert.ok(result.includes(1));
  });

  it('should delay testing process', (done) => {
    setTimeout(() => {
      done();
    }, 5000);
  }).timeout(6000);

  it('pending test case');
});
