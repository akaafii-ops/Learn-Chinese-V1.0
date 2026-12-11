import { describe, expect, it } from 'vitest';
import { foundationUnitIds, greetingsLesson, integratedLessons, validateIntegratedLesson } from './lessonContent';
import { courseMap, courseTotals } from './courseMap';
import { scheduleReview } from './reviewSchedule';
import { learningModules } from './moduleCatalog';
import { scoreAssessment } from './assessment';

describe('integrated greeting lesson', () => {
  it('passes schema validation', () => {
    expect(validateIntegratedLesson(greetingsLesson)).toEqual([]);
  });

  it('covers the first unit objective and includes an assessment', () => {
    expect(greetingsLesson.unitId).toBe('l1-greetings');
    expect(greetingsLesson.objective).toContain('Greet');
    expect(greetingsLesson.stages.some(stage => stage.type === 'assessment')).toBe(true);
    expect(greetingsLesson.audio.status).toBe('unavailable');
  });
});

describe('course map', () => {
  it('contains 45 units across three levels', () => {
    expect(courseTotals.units).toBe(45);
    expect(courseMap.map(level => level.units.length)).toEqual([15, 15, 15]);
  });

  describe('spaced review schedule', () => {
    it('schedules first and second successful recalls at one and six days', () => {
      const start = new Date('2026-01-01T12:00:00.000Z');
      const first = scheduleReview({ repetitions: 0, intervalDays: 0, easeFactor: 2.5 }, 4, start);
      const second = scheduleReview(first, 4, start);
      expect(first.intervalDays).toBe(1);
      expect(second.intervalDays).toBe(6);
    });

    describe('learning toolkit', () => {
      it('lists all 15 requested module areas with unique routes', () => {
        expect(learningModules).toHaveLength(15);
        expect(new Set(learningModules.map(module => module.id)).size).toBe(15);
      });

      describe('assessment scoring', () => {
        it('scores omitted and incorrect answers as incorrect and returns a percentage', () => {
          expect(scoreAssessment(['a','b','c','d','e'],['a','x','','d','e'])).toEqual({
            correct:3,total:5,percent:60,
          });
        });

        it('rejects mismatched answer lists', () => {
          expect(() => scoreAssessment(['a','b'],['a'])).toThrow(RangeError);
        });
      });
    });

    it('resets the repetition run after a forgotten item', () => {
      const result = scheduleReview({ repetitions: 4, intervalDays: 20, easeFactor: 2.3 }, 1, new Date('2026-01-01T00:00:00.000Z'));
      expect(result.repetitions).toBe(0);
      expect(result.intervalDays).toBe(1);
      expect(result.easeFactor).toBeGreaterThanOrEqual(1.3);
    });

    it('rejects quality ratings outside the supported range', () => {
      expect(() => scheduleReview({ repetitions: 0, intervalDays: 0, easeFactor: 2.5 }, 6)).toThrow(RangeError);
    });
  });

  it('provides integrated lesson content for all 15 HSK 1 units', () => {
    const hsk1 = courseMap[0].units;
    expect(hsk1).toHaveLength(15);
    const requiredStages = ['learn','choice','reading','speak','writing','listening','conversation','mission','assessment','review'];
    for (const unit of hsk1) {
      expect(integratedLessons[unit.id], unit.id).toBeDefined();
      expect(validateIntegratedLesson(integratedLessons[unit.id])).toEqual([]);
      expect(integratedLessons[unit.id].stages.length).toBeGreaterThanOrEqual(7);
      for (const stageType of requiredStages) {
        expect(integratedLessons[unit.id].stages.some(stage=>stage.type===stageType),`${unit.id} missing ${stageType}`).toBe(true);
      }
    }
  });

  it('creates draft lesson flows for all 45 course-map units without claiming educator review', () => {
    const units=courseMap.flatMap(level=>level.units);
    expect(units).toHaveLength(45);
    for (const unit of units) {
      expect(integratedLessons[unit.id],unit.id).toBeDefined();
      expect(integratedLessons[unit.id].reviewStatus).toBe('draft');
      expect(integratedLessons[unit.id].audio.status).toBe('unavailable');
    }
  });

  it('provides a separate Level 0 foundation path', () => {
    expect(foundationUnitIds).toHaveLength(4);
    for (const id of foundationUnitIds) {
      expect(integratedLessons[id].courseStage).toBe('foundation');
      expect(integratedLessons[id].reviewStatus).toBe('draft');
    }
  });
});
