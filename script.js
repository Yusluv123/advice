// let advices = [
//     "Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga officiis exercitationem id, culpa, blanditiis excepturi autem temporibus optio saepe tempore minima sed, mollitia ullam vero? Ducimus modi perferendis dolor asperiores!",
//     "To be honest, you look great and amazing please clock it for me.",
//     "You are the most beautiful girl i have seen today please smile.",
//     "I never belived in love at first signl not until i saw you. can we go for a date.",
//     "Your normal day is someone's dream, so be thankful for everyday.",
//     "Always keeps smiling....the more you smiler, the more you forget your problems.",
//     "As a laday you need work hard so that someone's son will not be saying that he picked you up from a gotter.",
//     "Do you know a smiler can make you more beautiful so simler please.",
//     "The best relationship is when yesterday fight does not stop today's communication the best relationship",
//     "Three things i don't like when talking to me:  (1)Don't talk to me like i am your child, (2)Don't talk to me like i am supposed to be scared of you, (3)And never try to talk to me like i'm stupid.",
//     "I will never change my personality to make someone love me. Loving me is  your choice hating me is your decision.",
//     "I always feel better after talking to you no matter what's going on in my life.",
//     "For every day, i miss you.",
//     "Practice makes your brain stronger.",
//     "Drink water dehydration can reduce your focus",
//     "Mistakes help your brain grow.",
//     "computers work with logic, not magic.",
//     "Logic will help you think clearly.",
//     "Never be afraid to say, I do not know, let me find out.",
//     "Do not trust one source, check many source.",
//     "water is life, protect it.",
//     "Your brain remembers better when you learn.",
//     "DNA na instruction book inside your body.",
//     "coding na giving computer clear instruction.",
//     "Think before you act.",
//     "Be the reason person smile today.",
//     "Leave the world better than you meet am.",
//     "Never stop believing in you yourself.",
// ]

// let Text = 0
// function nextAdvice() {
//     // Text = Text +1;
//     let randomText;
//     do {
//         randomText = Math.floor(Math.random() * advices.length);
//     }
//     while (advices.length > 1 && randomText === Text);
//     Text = randomText;
//     document.getElementById("changeText").innerText = '"' + advices[Text] + '"';
//     document.getElementById("num").innerText = Text + 1;
// }


let advices;
let adviceId;
let adviceText;
const num = document.getElementById("num");
const changeText = document.getElementById("changeText");
const nextAdvice = document.getElementById("nextAdvice");

async function getAllAdvices() {
    const data = await fetch("https://api.adviceslip.com/advice");
    advices = await data.json();
    // console.log(advices);

    

    adviceId = advices.slip.id;
    adviceText = advices.slip.advice;

    num.textContent =adviceId;
    changeText.textContent = adviceText;
}
getAllAdvices()

nextAdvice.addEventListener("click", function(){
getAllAdvices()
})