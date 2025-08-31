let students = [
  {
    id: 1,
    name: "Juan Pérez",
    grade: 20,
    age: 23,
    email: "juan.perez@ejemplo.com",
    phone: "+51 987654321",
    enrolmentNumber: "2025001",
    course: "Diseño y Desarrollo de Software C24",
    year: 3,
    subjects: ["Algoritmos", "Bases de Datos", "Redes"],
    gpa: 3.8,
    status: "Activo",
    admissionDate: "2022-03-01"
  }
];

const nextId = () => (students.length ? Math.max(...students.map(s => s.id)) + 1 : 1);

module.exports = {
  findAll: () => students,
  findById: (id) => students.find(s => s.id === id),
  create: (data) => {
    const s = { id: nextId(), ...data };
    students.push(s);
    return s;
  },
  update: (id, data) => {
    const idx = students.findIndex(s => s.id === id);
    if (idx === -1) return null;
    students[idx] = { ...students[idx], ...data, id };
    return students[idx];
  },
  remove: (id) => {
    const before = students.length;
    students = students.filter(s => s.id !== id);
    return students.length < before;
  },
  listByStatus: (status) => students.filter(s => s.status === status),
  listByGrade: (min) => students.filter(s => Number(s.grade) >= Number(min))
};
