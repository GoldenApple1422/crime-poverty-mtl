import fs from 'node:fs/promises';
import { parse } from 'csv-parse/sync';
// https://stackoverflow.com/questions/28860728/reading-excel-file-using-node-js
import xlsx from 'xlsx';

/**
 * Reads the general crime data from the actes-criminels.csv file
 * @returns Returns the records in the actes-criminels.csv file
 */
async function readCrimeData() {
  const data = await fs.readFile('./data/actes-criminels.csv', 'utf-8');
  const records = parse(data, { columns: true, skipEmptyLines: true });
  const recordsWithCoords = records.filter(r => r.LONGITUDE !== '' && r.LATITUDE !== '');
  recordsWithCoords.forEach(record => {
    // https://www.mongodb.com/docs/manual/reference/method/Date
    record['DATE'] = new Date(record['DATE']);
    record['type'] = 'Point';
    record['coordinates'] = [record.LATITUDE, record.LONGITUDE];
    // https://stackoverflow.com/questions/3455405/how-do-i-remove-a-key-from-a-javascript-object
    delete record.LONGITUDE;
    delete record.LATITUDE;
  });
  return recordsWithCoords; 
}

/**
 * Reads the poverty data from the files in the files folder
 * @param filter The filter to apply to the files in the files folder
 * @returns Returns the poverty data from the files in the files folder
 */
const filterOptions = ['MPC', 'Pauvreté', 'SFR'];
async function readPovertyData(filter) {
  if(!filterOptions.includes(filter)) throw new Error('Invalid file filter');
  const fileData = await fs.readdir('./data');
  const filteredFileData = fileData.filter(file => file.includes(filter));
  const dataObj = [];
  let xlData;
  filteredFileData.forEach(file => {
    // https://stackoverflow.com/questions/28860728/reading-excel-file-using-node-js
    const workbook = xlsx.readFile(`./data/${file}`);
    const sheetNameList = workbook.SheetNames;
    xlData = xlsx.utils.sheet_to_json(workbook.Sheets[sheetNameList[0]]);
    const rowObj = {};
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/keys
    const keys = Object.keys(xlData[0]);
    const name = keys[keys.length - 1].replace('Pourcentage_', '').replaceAll('"', '');
    handleRowData(xlData, name, rowObj);
    dataObj.push(rowObj);
  });
  // Since MTL data is always the same, we can just get the data once
  getMTLData(xlData, dataObj);
  return dataObj;
}

/**
 * Gets the general MTL data from the excel file
 * @param xlData The data from the excel file 
 * @param dataObj The object to store the data in
 */
function getMTLData(xlData, dataObj) {
  const aggMtlDataObj = {};
  const villeMtlDataObj = {};
  const aggMTL = 'Agglomération de Montréal';
  const villeMTL = 'Ville de Montréal';
  handleRowData(xlData, aggMTL, aggMtlDataObj);
  handleRowData(xlData, villeMTL, villeMtlDataObj);
  dataObj.push(aggMtlDataObj);
  dataObj.push(villeMtlDataObj);
}

/**
 * Takes the data from the excel file and stores it in the xlData object
 * @param xlData The data from the excel file 
 * @param name The name of the area
 * @param rowObj The object to store the data in
 */
function handleRowData(xlData, name, rowObj) {
  xlData.forEach(row => {
    const category = row['"Catégorie"'].replaceAll('"', '');
    const data = getRow(row, name);
    rowObj['Quart'] = name;
    rowObj[category] = data;
  });
}

/**
 * Neatly formats the data from the excel file
 * @param row The row from the excel file
 * @param name The name of the area
 * @returns The formatted data
 */
function getRow(row, name) {
  const data = {};
  const keys = Object.keys(row).filter(key => key.includes(name));
  keys.forEach(key => {
    const cleanedKey = key.replaceAll('"', '').replace(`_${name}`, '');
    const cleanedValue = row[key].replaceAll('"', '');
    data[cleanedKey] = cleanedValue;
  });
  return data;
}

export { readCrimeData, readPovertyData };