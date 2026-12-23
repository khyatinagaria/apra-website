/* The products as shoppers see them: one card per product, with its sizes.
   Prices and descriptions come from products.js by handle (h).
   A size with no price yet has ask:true and shows "Price on WhatsApp". To start selling it,
   add it to products.js with its price and delete ask:true here.
   pack: images/packs/<pack>.webp   art: images/bg, images/word and the colours in ART (index.html) */
window.APRA_CATALOGUE = [
  {id:"bilona-ghee", name:"A2 Bilona Cow Ghee", hi:"ए2 बिलोना गाय का घी", cat:"ghee", art:"ghee", brand:"Vedanti Natural", sizes:[
    {h:"apra-bilona-method-cow-ghee-1-litre", size:"1 litre", pack:"bilona"},
    {h:"apra-bilona-method-cow-ghee-500ml", size:"500 ml", pack:"bilona"},
    {h:"apra-bilona-method-cow-ghee-4-5-kg", size:"4.5 kg", pack:"bilona-5l"}]},
  {id:"desi-ghee", name:"Pure Desi Ghee", hi:"शुद्ध देसी घी", cat:"ghee", art:"ghee", brand:"APRA", sizes:[
    {h:"apra-pure-desi-ghee-1-litre", size:"1 litre", pack:"ghee-box"},
    {h:"apra-pure-desi-ghee-500ml", size:"450 ml", pack:"ghee-box"},
    {h:"apra-pure-desi-ghee-200ml", size:"180 ml", pack:"ghee-200"},
    {h:"apra-pure-desi-ghee-15-kg", size:"15 kg", pack:"ghee-15kg"}]},
  {id:"kathiya-daliya", name:"Kathiya Daliya", hi:"कठिया दलिया", cat:"daliya", art:"daliya", brand:"Vedanti Natural",
    more:["images/packs/daliya-back.webp","images/kathiya-daliya-500-gram-new-1.webp","images/kathiya-daliya-500-gram-new-3.webp"], sizes:[
    {h:"kathiya-daliya-700-gram", size:"700 g jar", pack:"daliya-700"},
    {h:"kathiya-daliya-500-gram", size:"500 g pouch", pack:"daliya-500"}]},
  {id:"kathiya-atta", name:"Kathiya Atta", hi:"कठिया आटा", cat:"atta", art:"atta", brand:"Vedanti Natural",
    more:["images/kathiya-atta-1-kg-new-2.webp"], sizes:[{h:"kathiya-atta-1-kg", size:"800 g", pack:"atta"}]},
  {id:"mustard-oil", name:"Cold Press Mustard Oil", hi:"सरसों का तेल", cat:"mustard", art:"mustard", brand:"Vedanti Natural",
    more:["images/packs/mustard-back.webp"], sizes:[{h:"mustard-oil-coldpress-1-litre", size:"1 litre", pack:"mustard"}]},
  {id:"gold-milk", name:"Gold Full Cream Milk", hi:"फुल क्रीम दूध", cat:"milk", art:"milk", brand:"APRA", sizes:[
    {h:"apra-full-cream-milk", size:"500 ml", pack:"gold"},
    {h:"apra-full-cream-milk-pouch-1-litre", size:"1 litre", pack:"gold"},
    {h:"apra-full-cream-milk-pouch-6-litre", size:"6 litre", pack:"gold"}]},
  {id:"toned-milk", name:"Toned Milk", hi:"टोंड दूध", cat:"milk", art:"milk", brand:"APRA",
    more:["images/apra-toned-milk-500-ml-1.webp","images/apra-toned-milk-500-ml-2.webp"], sizes:[{h:"apra-toned-milk-500-ml", size:"500 ml", pack:"toned"}]},
  {id:"nano-milk", name:"Nano Double Toned Milk", hi:"नैनो दूध", cat:"milk", art:"milk", brand:"APRA", sizes:[{h:"apra-nano-milk-180-ml", size:"180 ml", pack:"nano"}]},
  {id:"chai-milk", name:"Chai Special Milk", hi:"चाय स्पेशल दूध", cat:"chai", art:"chai", brand:"APRA", sizes:[
    {h:"apra-chai-special-standard-milk-1-litre", size:"1 litre", pack:"chai"},
    {h:"apra-chai-special-pouch-500-ml", size:"500 ml", pack:"chai"}]},
  {id:"dahi-cup", name:"Fresh Dahi Cup", hi:"ताज़ा दही कप", cat:"dahi", art:"dahi", brand:"APRA", sizes:[
    {h:"apra-dahi-cup-200-gm", size:"200 g", pack:"dahi-cup"},
    {h:"apra-dahi-cup-100-gm", size:"100 g", pack:"dahi-cup-100"}]},
  {id:"dahi-pouch", name:"Fresh Dahi Pouch", hi:"ताज़ा दही पाउच", cat:"dahi", art:"dahi", brand:"APRA", sizes:[
    {h:"apra-dahi-pouch-400-gm", size:"400 g", pack:"dahi-pouch"},
    {h:"apra-dahi-pouch-200-gm", size:"200 g", pack:"dahi-pouch-200"}]},
  {id:"dahi-jar", name:"Matka Dahi Jar", hi:"मटका दही", cat:"dahi", art:"dahi", brand:"APRA", sizes:[
    {h:"apra-dahi-jar-5-kg", size:"5 kg", pack:"dahi-jar"},
    {h:"apra-dahi-jar-15-kg", size:"15 kg", pack:"dahi-jar"}]},
  {id:"dahi-light", name:"Light Dahi Jar", hi:"लो फैट दही", cat:"dahi", art:"dahi", brand:"APRA", sizes:[{h:"apra-dahi-light-5-kg", size:"5 kg", pack:"dahi-jar-orange"}]},
  {id:"sada-chhachh", name:"Sada Chhachh Buttermilk", hi:"सादा छाछ", cat:"chhachh", art:"chhachh", brand:"APRA", sizes:[
    {h:"apra-probiotic-buttermilk-700-ml", size:"700 ml", pack:"chhachh"},
    {h:"apra-probiotic-buttermilk-500-ml", size:"500 ml", pack:"chhachh"}]},
  {id:"namkeen-mattha", name:"Namkeen Mattha", hi:"नमकीन मट्ठा", cat:"chhachh", art:"chhachh", brand:"APRA", sizes:[{h:"apra-namkeen-matha-pouch-200-ml", size:"250 ml", pack:"mattha"}]},
  {id:"lassi", name:"Fresh Lassi", hi:"लस्सी", cat:"lassi", art:"lassi", brand:"APRA", sizes:[
    {h:"apra-lassi-pouch-200-gm", size:"200 g pouch", pack:"lassi"},
    {h:"apra-lassi-cup-200-gm", size:"200 g cup", pack:"lassi-cup"}]},
  {id:"paneer", name:"Fresh Paneer", hi:"पनीर", cat:"paneer", art:"paneer", brand:"APRA", sizes:[{h:"apra-panner-1kg", size:"1 kg", pack:"paneer"}]},
  {id:"shreekhand", name:"Ilaichi Shreekhand", hi:"इलाइची श्रीखंड", cat:"shreekhand", art:"shreekhand", brand:"APRA", sizes:[{h:"apra-shreekhand-90-gram", size:"100 g", pack:"shreekhand"}]},
  {id:"peanut-oil", name:"Cold Press Peanut Oil", hi:"मूंगफली का तेल", cat:"peanut", art:"peanut", brand:"Vedanti Natural", sizes:[{h:"peanut-oil-coldpress-1-litre", size:"1 litre", pack:"peanut", ask:true}]},
  {id:"roasted-chana", name:"Roasted Chana", hi:"भुना हुआ चना", cat:"chana", art:"chana", brand:"Vedanti Natural", sizes:[{h:"roasted-chana-400-gram", size:"400 g", pack:"chana", ask:true}]},
  {id:"choker-atta", name:"Ram Raja Choker Atta", hi:"चोकर आटा", cat:"atta", art:"atta", brand:"APRA", sizes:[{h:"choker-atta-25-kg", size:"25 kg", pack:"choker", ask:true}]},
  {id:"jaggery", name:"Jaggery", hi:"गुड़", cat:"gud", art:"gud", brand:"Vedanti Natural", soon:true, sizes:[{h:"jaggery", size:"", pack:"jaggery", ask:true}]},
];
