 export function ResultReducer(CurntResult, { Tepy, paylode }) {

  const { FristNum, SecondNum } = paylode;
  let Res = 0;
  if (Tepy === "add") {
    Res = FristNum + SecondNum;
  } else if (Tepy === "sub") {
    Res = FristNum - SecondNum;
  } else if (Tepy === "mult") {
    Res = FristNum * SecondNum;
  } else if (Tepy === "div") {
    Res = FristNum / SecondNum;
  }

  return Res;
}