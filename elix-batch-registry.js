import {ROLE_BATCH,expandRolesCefepime} from './elix-inhibitor-roles-batch.js';
import {MONO_BATCH,expandMonoAztreonam} from './elix-monobactam-batch.js';
import {CARB_BATCH,expandCarbMeropenem} from './elix-carbapenem-batch.js';
import {CEPH_SAFETY_BATCH,expandCephSafety} from './elix-ceph-safety-batch.js';
import {CEPH_CONTEXT_BATCH} from './elix-ceph-context-batch.js';
import {CEPH_PATHWAYS_BATCH} from './elix-ceph-pathways-batch.js';
import {CEPHALOSPORINS_BATCH,expandCeftriaxone} from './elix-cephalosporins-batch.js';
import {INHIBITORS_BATCH} from './elix-inhibitors-batch.js';
import {PENICILLINS_BATCH} from './elix-penicillins-batch.js';
import {BETA_LACTAM_BATCH} from './elix-beta-lactam-batch.js';
import {SOLIFENACIN_BATCH} from './elix-solifenacin-batch.js';
import {VIBEGRON_BATCH} from './elix-vibegron-batch.js';
import {MIRABEGRON_BATCH} from './elix-mirabegron-batch.js';
import {PONESIMOD_BATCH} from './elix-ponesimod-batch.js';
import {OZANIMOD_BATCH} from './elix-ozanimod-batch.js';
import {SIPONIMOD_BATCH} from './elix-siponimod-batch.js';
import {S1P_BATCH} from './elix-s1p-batch.js';
import {AXON_BATCH} from './elix-axon-batch.js';
import {LEMS_BATCH} from './elix-lems-batch.js';
import {ACHE_BATCH} from './elix-ache-batch.js';
import {NMJ_BATCH} from './elix-nmj-batch.js';
import {NEURO_DRUG_BATCH} from './elix-neuro-drugs.js';
import {ELI_CLINICAL_BATCH} from './eli-clinical-batch.js';
/* One explicit registry for the currently published content layers. */
import {appendContentBatches} from './elix-content-batches.js';
import {ESSENTIAL_BATCH} from './elix-essential-batch.js';
import {ALPHABET_A_BATCH} from './elix-alphabet-a.js';
import {ABC_CONTINUATION_BATCH} from './elix-abc-continuation.js';
import {RESPIRATORY_BATCH} from './elix-respiratory-batch.js';
export const ADDITIONAL_CONTENT_BATCHES=[ESSENTIAL_BATCH,ALPHABET_A_BATCH,ABC_CONTINUATION_BATCH,ELI_CLINICAL_BATCH,RESPIRATORY_BATCH,NEURO_DRUG_BATCH,NMJ_BATCH,ACHE_BATCH,LEMS_BATCH,AXON_BATCH,S1P_BATCH,SIPONIMOD_BATCH,OZANIMOD_BATCH,PONESIMOD_BATCH,MIRABEGRON_BATCH,VIBEGRON_BATCH,SOLIFENACIN_BATCH,BETA_LACTAM_BATCH,PENICILLINS_BATCH,INHIBITORS_BATCH,CEPHALOSPORINS_BATCH,CEPH_PATHWAYS_BATCH,CEPH_CONTEXT_BATCH,CEPH_SAFETY_BATCH,CARB_BATCH,MONO_BATCH,ROLE_BATCH];
export function appendAllContentBatches(editorial,pk){
 appendContentBatches(editorial,pk);
 for(const batch of ADDITIONAL_CONTENT_BATCHES)appendContentBatches(editorial,pk,batch);
 expandCeftriaxone(editorial);
 expandCephSafety(editorial);
 expandCarbMeropenem(editorial);
 expandMonoAztreonam(editorial);
 expandRolesCefepime(editorial);
}
