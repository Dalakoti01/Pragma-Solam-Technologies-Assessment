export const getReadableError=(error:any)=>{

 if(error?.code==='ECONNREFUSED'){
   return 'Could not connect to Tally on port 9000';
 }

 return error?.message || 'Unexpected error occurred';

}