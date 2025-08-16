/***********************
 * 1) Armstrong ədədləri
 * (3 rəqəmli: rəqəmlərinin KUBLARININ cəmi ədədin özünə bərabərdir)
 ***********************/
function armstrong3Digits(min = 100, max = 999) {
  const result = [];
  for (let n = min; n <= max; n++) {
    const a = Math.floor(n / 100);           // yüzlik
    const b = Math.floor((n % 100) / 10);    // onluq
    const c = n % 10;                         // təklik
    const sum = a**3 + b**3 + c**3;
    if (sum === n) result.push(n);
  }
  return result;
}
console.log("Armstrong (3 rəqəmli) ədədlər:", armstrong3Digits()); // [153, 370, 371, 407]

// (İSTƏRSƏN) n-rəqəmli ümumi versiya:
function isArmstrong(n) {
  const s = String(n);
  const p = s.length;
  let sum = 0;
  for (const ch of s) sum += Number(ch) ** p;
  return sum === n;
}
// Məs: 1..9999 aralığında bütün Armstrong ədədləri:
const allArm = [];
for (let i = 1; i <= 9999; i++) if (isArmstrong(i)) allArm.push(i);
console.log("Ümumi Armstrong nümunələri (1..9999):", allArm);


/***********************
 * 2) Vurma cədvəli (1–10)
 ***********************/
function multiplicationTable(n = 10) {
  for (let i = 1; i <= n; i++) {
    let row = "";
    for (let j = 1; j <= n; j++) {
      row += String(i * j).padStart(4, " "); // səliqəli hizalama
    }
    console.log(row);
  }
}
console.log("\nVurma cədvəli 1–10");
multiplicationTable(10);


/*************************************************************
 * 3) Verilmiş user-lər massivində yaşı 30-dan böyük və kiçik
 * olanları konsola yazdırmaq (break & continue istifadə edərək)
 *************************************************************/

// Nümunə data (öz array-inlə də işləyəcək)
const users = [
  { name: "Aysel", age: 25 },
  { name: "Murad", age: 31 },
  { name: "Kamal", age: 29 },
  { name: "Leyla", age: 30 },   // 30 = neytral (nə >30, nə <30)
  { name: "Nigar", age: 42 },
  { name: "Rasim" },            // yaş yoxdur – bunu görəndə break
  { name: "Elvin", age: 18 },
];

console.log("\nYaşı 30-dan böyük olanlar:");
for (let i = 0; i < users.length; i++) {
  const u = users[i];

  // BREAK: yaş məlumatı yoxdursa, siyahını burada dayandırırıq
  if (u.age === undefined) {
    console.log("→ Yaş məlumatı olmayan user tapıldı, döngü dayandırıldı (break).");
    break;
  }

  // CONTINUE: yaşı 30 olanları atlayırıq (nə >30, nə <30)
  if (u.age === 30) continue;

  if (u.age > 30) {
    console.log(`${u.name} — ${u.age}`);
  }
}

console.log("\nYaşı 30-dan kiçik olanlar:");
for (let i = 0; i < users.length; i++) {
  const u = users[i];

  if (u.age === undefined) {
    console.log("→ Yaş məlumatı olmayan user tapıldı, döngü dayandırıldı (break).");
    break;
  }

  if (u.age === 30) continue;

  if (u.age < 30) {
    console.log(`${u.name} — ${u.age}`);
  }
}
