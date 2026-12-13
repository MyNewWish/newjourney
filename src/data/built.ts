// The journey and money, built once per site build from the data files. Every page imports these.
import { buildJourney } from '../lib/journey';
import { buildMoney } from '../lib/money';
import { income } from './income';
import { ledger } from './ledger';
import { levels } from './levels';
import { site } from './site';

export const buildDate = new Date();
export const journey = buildJourney({ site, levels }, buildDate);
export const money = buildMoney({ startDate: site.startDate, ledger, income }, journey);
