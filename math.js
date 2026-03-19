export default function MathUtils() {} 

MathUtils.prototype.sum = (n1, n2) => n1 + n2;
MathUtils.prototype.substract = (n1, n2) => n1 - n2;
MathUtils.prototype.multiply = (n1, n2) => n1 * n2;
MathUtils.prototype.divide = (n1, n2) => n1 / n2;
MathUtils.prototype.average = (n1, n2) => (n1 + n2) / 2;

MathUtils.prototype.factorial = function(n) {
    if (n < 0) throw new Error("There is no factorial for negative numbers");
    if (n === 0 || n === 1) return 1;
    return n * this.factorial(n - 1);
};

MathUtils.prototype.checkPositivity = (n) => n >= 0;

