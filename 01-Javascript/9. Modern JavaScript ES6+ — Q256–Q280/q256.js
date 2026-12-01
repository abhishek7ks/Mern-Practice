// Q256 🟢 Destructuring arrays.


const name = ["Abhishek", "Kashyap", "Jaidpura"];

const [firstname, lastname, village] = name;
const [firstnames, , villages] = name;

console.log(firstname);
console.log(lastname);
console.log(village);

console.log(firstnames);
console.log(villages);

const [naam, ...rest] = name;
console.log(naam);
console.log(rest);
console.log(rest[0]);
console.log(rest[1]);

const [x, y= "abhishek"] = ["india"]

console.log(x);
console.log(y);

let a = 10;
let b = 20;

console.log(a);
console.log(b);

[a,b] = [b,a]

console.log(a);
console.log(b);


/* 

## Q256: Array Destructuring (Notes)

**Kya hai:** Array ke items ko ek line mein alag variables mein nikalna.

```javascript
const [a, b, c] = ["Apple", "Mango", "Banana"];
```

**Rule:** naam **position** se milte hain (`[ ]` use hota hai).

| Tarika | Code | Result |
|--------|------|--------|
| Normal | `const [a, b] = arr` | pehle 2 items |
| Skip | `const [a, , c] = arr` | beech wala chhoda |
| Rest | `const [a, ...rest] = arr` | `rest` = baaki sab (array) |
| Default | `const [x, y = "India"] = ["Abhishek"]` | `y` = "India" |
| Swap | `[a, b] = [b, a]` | a, b ki values badal gayi |

**Yaad rakhne wali baatein:**
- Position matter karta hai: `[b, a] = ["Apple", "Mango"]` → `b = "Apple"`
- `...rest` hamesha **aakhir mein**, aur ek array banata hai
- Default tab chalta hai jab value **hai hi nahi** (`undefined`)
- Skip karne ke liye koma ke beech khali jagah (`, ,`)

**Kahan kaam aata hai:** `const [count, setCount] = useState(0)` (React)

*/