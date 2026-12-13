import type { Topic } from '../data/types';
import type { NumberedLevel } from './journey';

// In the fixed display order (spec Section 8).
export const TOPIC_LABEL: Record<Topic, string> = {
  'ai-tools': 'AI tools',
  business: 'Starting a business',
  content: 'Content creation',
  'job-search': 'Job search',
  money: 'Money',
};
export const TOPICS = Object.entries(TOPIC_LABEL).map(([topic, label]) => ({ topic: topic as Topic, label }));

export interface Lesson {
  text: string;
  note?: string;
  level: Pick<NumberedLevel, 'slug' | 'number' | 'type' | 'title'>;
}

export interface TopicLessons {
  topic: Topic;
  label: string;
  lessons: Lesson[]; // newest level first
}

// Every topic is returned, also with no lessons, so /lessons always shows all five.
export function groupLessons(levels: NumberedLevel[]): TopicLessons[] {
  const all = levels.flatMap((l) =>
    (l.lessons ?? []).map(({ text, note, topic }) => ({
      topic,
      lesson: { text, note, level: { slug: l.slug, number: l.number, type: l.type, title: l.title } },
    })),
  );
  return TOPICS.map(({ topic, label }) => ({
    topic,
    label,
    lessons: all.filter((x) => x.topic === topic).map((x) => x.lesson),
  }));
}
