/* ===== Duskway ads configuration =====
   Ads are OFF until you set enabled:true and paste your network details.
   Ads never load inside the games themselves, only on site pages.
   Adsterra banner example (copy the key, size and invoke URL from your Adsterra dashboard):
     leaderboard: {w:728,h:90,key:'YOUR_KEY',src:'https://YOUR-HOST/YOUR_KEY/invoke.js'}
   Mobile uses the 'mobile' slot (320x50) automatically on narrow screens. */
window.DUSKWAY_ADS={
  enabled:false,
  slots:{
    leaderboard:{w:728,h:90,key:'',src:''},
    mobile:{w:320,h:50,key:'',src:''},
    rectangle:{w:300,h:250,key:'',src:''}
  }
};
