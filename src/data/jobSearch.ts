// The job search log, checked at build time: a malformed new report fails the build.
import data from './job-search.json';
import { checkReports, summarize, type Report } from '../lib/jobSearch';

export const reports = data.reports as Report[];

const problems = checkReports(reports);
if (problems.length) throw new Error(`src/data/job-search.json:\n- ${problems.join('\n- ')}`);

export const jobSearch = summarize(reports);
