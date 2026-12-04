const SERVER_URL = 'https://29.javascript.htmlacademy.pro/kekstagram';

const getData = () => {
  return fetch(SERVER_URL + '/data').then((response) => {
    if (!response.ok) {
      throw new Error('Не удалось загрузить данные');
    }

    return response.json();
  });
};

const sendData = (body) => {
  return fetch(SERVER_URL, {
    method: 'POST',
    body
  }).then((response) => {
    if (!response.ok) {
      throw new Error('Не удалось отправить данные');
    }

    return response;
  });
};

export { getData, sendData };
