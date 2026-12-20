// Historical snapshot reconstruction only. The new validator checks every old
// identity and exact permitted addition against the 0.187.1 baseline.
export function beforeInsulinFormulations(catalog){const copy=structuredClone(catalog);if(Array.isArray(copy))return copy.filter(m=>m.id!=='CHEMBL5095357');copy.molecules=copy.molecules.filter(m=>m.id!=='CHEMBL5095357');copy.meta.curatedAdditions=copy.meta.curatedAdditions.filter(m=>m.id!=='CHEMBL5095357');return copy;}
