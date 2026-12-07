class Solution {
  /**
   * @param {string[]} strs
   * @returns {string}
   */
  encode(strs) {
    let result = '';

    strs.forEach((str) => {
      const length = str.length;
      result += `${length}#${str}`;
    });

    return result;
  }

  /**
   * @param {string} str
   * @returns {string[]}
   */
  decode(str) {
    const result = [];
    let i = 0;

    while (i < str.length) {
      const delimiterIndex = str.indexOf('#', i);
      const length = parseInt(str.slice(i, delimiterIndex), 10);
      const start = delimiterIndex + 1;
      const content = str.slice(start, start + length);

      result.push(content);
      i = start + length;
    }

    return result;
  }
}