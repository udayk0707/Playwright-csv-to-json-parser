import { test } from '@playwright/test';

import { convertCsvToJson }
from '../utils/csvToJson';

test('Convert CSV to JSON', async () => {

    const jsonData =
        await convertCsvToJson();

    console.log(JSON.stringify(jsonData, null, 2)
    );
});