import { getGroup } from './groups'

// Исходные данные: у каждого студента есть группа (groupId) и «уровень» (0..1),
// от которого зависят сгенерированные оценки.
const raw = [
    // ИТ-15
    { id: 1, groupId: 'it-15', name: 'Иванов Иван', job: 'Студент', level: 0.7 },
    { id: 2, groupId: 'it-15', name: 'Петрова Анна', job: 'Студент', level: 0.9 },
    { id: 3, groupId: 'it-15', name: 'Сидоров Алексей', job: 'Студент', level: 0.5 },
    { id: 4, groupId: 'it-15', name: 'Кузнецова Мария', job: 'Студент', level: 0.8 },
    { id: 5, groupId: 'it-15', name: 'Смирнов Дмитрий', job: 'Студент', level: 0.4 },
    { id: 6, groupId: 'it-15', name: 'Зайцева Екатерина', job: 'Староста', level: 0.85 },
    // ПМ-21
    { id: 7, groupId: 'pm-21', name: 'Лебедев Артём', job: 'Студент', level: 0.75 },
    { id: 8, groupId: 'pm-21', name: 'Новикова Дарья', job: 'Староста', level: 0.9 },
    { id: 9, groupId: 'pm-21', name: 'Морозов Кирилл', job: 'Студент', level: 0.45 },
    { id: 10, groupId: 'pm-21', name: 'Волкова Софья', job: 'Студент', level: 0.8 },
    { id: 11, groupId: 'pm-21', name: 'Павлов Максим', job: 'Студент', level: 0.6 },
    { id: 12, groupId: 'pm-21', name: 'Соколова Алина', job: 'Студент', level: 0.7 },
    // ЭК-31
    { id: 13, groupId: 'ek-31', name: 'Козлов Андрей', job: 'Студент', level: 0.55 },
    { id: 14, groupId: 'ek-31', name: 'Михайлова Полина', job: 'Студент', level: 0.85 },
    { id: 15, groupId: 'ek-31', name: 'Фёдоров Егор', job: 'Староста', level: 0.7 },
    { id: 16, groupId: 'ek-31', name: 'Никитина Валерия', job: 'Студент', level: 0.65 },
    { id: 17, groupId: 'ek-31', name: 'Орлов Денис', job: 'Студент', level: 0.4 },
    { id: 18, groupId: 'ek-31', name: 'Жукова Ксения', job: 'Студент', level: 0.8 },
    // КБ-41
    { id: 19, groupId: 'kb-41', name: 'Григорьев Павел', job: 'Студент', level: 0.6 },
    { id: 20, groupId: 'kb-41', name: 'Тихонова Анастасия', job: 'Студент', level: 0.9 },
    { id: 21, groupId: 'kb-41', name: 'Беляев Станислав', job: 'Студент', level: 0.5 },
    { id: 22, groupId: 'kb-41', name: 'Романова Виктория', job: 'Староста', level: 0.8 },
    { id: 23, groupId: 'kb-41', name: 'Крылов Илья', job: 'Студент', level: 0.35 },
    { id: 24, groupId: 'kb-41', name: 'Давыдова Елизавета', job: 'Студент', level: 0.7 },
]

// Простой генератор псевдослучайных чисел с «зерном»:
// при каждом запуске даёт одни и те же оценки (иначе они менялись бы при перезагрузке).
function seeded(seed) {
    let a = seed
    return () => {
        a = (a + 0x6d2b79f5) | 0
        let t = Math.imul(a ^ (a >>> 15), 1 | a)
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296
    }
}

// Оценки по каждому предмету группы: 3–5 штук, значения 3..10
function makeGrades(student) {
    const { subjects } = getGroup(student.groupId)
    const grades = {}
    subjects.forEach((subject, index) => {
        const random = seeded(student.id * 100 + index)
        const count = 3 + Math.floor(random() * 3)
        grades[subject] = Array.from({ length: count }, () => {
            const mark = Math.round(3.5 + student.level * 6 + (random() - 0.5) * 3)
            return Math.min(10, Math.max(3, mark))
        })
    })
    return grades
}

const students = raw.map(({ level, ...student }) => ({
    ...student,
    grades: makeGrades({ ...student, level }),
}))

export default students
