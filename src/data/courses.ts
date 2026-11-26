export type Course = {
  id: string;
  title: string;
  type: "lecture" | "practice";
};

export const courses: Course[] = [
  { id: "1", title: "Основы программирования", type: "lecture" },
  { id: "2", title: "Веб-разработка", type: "practice" },
  { id: "3", title: "Базы данных", type: "lecture" },
];
