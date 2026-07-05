import styles from "./learn.module.css";
import { LessonCard } from "@/shared/components/LessonCard/page";

function LearnPage() {
  const lessons = [
    {
      id: 0,
      title: "Lição 1",
      subtitle: "Eu sou Sakura",
      japaneseText: "私はサクラです",
      progress: 100,
      completed: true,
    },
    {
      id: 1,
      title: "Lição 2",
      subtitle: "Eu sou Sakura",
      japaneseText: "私はサクラです",
      progress: 92,
      completed: false,
    },
    {
      id: 2,
      title: "Lição 3",
      subtitle: "Eu sou Sakura",
      japaneseText: "私はサクラです",
      progress: 83,
      completed: false,
    },
    {
      id: 3,
      title: "Lição 4",
      subtitle: "Eu sou Sakura",
      japaneseText: "私はサクラです",
      progress: 69,
      completed: false,
    },
  ];

  return (
    <div className={styles.page}>
      <main className={styles.learnContainer}>
        <h1 className={styles.learnTitle}>Unidade 1</h1>
        <hr className={styles.animesAiringHr} />

        {/* O Grid envelopa os cards aqui na página principal */}
        <div className={styles.cardsGrid}>
          {lessons?.map((lesson) => (
            <LessonCard
              key={lesson.id}
              title={lesson.title}
              subtitle={lesson.subtitle}
              japaneseText={lesson.japaneseText}
              progress={lesson.progress}
              completed={lesson.completed}
            />
          ))}
        </div>
      </main>
    </div>
  );
}

export default LearnPage;
