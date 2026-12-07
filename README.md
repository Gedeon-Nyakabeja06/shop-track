## `==` VS `===` 
In Javascript, both `==` and `===` are used to compare two values but they handle data types differently. The double equals (`==`) performs **loose equality** , it automatically converts the values to the same type before comparing them .  While the triple equals (`===`) performs **strict** equality  , checking that both the value and the data type are identical without any conversion .

### Example 
```javascript
console.log(0 == "");   // true (empty string is converted to 0)
console.log(0 === "");  // false (different types: number vs. string)
```