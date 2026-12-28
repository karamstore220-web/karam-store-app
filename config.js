/* Preview only: no production endpoint. Synthetic values for visual testing. */
window.KARAM = { API: '' };
if (/(?:^|\/)dash\.html$/.test(location.pathname) && /[?&]demo=1/.test(location.search)) {
  window.MOCK_API = function(fn,args) {
    if (fn === 'api_login') return Promise.resolve(true);
    if (fn !== 'dash_data') return Promise.reject(new Error('معاينة فقط'));
    return Promise.resolve({
      capital: {
        currentUSD: 6500, bookSYP: 95000000, equivalentSYP: 97500000, referenceUSD:null, deltaUSD:null, rate:15000,
        status:'بيانات وهمية للمعاينة — غير معتمد', updatedAt:'معاينة فقط', rentLeft:4200,rentMonthly:350,financeLeft:150,financeMonthly:12.5,
        components:[
          {label:'المخزون بسعر التكلفة',usd:8300},{label:'الخزنة والدرج',usd:250},{label:'ذمم الزبائن لصالحنا',usd:100},
          {label:'إيجار متبقٍ مقدماً',usd:4200},{label:'مالية متبقية مقدماً',usd:150},
          {label:'ديون الموردين',usd:-4000},{label:'ديون أخرى',usd:-1800},{label:'أرباح لم تُسحب',usd:-700}],
        months:[{month:'2026-12',capital:null,fx:null,other:null,status:'بانتظار الإقفال'}]
      },
      summary:{today:'معاينة وهمية',rate:15000,month:'2026-12',current:{net:1000000,aShare:500000,pShare:500000,aPct:.5,pPct:.5,salesProfit:2500000,opex:1000000,rent:500000,shortage:0,shrink:0},cumA:500000,cumP:500000,box:1000000,drawerCash:2500000,inventory:124500000,inventoryAtRetail:200000000,receivable:1500000,deposits:0,suspense:0,partnerUsd:1800,suppliers:[],customers:[]},report:[],shopLinks:[],drawer:[],attendance:[]
    });
  };
}
