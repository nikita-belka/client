export const average = (marks) =>
    marks.length ? marks.reduce((sum, m) => sum + m, 0) / marks.length : null

export const studentAverage = (student, subjects) => {
    const perSubject = subjects
        .map((subject) => average(student.grades?.[subject] ?? []))
        .filter((value) => value !== null)
    return average(perSubject)
}

export const formatAvg = (value) => (value === null ? '—' : value.toFixed(1).replace('.', ','))

export const markColor = (value) => {
    if (value === null) return 'default'
    if (value >= 8) return 'success'
    if (value >= 6) return 'primary'
    if (value >= 4) return 'warning'
    return 'error'
}
