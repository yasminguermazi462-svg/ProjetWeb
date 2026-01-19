function corrigerQuiz() {
  let score = 0;
  let form = document.forms["quizForm"];

  if (form.q1.value === "b") score++;

  if (form.q2.value === "b") score++;

  if (form.q3.value === "a") score++;

  if (form.q4.value === "b") score++;

  if (form.q5.value === "b") score++;

  if (form.q6.value === "a") score++;

  if (form.q7.value === "a") score++;

  if (form.q8.value === "b") score++;

  if (form.q9.value === "a") score++;

  if (form.q10.value === "b") score++;

  let res = "Résultat du Quiz: " + " Votre score : " + score + " / 10 ";

  alert(res);
}
