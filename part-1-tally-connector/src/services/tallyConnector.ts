import axios from "axios";
import { mockLedgerResponse } from "../mocks/mockLedgerResponse.js";
import { parseLedgerResponse } from "../parsers/ledgerParser.js";
import { getReadableError } from "../utils/errorHandlers.js";
import { Ledger } from "../types/ledger.js";

const USE_MOCK = process.env.USE_MOCK === "true";
const buildLedgerRequestXML = () => `
<ENVELOPE>
 <HEADER>
   <TALLYREQUEST>Export Data</TALLYREQUEST>
 </HEADER>
 <BODY>
   <EXPORTDATA>
      <REQUESTDESC>
        <REPORTNAME>List of Ledgers</REPORTNAME>
      </REQUESTDESC>
   </EXPORTDATA>
 </BODY>
</ENVELOPE>
`;

const getTallyResponse = async (): Promise<string> => {
  if (USE_MOCK) {
    return mockLedgerResponse;
  }

  const response = await axios.post(
    "http://localhost:9000",
    buildLedgerRequestXML(),
    {
      headers: {
        "Content-Type": "application/xml",
      },
    },
  );

  return response.data;
};

export const fetchLedgers = async () => {
  try {
    const xmlResponse = await getTallyResponse();

    const ledgers: Ledger[] = parseLedgerResponse(xmlResponse);

    return {
      success: true,
      data: ledgers,
    };
  } catch (error) {
    return {
      success: false,
      error: getReadableError(error),
    };
  }
};
