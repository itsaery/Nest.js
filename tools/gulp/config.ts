import { getDirs } from './util/task-helpers.js';

//.
export const source = 'packages';
export const samplePath = 'sample';

export const packagePaths = getDirs(source);
