
const CONFIG={
  hero:"https://mobile.yangkeduo.com",
  jp:"https://mobile.yangkeduo.com",
  kr:"https://mobile.yangkeduo.com",
  sea:"https://mobile.yangkeduo.com",
  bottom:"https://mobile.yangkeduo.com"
};

function goBuy(k){
  window.open(CONFIG[k]||CONFIG.hero);
}
