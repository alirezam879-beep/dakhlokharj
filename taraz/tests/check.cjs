const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm')
const src=['accounting','api','app'].map(k=>fs.readFileSync(__dirname+'/../js/'+k+'.js','utf8')).join('\n').split('boot().catch')[0]
let stub={insertAdjacentHTML(){},addEventListener(){},classList:{remove(){}},style:{},parentNode:{},querySelector(){return stub}}
vm.runInNewContext(src+`
db=demo()
validate(db)
assert.equal(jal(greg('1403/12/30')),'1403/12/30')
assert.equal(shift('1403/12/30',1),'1404/01/30')
assert.throws(()=>greg('1404/12/30'))
for(page of Object.keys(pages))render()
let a=sheet(),p=profit()
db[T].push(transaction({type:'انتقال',account_id:'a0',to_account_id:'a1',amount:100}))
assert.equal(sheet().cash,a.cash)
let invoice={id:'inv',type:'فروش',invoice_no:'1',date_jalali:today(),party_id:'p0',items_json:'[]',subtotal:500,discount:20,tax:48,total:528,paid_amount:0,status:'نسیه'}
db[I].push(invoice)
settle(invoice,200,'a0',today())
assert.equal(sheet().rec,a.rec+328)
assert.equal(profit().net,p.net+480)
settle(invoice,328,'a0',today())
assert.equal(sheet().rec,a.rec)
assert.equal(sheet().cash,a.cash+528)
assert.equal(profit().net,p.net+480)
validate(db)
console.log('PASS')
`,{assert,crypto,console,location:{pathname:'/'},localStorage:{getItem(){}},document:{querySelector(){return stub},addEventListener(){}},window:{}})


