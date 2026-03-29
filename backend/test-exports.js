const c = require('./controllers/afterHoursController');
console.log('exports keys:', Object.keys(c));
console.log('types:');
for (const k of Object.keys(c)) {
  console.log(k, typeof c[k]);
}
console.log('getPending is:', c.getPending);
