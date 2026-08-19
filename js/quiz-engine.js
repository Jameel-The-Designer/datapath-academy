/* ==========================================================================
   DataPath Academy — Quiz engine
   Renders mcq/predict questions, grades them, and produces a mistake review.
   ========================================================================== */

window.DPA = window.DPA || {};

DPA.Quiz = (function () {
  function normalize(str) {
    return String(str)
      .trim()
      .toLowerCase()
      .replace(/\s+/g, " ")
      .replace(/^['"]|['"]$/g, "");
  }

  function isCorrect(question, userAnswer) {
    if (question.type === "mcq") {
      return Number(userAnswer) === question.answer;
    }
    if (question.type === "predict") {
      return normalize(userAnswer) === normalize(question.answer);
    }
    return false;
  }

  function render(container, quiz, onSubmit) {
    container.innerHTML = "";
    const answers = new Array(quiz.length).fill(null);

    quiz.forEach((q, qi) => {
      const qEl = document.createElement("div");
      qEl.className = "quiz-q";
      qEl.dataset.qi = qi;

      const num = document.createElement("div");
      num.className = "quiz-q__num";
      num.textContent = `Question ${qi + 1} of ${quiz.length}`;
      qEl.appendChild(num);

      const qText = document.createElement("h4");
      qText.style.marginTop = "8px";
      qText.textContent = q.q;
      qEl.appendChild(qText);

      if (q.code) {
        const pre = document.createElement("pre");
        pre.textContent = q.code;
        qEl.appendChild(pre);
      }

      const feedback = document.createElement("div");
      feedback.className = "quiz-feedback";

      if (q.type === "mcq") {
        const opts = document.createElement("div");
        opts.className = "quiz-opts";
        q.options.forEach((opt, oi) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "quiz-opt";
          btn.innerHTML = `<span class="key">${String.fromCharCode(65 + oi)}</span><span>${_esc(opt)}</span>`;
          btn.addEventListener("click", () => {
            if (qEl.dataset.answered) return;
            qEl.dataset.answered = "1";
            answers[qi] = oi;
            const correct = isCorrect(q, oi);
            [...opts.children].forEach((b, bi) => {
              if (bi === q.answer) b.classList.add("is-correct");
              else if (bi === oi && !correct) b.classList.add("is-incorrect");
              b.disabled = true;
            });
            feedback.textContent = (correct ? "Correct — " : "Not quite — ") + q.explain;
            feedback.classList.add("is-visible", correct ? "is-correct" : "is-incorrect");
          });
          opts.appendChild(btn);
        });
        qEl.appendChild(opts);
      } else if (q.type === "predict") {
        const wrap = document.createElement("div");
        wrap.style.marginTop = "12px";
        const input = document.createElement("input");
        input.type = "text";
        input.className = "quiz-input";
        input.placeholder = "Type exactly what you think gets printed…";
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn btn--soft btn--sm";
        btn.style.marginTop = "8px";
        btn.textContent = "Check answer";
        btn.addEventListener("click", () => {
          if (qEl.dataset.answered) return;
          qEl.dataset.answered = "1";
          answers[qi] = input.value;
          const correct = isCorrect(q, input.value);
          input.disabled = true;
          btn.disabled = true;
          feedback.textContent = (correct ? "Correct — " : `Not quite. Expected: ${q.answer} — `) + q.explain;
          feedback.classList.add("is-visible", correct ? "is-correct" : "is-incorrect");
        });
        input.addEventListener("keydown", (e) => {
          if (e.key === "Enter") btn.click();
        });
        wrap.appendChild(input);
        wrap.appendChild(btn);
        qEl.appendChild(wrap);
      }

      qEl.appendChild(feedback);
      container.appendChild(qEl);
    });

    const submitRow = document.createElement("div");
    submitRow.style.marginTop = "8px";
    const submitBtn = document.createElement("button");
    submitBtn.type = "button";
    submitBtn.className = "btn btn--primary btn--full";
    submitBtn.textContent = "Finish quiz & see my score";
    submitBtn.addEventListener("click", () => {
      const unanswered = answers.some((a) => a === null);
      if (unanswered) {
        if (!confirm("You haven't answered every question. Finish anyway?")) return;
      }
      const result = grade(quiz, answers);
      if (onSubmit) onSubmit(result);
    });
    submitRow.appendChild(submitBtn);
    container.appendChild(submitRow);
  }

  function grade(quiz, answers) {
    const details = quiz.map((q, qi) => {
      const userAnswer = answers[qi];
      const correct = userAnswer !== null && userAnswer !== undefined && userAnswer !== "" ? isCorrect(q, userAnswer) : false;
      return {
        question: q.q,
        type: q.type,
        userAnswer: q.type === "mcq" ? (userAnswer !== null && userAnswer !== undefined ? q.options[userAnswer] : "(no answer)") : (userAnswer || "(no answer)"),
        correctAnswer: q.type === "mcq" ? q.options[q.answer] : q.answer,
        correct,
        explain: q.explain,
      };
    });
    const correctCount = details.filter((d) => d.correct).length;
    return { correct: correctCount, total: quiz.length, details };
  }

  function _esc(s) {
    const d = document.createElement("div");
    d.textContent = s;
    return d.innerHTML;
  }

  return { render, grade, isCorrect, normalize };
})();
