const results = [
  {
    name: 'Comminuted Fracture',
    percent: 91.2,
    pathology: 'AI检测到典型粉碎性骨折特征，存在多处骨片分离现象'
  },
  {
    name: 'Transverse Fracture',
    percent: 5.7,
    pathology: '局部存在横向骨折线可能'
  },
  {
    name: 'Fracture Dislocation',
    percent: 3.1,
    pathology: '轻度关节不稳定风险'
  }
];

const container = document.getElementById('results');

function renderResults() {
  container.innerHTML = '';

  results.forEach((item, index) => {
    container.innerHTML += `
      <div class="result-card">
        <h3>${index + 1}. ${item.name}</h3>

        <p><strong>AI Confidence：</strong>${item.percent}%</p>

        <div class="progress">
          <div class="progress-bar" style="width:${item.percent}%"></div>
        </div>

        <p style="margin-top:15px;">
          <strong>病理分析：</strong>
          ${item.pathology}
        </p>
      </div>
    `;
  });
}

renderResults();

function classifyImage() {
  alert('AI 正在分析医学影像...');
}

const imageInput = document.getElementById('imageInput');
const preview = document.getElementById('preview');

imageInput.addEventListener('change', function(e) {
  const file = e.target.files[0];

  if(file) {
    preview.src = URL.createObjectURL(file);
  }
});
