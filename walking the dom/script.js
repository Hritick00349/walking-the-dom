console.log("helloworld")
// document.body
// <body>

// document.body.childNodes
// NodeList(5) [ #text, div.container, #text, script, #text
//  ]

// document.body.childNodes[0]
// #text "\n    "

// document.body.childNodes[1].childNodes

// NodeList(11) [ #text, div.box, #text, div.box, #text, div.box, #text, div.box, #text, div.box, … ] -->
// document.body.firstElementChild
// <div class="container">

// document.body.firstElementChild.childNodes
// NodeList(13) [ #text, <!--  ?hey how are you   -->, #text, div.box, #text, div.box, #text, div.box, #text, div.box
// , … ]

// document.body.firstElementChild.children
// HTMLCollection { 0: div.box, 1: div.box, 2: div.box, 3: div.box, 4: div.box, length: 5 }


// document.body.firstElementChild.children[0]
// <div class="box">

// document.body.firstElementChild.children[1]
// <div class="box">

// document.body.firstElementChild.children[3].nextElementSibling
// <div class="box">

// document.body.firstElementChild.children[0].previousElementSibling
// null
// document.body.firstElementChild.children[3].previousElementSibling
// <div class="box">