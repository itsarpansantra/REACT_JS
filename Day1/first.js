// create element through js


// const header1 = document.createElement('h1');
// header1.innerText = "hello arpan santra";
// header1.style.backgroundColor = "blue";
// header1.style.color ="white";
// header1.style.fontSize="30px";


// const header2 = document.createElement('h2');
// header2.innerText = "kayso ho ";
// header2.style.backgroundColor = "black";
// header2.style.color ="white";
// header2.style.fontSize="25px";


//ai sob lekhar thaka mi akta function call korbo
// React is a object
const React = {
    creatElement:function(tag,styles,children){
        const element = document.createElement(tag);

        if(typeof children==="object"){
            for(let value of children){
                element.append(value);
            }
        }
        else 
        element.innerText= children;

        //styles= fontSize:"30px",backgroundColor:"blue",color:"white"
        // ai bar ata for in loop lagia value access kore nilam
        //element.style[key] = element.style.fontSize . ar mana ata . aka aka value niba . 
        for(let key in styles){
            element.style[key] = styles[key];
        }
        return element;
    }
}
const header1=React.creatElement('h1',{fontSize:"30px",backgroundColor:"blue",color:"white"},"hello arpan");
const header2=React.creatElement('h2',{fontSize:"25px",backgroundColor:"black",color:"white"},"how are you");

// const root=document.getElementById('first');
// root.append(header1);
// root.append(header2);
// ai taro function bania pass kore debo

// now create a unordered list 

// create a list
const li1= React.creatElement('li',{},"HTML");
const li2= React.creatElement('li',{},"CSS");
const li3= React.creatElement('li',{},"JS");
const ul = React.creatElement('ul',{fontSize:"30px",backgroundColor:"blue",color:"white"},[li1,li2,li3]);

//ReactDom is a object
const ReactDom = {
    render: function(element,root){
        root.append(element);
    }
}

ReactDom.render(header1,document.getElementById('first'));
ReactDom.render(header2,document.getElementById('first'));
ReactDom.render(ul,document.getElementById('first'));