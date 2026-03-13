import Ravelin from 'ravelinjs/core+track+encrypt+promise';

export function setupCounter(element: HTMLButtonElement) {
  const ravelin = new Ravelin({
    publicKey: 'pk_test_1234567890'});
    const id = ravelin.core.id();
  let counter = 0;
  const setCounter = (count: number) => {
    counter = count;
    element.innerHTML = `Count is ${counter} + Ravelin ID is ${id}`;
  };
  element.addEventListener("click", () => setCounter(counter + 1));
  setCounter(0);
}
