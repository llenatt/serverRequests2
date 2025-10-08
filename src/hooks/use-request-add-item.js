// import { useState } from 'react';

export const UseRequestAddItem = (setRefresh) => {
  const requestAddItem = (id, task) => {
    fetch('http://localhost:3666/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json;charset=utf-8 ' },
      body: JSON.stringify({
        id: id.toString(),
        task: task,
      }),
    }).then(() => setRefresh((prev) => !prev));
  };
  return requestAddItem;
};
