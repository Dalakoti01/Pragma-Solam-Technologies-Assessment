import 'dotenv/config';
import { fetchLedgers } from './services/tallyConnector.js';


const main=async()=>{

 const result=await fetchLedgers();

 console.log(
   JSON.stringify(
      result,
      null,
      2
   )
 );

}

main();