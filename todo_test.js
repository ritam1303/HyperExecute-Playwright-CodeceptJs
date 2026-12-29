Feature('ToDo');

Scenario('create todo item', ({ I }) => {
  I.amOnPage('https://www.testmuai.com/selenium-playground/todo-app/');
  I.waitForElement('#sampletodotext', 20);
  I.fillField('#sampletodotext', 'Write a guide');
  I.click('#addbutton');
  I.waitForText('Write a guide', 10);
  I.see('6 of 6 tasks remaining');
});
