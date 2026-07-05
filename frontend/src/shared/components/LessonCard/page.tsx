// Imports Principais
import Image from "next/image";
import styles from "./lessoncard.module.css";

// Imagem estática para teste
import LessonImage from "../../../../public/lessons/lesson01.jpg";

interface ICardInfo {
  title: string;
  subtitle: string;
  japaneseText: string;
  progress: number;
  completed: boolean;
}

function LessonCard({
  title,
  subtitle,
  japaneseText,
  progress,
  completed,
}: ICardInfo) {
  const isCompleted = progress === 100 || completed;

  return (
    <article
      className={`${styles.lessonCard} ${isCompleted ? styles.completedCard : ""}`}
    >
      {/* Container da Imagem */}
      <div className={styles.imageWrapper}>
        <Image
          className={styles.lessonImage}
          src={LessonImage}
          alt={title}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 300px"
        />

        {/* Indicador de Conclusão */}
        {isCompleted && (
          <div className={styles.completedBadge} title="Lição Concluída">
            ✓
          </div>
        )}
      </div>

      {/* Conteúdo de Texto e Progresso */}
      <div className={styles.lessonOverlay}>
        <div className={styles.textContainer}>
          <h3 className={styles.lessonTitle}>{title}</h3>
          <p className={styles.lessonText}>{subtitle}</p>
          {/* Texto em japonês renderizado logo abaixo */}
          {japaneseText && (
            <p className={styles.japaneseText}>{japaneseText}</p>
          )}
        </div>

        {/* Barra de Progresso */}
        <div className={styles.progressContainer}>
          <div className={styles.progressBarBg}>
            <div
              className={styles.progressBarFill}
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className={styles.progressText}>{progress}%</span>
        </div>
      </div>
    </article>
  );
}

export { LessonCard };
