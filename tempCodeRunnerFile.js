function a(){
  let va=30;
  return va;
}
function b(){
  let va=20;
  return va;
}
function c(){
  let va=10;
  return va;
}
console.log(a(function b() {
    let va = 20;
    return va;
}));
console.log(a(function c() {
    let va = 20;
    return va;
}));



