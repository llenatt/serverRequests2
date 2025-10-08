export const UseRequestEditItem = (setRefresh) => {
  const requestEditItem = (taskId, task) => {
    const URL = 'http://localhost:3666/tasks/' + taskId;
    fetch(URL, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json;charset=utf-8' },
      body: JSON.stringify({
        task: task,
      }),
    }).then(() => setRefresh((prev) => !prev));
  };
  return requestEditItem;
};
