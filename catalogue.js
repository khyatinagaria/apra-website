/* The products as shoppers see them: one card per product, with its sizes.
   Prices and descriptions come from products.js by handle (h).
   A size with no price yet has ask:true and shows "Price on WhatsApp". To start selling it,
   add it to products.js with its price and delete ask:true here.
   pack: images/packs/<pack>.webp   art: images/bg and the colours in ART (index.html)
   line: one-liner from the Canva ads   good: benefits   wide:true for packs wider than tall */
(() => {
/* What each product is good for, shown around the pack on hover or tap: [icon, top words, bottom words, shorter words for small cards if those are long].
   Every line comes from APRA: its Canva files, the words printed on the pack, or the product text on apraworld.com.
   Icons are named in ICONS in index.html. */
const NATURAL = ["leaf","100% natural","and pure"], NO_PRES = ["pure","No added","preservatives"], NO_COLOUR = ["colour","No artificial","colours"],
  NO_FLAVOUR = ["flavour","No artificial","flavouring"], FARMERS = ["farmers","2000+","farmers"], HOME = ["field","From","Bundelkhand"],
  FARM_FRESH = ["grain","Farm","fresh"], NO_PEST = ["bug","No","pesticides"];
const DAIRY = [NATURAL, NO_PRES, NO_COLOUR, NO_FLAVOUR, FARMERS, HOME];
const MILK = [["hot","Heated to 72°C","for 15 seconds"], ["cold","Quickly chilled","to 4°C"], NATURAL, FARMERS, ["milk","50+ milk","booths"], HOME];
window.APRA_CATALOGUE = [
  {id:"bilona-ghee", line:"The jar that empties first.", good:DAIRY, name:"A2 Bilona Cow Ghee", hi:"ए2 बिलोना गाय का घी", cat:"ghee", art:"ghee", brand:"Vedanti Natural", 
    more:["images/packs/bilona-spoon.webp"], sizes:[
    {h:"apra-bilona-method-cow-ghee-1-litre", size:"1 litre", pack:"bilona"},
    {h:"apra-bilona-method-cow-ghee-500ml", size:"500 ml", pack:"bilona"},
    {h:"apra-bilona-method-cow-ghee-4-5-kg", size:"4.5 kg", pack:"bilona-5l"}]},
  {id:"desi-ghee", line:"The jar that empties first.", good:DAIRY, name:"Pure Desi Ghee", hi:"शुद्ध देसी घी", cat:"ghee", art:"ghee", brand:"APRA", sizes:[
    {h:"apra-pure-desi-ghee-1-litre", size:"1 litre", pack:"ghee-box", more:["images/packs/ghee-side.webp"]},
    {h:"apra-pure-desi-ghee-500ml", size:"450 ml", pack:"ghee-box", more:["images/packs/ghee-side.webp"]},
    {h:"apra-pure-desi-ghee-200ml", size:"180 ml", pack:"ghee-200", more:["images/packs/ghee-200-side.webp"]},
    {h:"apra-pure-desi-ghee-15-kg", size:"15 kg", pack:"ghee-15kg", more:["images/packs/ghee-15kg-side-1.webp","images/packs/ghee-15kg-side-2.webp"]}]},
  {id:"kathiya-daliya", line:"Breakfast, the Bundelkhand way.", good:[["iron","Rich in","iron"], ["grain","Rich in","fibre"], ["muscle","Rich in","protein"], NO_PRES, NATURAL, HOME], name:"Kathiya Daliya", hi:"कठिया दलिया", cat:"daliya", art:"daliya", brand:"Vedanti Natural",
    more:["images/packs/daliya-back.webp","images/kathiya-daliya-500-gram-new-1.webp","images/kathiya-daliya-500-gram-new-3.webp"], sizes:[
    {h:"kathiya-daliya-700-gram", size:"700 g jar", pack:"daliya-700"},
    {h:"kathiya-daliya-500-gram", size:"500 g pouch", pack:"daliya-500"}]},
  {id:"kathiya-atta", line:"Good rotis start here.", good:[["food","Easy to","digest"], FARM_FRESH, NO_PRES, NO_PEST, NATURAL, HOME], name:"Kathiya Atta", hi:"कठिया आटा", cat:"atta", art:"atta", brand:"Vedanti Natural",
    more:["images/kathiya-atta-1-kg-new-2.webp"], sizes:[{h:"kathiya-atta-1-kg", size:"800 g", pack:"atta"}]},
  {id:"mustard-oil", line:"You'll smell it before you taste it.", good:[["heart","Heart-friendly","fats"], ["omega","Plant-based","omega-3"], ["drop","Cold","pressed"], NO_PRES, NO_PEST, HOME], name:"Cold Press Mustard Oil", hi:"सरसों का तेल", cat:"mustard", art:"mustard", brand:"Vedanti Natural",
    more:["images/packs/mustard-back.webp"], sizes:[{h:"mustard-oil-coldpress-1-litre", size:"1 litre", pack:"mustard"}]},
  {id:"gold-milk", line:"एक ईमानदार दूध", good:MILK, wide:true, name:"Gold Full Cream Milk", hi:"फुल क्रीम दूध", cat:"milk", art:"milk", brand:"APRA", sizes:[
    {h:"apra-full-cream-milk", size:"500 ml", pack:"gold"},
    {h:"apra-full-cream-milk-pouch-1-litre", size:"1 litre", pack:"gold"},
    {h:"apra-full-cream-milk-pouch-6-litre", size:"6 litre", pack:"gold"}]},
  {id:"toned-milk", line:"एक ईमानदार दूध", good:MILK, name:"Toned Milk", hi:"टोंड दूध", cat:"milk", art:"milk", brand:"APRA",
    more:["images/apra-toned-milk-500-ml-1.webp","images/apra-toned-milk-500-ml-2.webp"], sizes:[{h:"apra-toned-milk-500-ml", size:"500 ml", pack:"toned"}]},
  {id:"nano-milk", line:"एक ईमानदार दूध", good:MILK, name:"Nano Double Toned Milk", hi:"नैनो दूध", cat:"milk", art:"milk", brand:"APRA", sizes:[{h:"apra-nano-milk-180-ml", size:"180 ml", pack:"nano"}]},
  {id:"chai-milk", line:"Chai knows the difference.", good:MILK, name:"Chai Special Milk", hi:"चाय स्पेशल दूध", cat:"chai", art:"chai", brand:"APRA", sizes:[
    {h:"apra-chai-special-standard-milk-1-litre", size:"1 litre", pack:"chai"},
    {h:"apra-chai-special-pouch-500-ml", size:"500 ml", pack:"chai"}]},
  {id:"dahi-cup", line:"Set. Spoon. Repeat.", good:DAIRY, name:"Fresh Dahi Cup", hi:"ताज़ा दही कप", cat:"dahi", art:"dahi", brand:"APRA", sizes:[
    {h:"apra-dahi-cup-200-gm", size:"200 g", pack:"dahi-cup"},
    {h:"apra-dahi-cup-100-gm", size:"100 g", pack:"dahi-cup-100"}]},
  {id:"dahi-pouch", line:"Set. Spoon. Repeat.", good:DAIRY, name:"Fresh Dahi Pouch", hi:"ताज़ा दही पाउच", cat:"dahi", art:"dahi", brand:"APRA", sizes:[
    {h:"apra-dahi-pouch-400-gm", size:"400 g", pack:"dahi-pouch"},
    {h:"apra-dahi-pouch-200-gm", size:"200 g", pack:"dahi-pouch-200"}]},
  {id:"dahi-jar", line:"Set. Spoon. Repeat.", good:DAIRY, name:"Matka Dahi Jar", hi:"मटका दही", cat:"dahi", art:"dahi", brand:"APRA", sizes:[
    {h:"apra-dahi-jar-5-kg", size:"5 kg", pack:"dahi-jar"},
    {h:"apra-dahi-jar-15-kg", size:"15 kg", pack:"dahi-jar"}]},
  {id:"dahi-light", line:"Set. Spoon. Repeat.", good:[["light","Low","fat"], NATURAL, NO_PRES, NO_COLOUR, FARMERS, HOME], name:"Light Dahi Jar", hi:"लो फैट दही", cat:"dahi", art:"dahi", brand:"APRA", sizes:[{h:"apra-dahi-light-5-kg", size:"5 kg", pack:"dahi-jar-orange"}]},
  {id:"sada-chhachh", line:"After lunch, always.", good:[["gut","Probiotic","buttermilk"], NATURAL, NO_PRES, NO_COLOUR, FARMERS, HOME], name:"Sada Chhachh Buttermilk", hi:"सादा छाछ", cat:"chhachh", art:"chhachh", brand:"APRA", sizes:[
    {h:"apra-probiotic-buttermilk-700-ml", size:"700 ml", pack:"chhachh"},
    {h:"apra-probiotic-buttermilk-500-ml", size:"500 ml", pack:"chhachh"}]},
  {id:"namkeen-mattha", line:"After lunch, always.", good:DAIRY, wide:true, name:"Namkeen Mattha", hi:"नमकीन मट्ठा", cat:"chhachh", art:"chhachh", brand:"APRA", sizes:[{h:"apra-namkeen-matha-pouch-200-ml", size:"250 ml", pack:"mattha"}]},
  {id:"lassi", line:"Chill it. Snip it. Sip it.", good:DAIRY, wide:true, name:"Fresh Lassi", hi:"लस्सी", cat:"lassi", art:"lassi", brand:"APRA", sizes:[
    {h:"apra-lassi-pouch-200-gm", size:"200 g pouch", pack:"lassi"},
    {h:"apra-lassi-cup-200-gm", size:"200 g cup", pack:"lassi-cup"}]},
  {id:"paneer", line:"Matar is waiting.", good:[["muscle","High","protein"], ["check","100% freshness","guaranteed","Freshness guaranteed"], NATURAL, NO_PRES, NO_COLOUR, FARMERS], name:"Fresh Paneer", hi:"पनीर", cat:"paneer", art:"paneer", brand:"APRA", sizes:[{h:"apra-panner-1kg", size:"1 kg", pack:"paneer"}]},
  {id:"shreekhand", line:"One spoon is never one.", good:[["bone","Calcium & phosphorus","Bone strength", "Bone strength"], ["energy","Vitamins B2 & B12","Energy & nerves", "Energy & nerves"], ["heart","Potassium & magnesium","Vital minerals", "Vital minerals"], ["cool","Naturally cooling","Refreshing & digestive", "Naturally cooling"], ["gut","Live probiotics","Gut health", "Live probiotics"], ["muscle","Rich in protein","Muscle support", "Rich in protein"]], wide:true, name:"Ilaichi Shreekhand", hi:"इलाइची श्रीखंड", cat:"shreekhand", art:"shreekhand", brand:"APRA", sizes:[{h:"apra-shreekhand-90-gram", size:"100 g", pack:"shreekhand"}]},
  {id:"peanut-oil", line:"Pressed cold. Poured daily.", good:[["heart","Healthy","fats"], ["drop","Cold","pressed"], ["check","Export","quality"], NO_PRES, NO_PEST, HOME], name:"Cold Press Peanut Oil", hi:"मूंगफली का तेल", cat:"peanut", art:"peanut", brand:"Vedanti Natural", sizes:[{h:"peanut-oil-coldpress-1-litre", size:"1 litre", pack:"peanut", ask:true, more:["images/packs/peanut-back.webp"]}]},
  {id:"roasted-chana", line:"4 pm, sorted.", good:[FARM_FRESH, NATURAL, NO_PRES, HOME], name:"Roasted Chana", hi:"भुना हुआ चना", cat:"chana", art:"chana", brand:"Vedanti Natural", sizes:[{h:"roasted-chana-400-gram", size:"400 g", pack:"chana", ask:true, more:["images/packs/chana-back.webp"]}]},
  {id:"choker-atta", line:"Good rotis start here.", good:[NATURAL, ["grain","Chakki","fresh"], ["check","Premium","quality"], ["food","Choker","atta"]], name:"Ram Raja Choker Atta", hi:"चोकर आटा", cat:"atta", art:"atta", brand:"APRA", sizes:[{h:"choker-atta-25-kg", size:"25 kg", pack:"choker", ask:true}]},
  {id:"jaggery", line:"बुन्देलखण्ड के खेतों से", good:[["leaf","Natural &","unrefined"], FARM_FRESH, NO_PRES, HOME], name:"Jaggery", hi:"गुड़", cat:"gud", art:"gud", brand:"Vedanti Natural", soon:true, sizes:[{h:"jaggery", size:"", pack:"jaggery", ask:true}]},
  {id:"mewa-ladoo", line:"शुद्ध देसी घी, गुड़ लड्डू", good:[["drop","Pure","desi ghee"], ["food","Made with","jaggery"], ["grain","Made with","kathiya"], ["leaf","Made with","mewa"]], name:"Kathiya Mewa Ladoo", hi:"काठिया मेवा लड्डू", cat:"ladoo", art:"ladoo", brand:"Vedanti Natural", soon:true,
    more:["images/packs/ladoo-top.webp","images/packs/ladoo-side.webp"], sizes:[{h:"kathiya-mewa-ladoo", size:"", pack:"ladoo", ask:true}]},
  {id:"besan", line:"बुन्देलखण्ड के खेतों से", good:[FARM_FRESH, NATURAL, NO_PRES, HOME], name:"Besan", hi:"बेसन", cat:"besan", art:"besan", brand:"Vedanti Natural", soon:true,
    more:["images/packs/besan-back.webp"], sizes:[{h:"besan", size:"", pack:"besan", ask:true}]},
];
})();
