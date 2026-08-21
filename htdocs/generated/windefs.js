'use strict';
export class WinDefs {
static get startWindow() {
    return {"40180":"40484"};
} 
static get mainFrame() { 
    return {"40180":"40204"};
}
constructor(){
this.obj={}
 
this.winDef={
'40180':{
'id':'40180',
'template':'t_40180',
'typeid':'40180',
'elname':'Шаблон экрана 1',
'objectid':'40169',
'accessInNavigation':'1',
'width':"1920",
'height':"1080",
'bordercolor':"rgb(128,128,128)",
'fontname':"Tahoma",
'tooltipfontsize':"12",
'tooltipitalic':"false",
'tooltipbold':"false",
'tooltipunderline':"false",
'tooltiptransparency':"100",
'tooltiptextcolor':"rgb(0,0,0)",
'tooltipbackgroundfill':"rgb(255,250,205)",
'tooltipframecolor':"rgb(170,170,168)",
'tooltipcornerradius':"0",
'tooltipborderthickness':"1",
},
'40484':{
'id':'40484',
'template':'t_40484',
'typeid':'40484',
'elname':'Окно 1',
'objectid':'40475',
'accessInNavigation':'0',
'width':"1920",
'height':"1080",
'borderthickness':"0",
'bordercolor':"rgb(128,128,128)",
'z':"0",
'tabindex':"0",
'hideifdenycontrol':"false",
'mousecursorkind':"0",
},

}
this.winMap={
  "40169": {
    "Шаблон экрана 1": "40180"
  },
  "40475": {
    "Окно 1": "40484"
  }
}
this.screenMap={
  "40180": "40484"
}
}
}