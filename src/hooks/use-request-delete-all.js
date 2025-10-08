export const UseRequestDeleteAll = (setRefresh) => {
  const requestDeleteAll = (list) => {
    Promise.all(
      list.map(({ id }) => {
        const URL = 'http://localhost:3666/tasks/' + id;
        return fetch(URL, {
          method: 'DELETE',
        });
      })
    ).then(() => setRefresh((prev) => !prev));
  };

  return requestDeleteAll;
};
