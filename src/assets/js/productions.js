
const slider = document.querySelector(".range-slider");
    const progress = slider.querySelector(".progress");
    const minPriceInput = slider.querySelector(".min-price");
    const maxPriceInput = slider.querySelector(".max-price");
    const minInput = slider.querySelector(".min-input");
    const maxInput = slider.querySelector(".max-input");

    const updateProgress = () => {
        const minValue = parseInt(minInput.value)
        const maxValue = parseInt(maxInput.value)

        const range = maxInput.max - minInput.min;
        const valueRange = maxValue - minValue;
        const width = valueRange / range * 100;

        const minOffest =(minValue-minInput.min)/range*100;

        progress.style.width=width+"%";
        progress.style.right=minOffest+"%";


        minPriceInput.value=minValue;
        maxPriceInput.value=maxValue;

    }

    minInput.addEventListener("input", () => {
        if (parseInt(minInput.value) >= parseInt(maxInput.value)) {
            maxInput.value = minInput.value;
        }
        updateProgress()
    })
    maxInput.addEventListener("input", () => {
        if (parseInt(maxInput.value) <= parseInt(minInput.value)) {
            minInput.value = maxInput.value;
        }
        updateProgress()
    })
    updateProgress()


    const productsWrapper=document.querySelector(".products-wrapper")
    const insertFakeItem = () => {
    
        const htmlItem = `<div class="p-6 group">
                            <div
                                    class="relative group-hover:scale-[103%] group-hover:shadow-item group-hover:shadow-[#5006b73c] transition duration-300 bg-white rounded-t-full rounded-b-[1800px] flex flex-col items-center justify-center p-5 gap-3">
                                <a href="productions.html" class="w-full h-full absolute left-0 top-0"></a>
                                <img src="assets/image/saffron.plus.jpg 1.png" alt="">
    
                                <h4 class="text-xl lg:text-lg md:text-base 2xl:text-xl">زعفران نگین ۱۰ گرمی</h4>
                                <div class="w-full flex justify-between">
                                    <a href=""
                                       class="group/a relative z-10 hover:bg-[--main-color]  hover:shadow-lg hover:shadow-[#4f06b754] transition-all duration-300 p-3 border border-[--main-color] rounded-xl">
                                        <img class="w-full" src="assets/image/icon/shopping-cart.svg" alt="">
                                        <img class="opacity-0 group-hover/a:opacity-100
                                     absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 justify-center"
                                             src="assets/image/icon/shopping-cart copy.svg" alt="">
                                    </a>
                                    <div class="flex flex-col justify-end items-end">
                                        <span class="text-lg">۲۰۰,۰۰۰<span class="p-1">تومان</span></span>
                                    </div>
                                </div>
                            </div>
                        </div>`;
    
        return htmlItem;
    };
    const insertFakeItems = (count) => {  
        if (! productsWrapper) return;
        
        for (let i = 1; i <= count; i++) {
            const htmlItem = insertFakeItem();
    
            productsWrapper.insertAdjacentHTML('beforeend', htmlItem);
        }
    };
    insertFakeItems(9);
   