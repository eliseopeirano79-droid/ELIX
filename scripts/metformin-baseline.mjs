import {ESSENTIAL_BATCH} from '../elix-essential-batch.js';
// Older delivery checks use the pre-expansion metformin record. The current
// validator separately checks the exact permitted expansion and every old field.
export function beforeMetforminSummary(record){return record?.id==='metformina'?structuredClone(ESSENTIAL_BATCH.drugs.find(d=>d.id==='metformina')):record;}
