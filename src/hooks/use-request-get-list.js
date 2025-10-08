import { useEffect } from 'react';

export const UseRequestGetList = (refresh, setList) => {
  useEffect(() => {
    fetch('http://localhost:3666/tasks')
      .then((response) => {
        if (!response.ok) {
          throw new Error('FRHRD');
        }

        return response.json();
      })
      .then((response) => setList(response))
      .catch((err) => console.log(err));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [refresh]);
};
