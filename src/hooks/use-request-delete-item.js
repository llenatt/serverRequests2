export const UseRequestDeleteItem = (setRefresh) => {
  const requestDeleteItem = (taskId) => {
    const URL = 'http://localhost:3666/tasks/' + taskId;
    fetch(URL, {
      method: 'DELETE',
    }).then(() => setRefresh((prev) => !prev));
  };
  return requestDeleteItem;
};
