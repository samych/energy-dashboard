export const colors = {
  background: '#101729', panel: '#151F35', tooltip: '#253251',
  text: '#F3F5FA', muted: '#B8C2D5', grid: '#FFFFFF',
  energy: {
    coal: '#a57d6f', oil: '#ce7046', gas: '#53baeb',
    nuclear: '#4ca6bc', hydro: '#6d84be', solar: '#f9c000',
    wind: '#99ccd8', biofuel: '#529f70', other_renewable: '#a9b9af'
  }
};
export const sources = [
  {key:'coal',label:'Coal'}, {key:'oil',label:'Oil'},
  {key:'gas',label:'Natural gas'}, {key:'nuclear',label:'Nuclear'},
  {key:'hydro',label:'Hydropower'}, {key:'solar',label:'Solar'},
  {key:'wind',label:'Wind'}, {key:'biofuel',label:'Biofuels'},
  {key:'other_renewable',label:'Other renewables'}
];
export const formatNumber = (value, digits=1) =>
  new Intl.NumberFormat('en-GB',{maximumFractionDigits:digits}).format(value).replace(/,/g,'\u00A0');
export const formatPercent = (value) => `${formatNumber(value,1)}\u00A0%`;
