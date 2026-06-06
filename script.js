/*
  =====================================================
  FILE: script.js
  PURPOSE: Page ki interactivity (JS ka kaam).
           Yahan sirf ek kaam hai:
           Scroll karte waqt elements fade-in karein.
  
  CONCEPT: IntersectionObserver API
  Ye ek modern browser API hai jo batata hai kab
  koi element viewport (visible screen area) mein
  enter ya exit karta hai.
  Pehle ye kaam scroll event listener se karte the
  jo bahut slow tha. IntersectionObserver zyada
  efficient aur smooth hai.
  =====================================================
*/


/*
  STEP 1: INTERSECTIONOBSERVER BANAO
  
  new IntersectionObserver(callback, options) 
  
  callback = function jo tab chalti hai jab koi observed
             element viewport mein aata/jaata hai.
  
  entries = un sab elements ki list jinhe observe kar
            rahe hain aur jinka state abhi change hua.
*/
const observer = new IntersectionObserver(

    /* CALLBACK FUNCTION — entries array milta hai */
    (entries) => {

        /*
          entries.forEach() — har entry ke liye loop chalao.
          Ek entry = ek observed element ka snapshot.
        */
        entries.forEach(entry => {

            /*
              entry.isIntersecting:
              - true  = element ab viewport mein hai (visible hai)
              - false = element viewport se bahar gaya
              
              Jab element dikhne lage, 'visible' class add karo.
              CSS mein .reveal.visible { opacity: 1; ... } define hai.
            */
            if (entry.isIntersecting) {

                /* Element ko 'visible' class do — CSS animation chalega */
                entry.target.classList.add('visible');

                /*
                  observer.unobserve(element):
                  Ek baar animation ho gayi, dobara observe mat karo.
                  Fayda: Performance better hogi — baar baar callback
                  nahi chalega uss element ke liye.
                  
                  Agar hum ye nahi karte, to element bhi jab viewport
                  se bahar jaata to dobara observe hota rehta.
                */
                observer.unobserve(entry.target);
            }

        }); // forEach end
    }, // callback function end

    /*
      OPTIONS OBJECT — Observer ka behaviour configure karo.
      
      threshold: 0.15
      Matlab: Jab element ka 15% hissa screen pe aaye
      tab callback chalao.
      
      0    = element ki koi bhi pixel screen pe aate hi trigger
      0.5  = element ka 50% dikhne ke baad trigger
      1    = poora element dikhne ke baad trigger
      0.15 = thoda dikhte hi trigger — natural lagta hai
    */
    { threshold: 0.15 }

); // IntersectionObserver end


/*
  STEP 2: SAARE .reveal ELEMENTS OBSERVE KARO
  
  document.querySelectorAll('.reveal'):
  Poore page mein sare elements dhundo jinka class "reveal" hai.
  Ye ek NodeList return karta hai (array-jaisa).
  
  .forEach() se har ek element ko observer ke saath register karo.
  
  observer.observe(element):
  Is element ko watch karna shuru karo.
  Jab ye screen pe aayega, upar wali callback chalegi.
*/
document.querySelectorAll('.reveal').forEach(el => {
    observer.observe(el);
});


/*
  =====================================================
  SUMMARY — Poora flow samjho:
  
  1. Page load hota hai
  2. Sare .reveal elements dhundhe jaate hain
  3. Har element pe observer.observe() lagaya jaata hai
  4. User scroll karta hai
  5. Jab bhi koi .reveal element 15% visible hota hai:
     a. Entry.isIntersecting = true hoti hai
     b. Us element pe 'visible' class add hoti hai
     c. CSS transition se element fade-in + slide-up hota hai
     d. observer.unobserve() se us element ko watch karna band
  =====================================================
*/