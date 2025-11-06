const element1 = React.createElement("h1", {id:"fi",className:"arpan",style:{backgroundColor:"blue",fontSize:"30px",color:"aqua"}}, "HELLO ARPAN");
const element2 = React.createElement("h2", {id:"si",className:"arpan",style:{backgroundColor:"black",fontSize:"30px",color:"aqua"}}, "Kaysa ho");

 // class r jaygay className likhlam ata class hisaba treate hoba . ar class akta preserve woard  
//ReactDom.render(element,document.getElementById('first'));

// render mana previous je asacha taka bad diya nutun je ascha taka push karo 
// mana element1 ja likhlam seta to akta div er modha acha . abar ami element 2 kao vatora rhakbo  to element1 update hoye element2 hoye jaba 
// ar thaka bachar upoy ar akta div bania tar modha element1 ar element2 k push kore . sai div ta k root er modha push karo

const div1 = React.createElement('div',{},[element1,element2]);

// ai ta hoy na akhan

const root = ReactDOM.createRoot(document.getElementById('first'));
//root.render(element);
root.render(div1);

//CDN : content Delivery Network 

//ami jodi js r modha HTML r code likhta chay likhte pare .JXS r madhama . js r modha html r mato code 