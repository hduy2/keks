const SERVER_URL = 'https://29.javascript.htmlacademy.pro/kekstagram';

const Route = {
  GET_DATA: '/data',
  SEND_DATA: '/',
};

const HttpMethod = {
  POST: 'POST',
};

const ErrorText = {
  GET_DATA: 'Не удалось загрузить данные',
  SEND_DATA: 'Не удалось отправить данные',
};

const load = (route, errorText, method = 'GET', body = null) =>
  fetch(`${SERVER_URL}${route}`, { method, body })
    .then((response) => {
      if (!response.ok) {
        throw new Error(errorText);
      }

      return response.json();
    });

const getData = () => load(Route.GET_DATA, ErrorText.GET_DATA);

const sendData = (body) =>
  fetch(`${SERVER_URL}${Route.SEND_DATA}`, {
    method: HttpMethod.POST,
    body,
  }).then((response) => {
    if (!response.ok) {
      throw new Error(ErrorText.SEND_DATA);
    }

    return response;
  });

export { getData, sendData };
