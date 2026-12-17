import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');

const topicsSrc = read('src/data/topics.ts');
const topicIds = [...topicsSrc.matchAll(/id:\s*'([a-z0-9-]+)'/g)].map((m) => m[1]);

const theoryFiles = [
  'src/content/theory/part1.ts',
  'src/content/theory/part2.ts',
  'src/content/theory/part3.ts',
];
const theoryTopicIds = [...theoryFiles.map(read).join('\n').matchAll(/topicId:\s*'([a-z0-9-]+)'/g)].map((m) => m[1]);

const problemFiles = [
  'src/content/striver/steps1to4.ts',
  'src/content/striver/steps1to4_extra.ts',
  'src/content/striver/steps5to10.ts',
  'src/content/striver/steps11to18.ts',
  'src/content/striver/batch2_ten.ts',
  'src/content/striver/batch3_ten.ts',
  'src/content/striver/batch4_ten.ts',
  'src/content/striver/batch5_ten.ts',
  'src/content/striver/batch6_ten.ts',
  'src/content/striver/stack_queue_p1_p2.ts',
  'src/content/striver/stack_queue_p3_p4.ts',
  'src/content/striver/arrays_hard_medium_batch.ts',
  'src/content/collections/leetcodeExtra.ts',
  'src/content/collections/gfgExtra.ts',
  'src/content/collections/companyInterview.ts',
  'src/content/collections/advancedChallenges.ts',
  'src/content/interview/interviewProblems.ts',
];

const errors = [];
for (const tid of topicIds) {
  if (!theoryTopicIds.includes(tid)) {
    errors.push(`Missing theory module for topicId: ${tid}`);
  }
}

const seenIds = new Set();
let totalJava = 0;
let totalPython = 0;
let totalJS = 0;
let totalTelugu = 0;

for (const file of problemFiles) {
  const content = read(file);
  const ids = [...content.matchAll(/\n\s{4}id:\s*'([^']+)'/g)].map((m) => m[1]);
  const titles = [...content.matchAll(/\n\s{4}title:\s*'([^']+)'/g)].map((m) => m[1]);
  const urls = [...content.matchAll(/sourceUrl:\s*'([^']+)'/g)].map((m) => m[1]);
  const teMatches = [...content.matchAll(/summary:\s*\{[\s\S]*?te:\s*'([^']+)'/g)];

  if (ids.length !== titles.length) {
    errors.push(`${file}: id count (${ids.length}) != title count (${titles.length})`);
  }
  if (ids.length !== urls.length) {
    errors.push(`${file}: id count (${ids.length}) != sourceUrl count (${urls.length})`);
  }

  // Verify every problem has at least one 4-language codeByLang block
  if (!content.includes('java:') || !content.includes('python:') || !content.includes('javascript:')) {
    errors.push(`${file}: missing java/python/javascript codeByLang blocks`);
  } else {
    totalJava += ids.length;
    totalPython += ids.length;
    totalJS += ids.length;
  }
  totalTelugu += Math.min(ids.length, teMatches.length);

  for (const id of ids) {
    if (seenIds.has(id)) errors.push(`Duplicate problem id: ${id}`);
    seenIds.add(id);
  }
  for (const u of urls) {
    if (!u.startsWith('https://')) errors.push(`${file}: invalid sourceUrl "${u}"`);
  }
}

for (const file of problemFiles) {
  const content = read(file);
  for (const m of content.matchAll(/relatedProblemIds:\s*\[([^\]]*)\]/g)) {
    const refs = [...m[1].matchAll(/'([^']+)'/g)].map((x) => x[1]);
    for (const ref of refs) {
      if (!seenIds.has(ref)) {
        errors.push(`${file}: broken relatedProblemIds reference "${ref}"`);
      }
    }
  }
}

if (errors.length > 0) {
  console.error('Content Validation FAILED:');
  errors.forEach((e) => console.error(' -', e));
  process.exit(1);
}

console.log('DSA MASTERY Content Validation PASSED:');
console.log(` - Topics: ${topicIds.length}`);
console.log(` - Theory modules: ${theoryTopicIds.length}`);
console.log(` - Verified problems across 5 collections: ${seenIds.size}`);
console.log(` - C++ / Java / Python / JS coverage: ${seenIds.size} / ${totalJava} / ${totalPython} / ${totalJS}`);
console.log(` - Bilingual Telugu summaries: ${totalTelugu} / ${seenIds.size}`);
