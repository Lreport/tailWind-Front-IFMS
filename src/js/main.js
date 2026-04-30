import { metrics, questions } from "./data.js";
import { getIcon } from "./icons.js";
import "../styles/input.css";

const metricsContainer = document.querySelector("#metrics");
const questionsContainer = document.querySelector("#questions");

function renderMetrics() {
  metricsContainer.innerHTML = metrics
    .map(
      (metric) => `
        <article class="metric-card">
          <div class="flex items-start justify-between gap-4">
            <p class="metric-label">${metric.label}</p>
            ${getIcon(metric.icon)}
          </div>
          <strong class="metric-value">${metric.value}</strong>
          <p class="mt-3 text-sm font-medium ${metric.detailClass}">${metric.detail}</p>
        </article>
      `,
    )
    .join("");
}

function renderQuestions() {
  questionsContainer.innerHTML = questions
    .map(
      (question, index) => `
        <article class="question-row ${index === 0 ? "pb-5" : "pt-5"}">
          <span class="icon-box">${getIcon(question.icon)}</span>

          <div class="min-w-0 flex-1">
            <h3 class="truncate text-sm font-extrabold text-slate-950">${question.title}</h3>
            <p class="mt-1 truncate text-sm text-slate-500">${question.description}</p>
          </div>

          <span class="status-pill ${question.statusClass}">${question.status}</span>
        </article>
      `,
    )
    .join("");
}

renderMetrics();
renderQuestions();
