const {  writeFileSync, mkdirSync } = require('fs');
require('dotenv').config()

require('dotenv').config();

const targetPath='./src/environments/environment.ts'

const envFileContent=`
export const environment={
produccion:false,
  mapbox_key:"${process.env['MAPBOX_KEY']}"
};
`;
console.log(process.env['MAPBOX_KEY'])

mkdirSync('./src/environments',{recursive:true});

writeFileSync(targetPath,envFileContent);
