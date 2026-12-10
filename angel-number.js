/*! angel-number.js – tiny, dependency-free angel number helper. MIT License. https://angelnumbermean.com */
(function(g){
  var M={
    1:{theme:'New beginnings',text:'A fresh start, independence and the power of your thoughts.'},
    2:{theme:'Balance and partnership',text:'Trust, patience, cooperation and divine timing.'},
    3:{theme:'Creativity and support',text:'Self-expression, growth and encouragement from your guides.'},
    4:{theme:'Stability and protection',text:'Hard work, strong foundations and feeling protected.'},
    5:{theme:'Change and freedom',text:'Big change, adventure and new experiences on the way.'},
    6:{theme:'Home and balance',text:'Care, responsibility and rebalancing what you give.'},
    7:{theme:'Spiritual insight',text:'Intuition, inner wisdom and being on the right path.'},
    8:{theme:'Abundance and power',text:'Money, success, karma and personal authority.'},
    9:{theme:'Completion',text:'Endings, compassion and making room for a new cycle.'},
    11:{theme:'Master number 11',text:'Awakening, intuition and spiritual insight at a higher level.'},
    22:{theme:'Master number 22',text:'The master builder: turning big dreams into real results.'},
    33:{theme:'Master number 33',text:'The master teacher: compassion, healing and service.'}
  };
  function sum(s){return String(s).split('').reduce(function(a,d){return a+(+d||0)},0)}
  function reduce(n){var s=String(n).replace(/\D/g,'');if(!s)return null;var x=sum(s);while(x>9&&[11,22,33].indexOf(x)<0){x=sum(x)}return x}
  function meaning(r){return M[r]||{theme:'Unknown',text:'Enter digits only.'}}
  function url(n){return 'https://angelnumbermean.com/'+String(n).replace(/\D/g,'')+'-angel-number-meaning/'}
  var api={reduce:reduce,meaning:meaning,url:url};
  if(typeof module!=='undefined'&&module.exports){module.exports=api}else{g.AngelNumber=api}
})(this);
