export const saveQuizScore = (score, total) => {
  const result = {
    score,
    total,
    percentage: Math.round((score / total) * 100),
    date: new Date().toLocaleString(),
  };

  localStorage.setItem("quizScore", JSON.stringify(result));
};

export const getLatestQuizScore = () => {
  const data = localStorage.getItem("quizScore");
  return data ? JSON.parse(data) : null;
};
