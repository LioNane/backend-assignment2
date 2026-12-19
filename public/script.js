const categoryClasses = {
  'Underweight': 'underweight',
  'Normal weight': 'normal',
  'Overweight': 'overweight',
  'Obese': 'obese'
};

function renderError(message) {
  const $node = $($('#error-template')[0].content.cloneNode(true));
  $node.find('.message-box').text(message);
  $('#output').empty().append($node);
}

function renderResult(bmi, category) {
  const $node = $($('#result-template')[0].content.cloneNode(true));
  $node.find('.message-box').addClass(categoryClasses[category] || '');
  $node.find('.bmi-value').text(Number(bmi).toFixed(2));
  $node.find('.bmi-category').text(category);
  $('#output').empty().append($node);
}

$('#bmi-form').on('submit', async function (event) {
  event.preventDefault();

  const payload = {
    weight: $('#weight').val().trim(),
    height: $('#height').val().trim()
  };

  try {
    const response = await fetch('/calculate-bmi', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const data = await response.json();

    if (!response.ok) {
      renderError(data.error || 'Invalid input');
      return;
    }

    renderResult(data.bmi, data.category);
  } catch {
    renderError('Could not connect to the server');
  }
});