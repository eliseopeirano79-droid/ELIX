import {beforeInsulinFormulations} from './insulin-formulation-baseline.mjs';
// Reconstruct the prior release only for historical preservation checks.
// validate-apoc3-clearance verifies the exact permitted alias/registry changes.
import fs from 'node:fs';
const review=JSON.parse(fs.readFileSync(new URL('../data/apoc3-clearance-review.json',import.meta.url)));
export function beforeApoc3Catalog(catalog){const copy=beforeInsulinFormulations(catalog);const records=Array.isArray(copy)?copy:copy.molecules;const i=records.findIndex(x=>x.id==='CHEMBL4650263');if(i>=0)records[i]=structuredClone(review.baselineCatalogEntry);return copy;}
export function beforeApoc3Registry(registry){const copy=structuredClone(registry);copy.records.CHEMBL4650263=structuredClone(review.baselineRegistryRecord);return copy;}
