const { calculateTax } = require('../server');

describe("Tax Calculator Unit Tests", () => {
    it("should calculate tax correctly for valid inputs", () => {
        expect(calculateTax(1000, 10)).toBe(100);
        expect(calculateTax(500, 20)).toBe(100);
    });

    it("should return 0 for invalid inputs", () => {
        expect(calculateTax("abc", 10)).toBe(0);
        expect(calculateTax(1000, null)).toBe(0);
        expect(calculateTax(-100, 10)).toBe(0);
    });
});