import { formatCurrency } from '../../scripts/utils/money.js';

//this is a testing framework, called Jasmine.
/*
it reads like english, and uses the system below for a given test case
you run it in a HTML file (tests.html) 
*/

describe('test suite: format currency', () => {
  it('converts cents into dollars', () => {
    //expect compares two values .toEqual method tests if they're equal
    expect(formatCurrency(2095)).toEqual('20.95');
  });

  it('works with zero', () => {
    expect(formatCurrency(0)).toEqual('0.00');
  });

  it('rounds up to the nearest cent', () => {
    expect(formatCurrency(2000.5)).toEqual('20.01');
  });

  it('rounds down to the nearest cent', () => {
    expect(formatCurrency(2000.4)).toEqual('20.00');
  });
});