let isPhoneDisplayed = false;
let originalText;

async function showWelcomePanel() {
  const welcomePanel = document.querySelector('.welcome-panel');
  welcomePanel.style.display = 'grid';
  const description = document.querySelector('.description');
  description.style.display = 'block';
  originalText = description.textContent;
}

function actionButtonClick() {
  const description = document.querySelector('.description');

  if (!isPhoneDisplayed) {
    description.textContent = '05 64 10 09 47';
    description.style.textAlign = 'center';
    isPhoneDisplayed = true;
  } else {
    description.textContent = originalText;
    description.style.textAlign = 'left';
    isPhoneDisplayed = false;
  }
}

showWelcomePanel();
