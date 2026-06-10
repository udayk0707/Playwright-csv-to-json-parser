import fs from 'fs';
import csv from 'csv-parser';

export function convertCsvToJson(): Promise<any[]> {

    return new Promise((resolve, reject) => {

        const results: any[] = [];

        // Read skeleton JSON
        const skeleton = JSON.parse(
            fs.readFileSync(
                'testData/B2CSkeleton.json',
                'utf-8'
            )
        );

        // Read field mapping
        const mapping = JSON.parse(
            fs.readFileSync(
                'testData/fieldMapping.json',
                'utf-8'
            )
        );

        // Read CSV file
        fs.createReadStream('testData/InputB2C.csv')

            .pipe(csv())

            .on('data', (row) => {

                // Create fresh copy
                const customerJson = JSON.parse(
                    JSON.stringify(skeleton)
                );

                // Loop through mapping
                for (const jsonPath in mapping) {

                    const csvColumn = mapping[jsonPath];

                    //validation for missing csv column
                    if(!(csvColumn in row)) {
                        throw new Error(
                            `CSV column missing: ${csvColumn}`
                    );
                        
                    }

                    const value = row[csvColumn] || "nin";

                    // Split path
                    const keys = jsonPath.split('.');

                    let current = customerJson;

                    // Navigate object
                    for ( let i = 0; i < keys.length - 1; i++)
                    {
                        current = current[keys[i]];
                    }

                    // Assign value
                    current[keys[keys.length - 1]] = value;
                }

                results.push(customerJson);
            })

            .on('end', () => {

                fs.writeFileSync(
                    'output.json',
                    JSON.stringify(results, null, 2)
                );

                resolve(results);
            })

            .on('error', (error) => {

                reject(error);
            });
    });
}
