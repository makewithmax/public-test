export function formatCurrency(priceCents) {
  return (Math.round(priceCents) / 100).toFixed(2);
}

export default formatCurrency;

//this is DEFAULT exporting - it only works with 1 thing per file
//and the import is a little cleaner (no curly brackets)
//import functionExample from 'URL/File';
//so this could be good if you dedicate one file to one function or utility or database