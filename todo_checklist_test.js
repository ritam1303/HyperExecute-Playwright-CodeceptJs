Feature('ToDo checklist');

Scenario('mark a todo item as done', ({ I }) => {
  I.amOnPage('https://www.testmuai.com/selenium-playground/todo-app/');
  I.waitForText('5 of 5 tasks remaining', 20);
  I.click("input[name='li1']");
  I.waitForText('4 of 5 tasks remaining', 10);
});
