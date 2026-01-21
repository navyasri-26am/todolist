const faqItems = document.querySelectorAll(".faq-item");
faqItems.forEach(item => {
    const question = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");
    question.addEventListener("click", () => {

        faqItems.forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.classList.remove("active");
                otherItem.querySelector(".faq-answer").style.maxHeight=null;
                otherItem.querySelector(".faq-question").setAttribute("aria-expanded", "false");
            }
        });

        item.classList.toggle("active");

        if(item.classList.contains("active")){
            answer.style.maxHeight=answer.scrollHeight+"px";
            question.setAttribute("aria-expanded","true");
        }else{
            answer.style.maxHeight=null;
            question.setAttribute("aria-expanded","true");
        }

        // const isActive = item.classList.toggle("active");
        // question.setAttribute("aria-expanded", isActive);
    });

});