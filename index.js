import * as readline from 'node:readline';
const today = new Date().toLocaleString("id-ID")

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const cart = []
const history = []

const mainMenu = [
   "Pilih Menu",
   "Keranjang",
   "Struk Pembelian",
   "Keluar"
]

const menuCategories = [
    {
        name : "Bento",
        item : [
            { name: "HOKA SUKA SANKAKU AGE", price: 26364 },{ name: "HOKA SUKA 2 SANKAKU AGE", price: 39091 },{ name: "IRODORI BENTO - AGEMONO PLATTER", price: 61819 },{ name: "IRODORI BENTO 1", price: 54091 },
            { name: "IRODORI BENTO 2", price: 60455 },{ name: "PAKET BLACKPEPPER MISO CHICKEN", price: 36819 },{ name: "PREMIUM (FAVORITE) SET CHICKEN", price: 53637 },{ name: "PREMIUM SET BEEF", price: 65455 },
            { name: "HOKA HEMAT 1", price: 26819 },{ name: "HOKA HEMAT 2", price: 26819 },{ name: "VALUE SET 1", price: 32273 },{ name: "VALUE SET 2", price: 32273 },{ name: "SIMPLE SET CHICKEN TERIYAKI", price: 39546 },
            { name: "BENTO SPECIAL 1", price: 59091 },{ name: "BENTO SPECIAL 2", price: 64546 },{ name: "PAKET BENTO A", price: 57728 },{ name: "PAKET BENTO B", price: 48637 },{ name: "KIDZU BENTO 1", price: 50000 },
            { name: "KIDZU BENTO 2", price: 50000 },{ name: "ITAMEMONO PLATTER", price: 93637 },{ name: "SIMPLE SET CHICKEN YAKINIKU", price: 39546 },{ name: "PAKET BENTO B", price: 48637 }
        ]
    },
    {
        name : "Hoka Noodles",
        item : [
            { name: "UMAMI SHIO DRY RAMEN", price: 43637 },{ name: "CREAMY DRY RAMEN", price: 43637 },{ name: "TOKYO BOWL - WAFU YAKISOBA", price: 20000 },
            { name: "HOKKAIDO MISO RAMEN", price: 33637 },{ name: "SPICY RAMEN", price: 36364 },{ name: "TORI PAITAN RAMEN", price: 33637 }
        ]
    },
    {
        name : "Hoka Donburi",
        item : [
            { name: "SUPER BOWL CHICKEN TERIYAKI SANKAKU AGE", price: 32728 },{ name: "SUPER BOWL GYU SOBORO SHRIMP ROLL", price: 18182 },{ name: "S.BOWL GYU SOBORO TB", price: 18182 },{ name: "SUPER BOWL GYU SOBORO EGG CHICKEN ROLL", price: 18182 },
            { name: "YAKIMESHI ROYALE", price: 28637 },{ name: "OKAYU NI TAMAGO", price: 10455 },{ name: "YAKIMESHI", price: 10455 },{ name: "HOKA DELIGHT - MINI TORI BALL", price: 15000 },{ name: "HOKA DELIGHT - MINI SHRIMP ROLL", price: 15000 },
            { name: "TOKYO BOWL - GYU SOBORO DON", price: 20000 },{ name: "Super Bowl Beef Teriyaki + Egg Chicken Roll", price: 38182 },{ name: "SUPER BOWL BEEF TERIYAKI + SHRIMP ROLL", price: 38182 },{ name: "SUPER BOWL BEEF TERIYAKI + TORI BALL", price: 38182 },
        ]
    },
    {
        name : "Hoka Ala Carte",
        item : [
            { name: "KOBACHI BENTO 5", price: 19546 },{ name: "NORI MAKI UMASHIO MINI SHRIMP ROLL", price: 16364 },{ name: "NORI MAKI YAKIMESHI MINI SHRIMP ROLL", price: 16364 },
            { name: "NORI MAKI SPICY YAKIMESHI MINI SHRIMP ROLL", price: 16364 },{ name: "GYOZA KAWA CHIPS ORIGINAL", price: 9091 },{ name: "KATSU SANDO MAYO SAUCE", price: 18182 },
            { name: "YAKIMESHI BURRITO", price: 19546 },{ name: "SOBORO CREAMY KOROKKE 5 PCS", price: 29091 },{ name: "TAKOYAKI MENTAI", price: 36364 },
            { name: "TAKOYAKI ORIGINAL", price: 34546 },{ name: "SHUMAY FURAI (3pcs)", price: 14546 },{ name: "TAKOYAKI 5 PCS", price: 21364 }
        ]
    },
    {
        name : "Hoka Grab & Go",
        item : [
            { name: "SUPER BOWL CHICKEN TERIYAKI SANKAKU AGE 1", price: 32728 },{ name: "SUPER BOWL CHICKEN YAKINIKU SANKAKU AGE 2", price: 32728 },{ name: "SUPER BOWL GYU SOBORO SHRIMP ROLL", price: 18182 },
            { name: "S.BOWL GYU SOBORO TB", price: 18182 },{ name: "SUPER BOWL GYU SOBORO EGG CHICKEN ROLL", price: 18182 },{ name: "DOUBLE MEAT BEEF TERIYAKI + BEEF YAKINIKU", price: 78182 },{ name: "DOUBLE MEAT CHICKEN TERIYAKI + CHICKEN YAKINIKU", price: 58637 },
            { name: "DOUBLE MEAT MIX BEEF TERIYAKI + CHICKEN TERIYAKI", price: 68637 },{ name: "YAKIMESHI ROYALE A", price: 28637 },{ name: "YAKIMESHI ROYALE B", price: 28637 },{ name: "SPICY YAKIMESHI ROYALE A", price: 28637 },{ name: "SPICY YAKIMESHI ROYALE B", price: 28637 },
            { name: "OKAYU NI TAMAGO", price: 10455 },{ name: "YAKIMESHI", price: 10455 },{ name: "HOKA DELIGHT - MINI TORI BALL", price: 15000 },{ name: "HOKA DELIGHT - MINI SHRIMP ROLL", price: 15000 },{ name: "HOKA DELIGHT - CURRY MINCHE BALL", price: 15000 },
            { name: "TOKYO BOWL - GYU SOBORO DON", price: 20000 },{ name: "Super Bowl Beef Teriyaki + Egg Chicken Roll", price: 38182 },{ name: "SUPER BOWL BEEF TERIYAKI + SHRIMP ROLL", price: 38182 },{ name: "SUPER BOWL BEEF TERIYAKI + TORI BALL", price: 38182 },
            { name: "SUPER BOWL BEEF YAKINIKU + EGG CHICKEN ROLL", price: 38182 },{ name: "SUPER BOWL BEEF YAKINIKU + SHRIMP ROLL", price: 38182 },{ name: "SUPER BOWL BEEF YAKINIKU + TORI BALL", price: 38182 }
        ]
    },
    {
        name : "Drinks",
        item : [
            { name: "HOJICHA LATTE 250 ML", price: 19091 },{ name: "COFFEE LATTE 250 ML", price: 19091 },{ name: "HAZELNUT LATTE 250 ML", price: 19091 },{ name: "ROYALE CHOCOLATE 250 ML", price: 19091 },
            { name: "ICED COFFEE GANBATTE 250 ML", price: 16364 },{ name: "COLD OCHA", price: 9091 },{ name: "OCHA LYCHEE", price: 17273 },{ name: "Aqua", price: 9091 },{ name: "Teh Kotak Sosro", price: 9091 },
            { name: "ICED MILO", price: 10910 },{ name: "KOORI KONYAKU CHOCOLATE", price: 21819 },{ name: "KOORI KONYAKU STRAWBERRY", price: 21819 },{ name: "FRESH ORANGE JUICE", price: 17273 },{ name: "FRESH MELON JUICE", price: 17273 },
            { name: "ICED LEMON TEA", price: 10909 },{ name: "COCA COLA", price: 12728 },{ name: "MATCHA LATTE", price: 19091 }
        ]
    },
]

const show = {
    menu : ()=>{
        const welcomeTop = "Selamat Datang"
        const welcomeBot = "Di Hokben"
        console.log(welcomeTop.padStart(30,"=")+"".padEnd(20,"=")+"\n")
        for (let i=0;i<mainMenu.length;i++) {
            console.log(i+1+". "+mainMenu[i]);
        }
        console.log("\n"+welcomeBot.padStart(30,"=")+"".padEnd(20,"=")+"\n")
    },
    category :()=>{
        console.log("=======Kategori Menu=======\n")
        for (let i=0;i<menuCategories.length;i++) {
            console.log(i+1+". "+menuCategories[i].name);
        }
        console.log("\nKetik Keluar untuk keluar dari menu")
        console.log("\n===========================\n")
    }, 
    item : (arr,str,stp)=>{
        let {name, item}=arr

        console.log("\n".padEnd(20,"=")+name+"\n".padStart(20,"="))
        // for (let i=0;i<menuCategories[c].item.length;i++) {
        //     console.log(i+1+". "+menuCategories[c].item[i].name+" : "+menuCategories[c].item[i].price);
        // }
        const start = str
        if(item.length<stp){
            stp = item.length
        }
        while (str<stp) {
            console.log(str+1+". "+item[str].name+" : "+item[str].price.toLocaleString("id-ID"));
            str++
        }
        if(stp == item.length){
            console.log("\n".padEnd(50,"="))
        }else if(stp<item.length && start>0){
            console.log("\n<<prev ".padEnd(40,"=")+" next>>")
        }else if(stp == item.length){
            console.log("\n<<prev ".padEnd(50,"="))
        }else{
            console.log("\n"+" next>>".padStart(50,"="))
        }
        console.log("Ketik 'keluar' untuk keluar dari menu ini")
        console.log("Ketik next/prev untuk membuka menu lain\n")
        console.log("".padEnd(50,"="))
    }
}
// const showMainMenu = ()=>{
//     const welcomeTop = "Selamat Datang"
//     const welcomeBot = "Di Hokben"
//     console.log(welcomeTop.padStart(30,"=")+"".padEnd(20,"=")+"\n")
//     for (let i=0;i<mainMenu.length;i++) {
//         console.log(i+1+". "+mainMenu[i]);
//     }
//     console.log("\n"+welcomeBot.padStart(30,"=")+"".padEnd(20,"=")+"\n")
// }

// const showMenuCategory = ()=>{
//     console.log("=======Kategori Menu=======\n")
//     for (let i=0;i<menuCategories.length;i++) {
//         console.log(i+1+". "+menuCategories[i].name);
//     }
//     console.log("\nKetik Keluar untuk keluar dari menu")
//     console.log("\n===========================\n")
// }

// const showMenuItem = (arr,str,stp)=>{
//     let {name, item}=arr

//     console.log("\n".padEnd(20,"=")+name+"\n".padStart(20,"="))
//     // for (let i=0;i<menuCategories[c].item.length;i++) {
//     //     console.log(i+1+". "+menuCategories[c].item[i].name+" : "+menuCategories[c].item[i].price);
//     // }
//     const start = str
//     if(item.length<stp){
//         stp = item.length
//     }
//     while (str<stp) {
//         console.log(str+1+". "+item[str].name+" : "+item[str].price.toLocaleString("id-ID"));
//         str++
//     }
//     if(stp == item.length){
//         console.log("\n".padEnd(50,"="))
//     }else if(stp<item.length && start>0){
//         console.log("\n<<prev ".padEnd(40,"=")+" next>>")
//     }else if(stp == item.length){
//         console.log("\n<<prev ".padEnd(50,"="))
//     }else{
//         console.log("\n"+" next>>".padStart(50,"="))
//     }
//     console.log("Ketik 'keluar' untuk keluar dari menu ini")
//     console.log("Ketik next/prev untuk membuka menu lain\n")
//     console.log("".padEnd(50,"="))
// }

const addToCart = (obj,quantity)=>{
    const exist = cart.find((item => item.name === obj.name))
    if(exist){
        exist.quantity += quantity
    }else {
        cart.push({...obj,quantity})
    }
}

const userAnswer = (question) =>{
    return new Promise(resolve => {
        rl.question(question,(answer) => {
            resolve(answer);
        });
    })

}

const cartInterface = async () =>{
    let totalPrice = 0;

    console.log("Keranjang".padStart(30,"=")+"".padEnd(20,"=")+"\n")
    if(cart.length === 0 ){
        console.log("\nKeranjang Masih Kosong!!\n")
        console.log("".padEnd(50,"=")+"\n")
        const back = await userAnswer("Tekan ENTER untuk kembali")
        console.clear()
        return back;
    }
    cart.forEach((item, i)=>{
        let {name,price,quantity} = item
        const total = price*quantity
        totalPrice += total
        console.log((i+1)+". "+name+" : Rp. "+price.toLocaleString("id-ID"))
        console.log("  Jumlah : "+quantity)
        console.log("  Harga Total : Rp. "+total.toLocaleString("id-ID"))
    })
    console.log("Total Bayar : "+totalPrice.toLocaleString("id-ID"))
    console.log("\n".padEnd(50,"="))
    const checkOut = await userAnswer("Ketik 'bayar' untuk melakukan pembayaran, atau tekan Enter untuk kembali : ")
    if(checkOut.trim().toLowerCase() === "bayar"){
        history.unshift({
            date: today,
            item: [...cart]
        })
        cart.length = 0
        
    }
    console.clear()
    console.log("\nPembayaran Anda Berhasil!!\n")
}

const historyInterface = async () =>{
    try {
        let open = true
        let i = 0
        if(history.length === 0 ){
            console.log("Histori Pembelian".padStart(30,"=")+"".padEnd(20,"=")+"\n")
            console.log("Belum ada riwayat pembelian\n")
            console.log("".padEnd(50,"=")+"\n")
            const back = await userAnswer("Tekan ENTER untuk kembali")
            console.clear()
            return back;
        }
        do{
            let totalPrice = 0
            console.log("Histori Pembelian".padStart(30,"=")+"".padEnd(20,"=")+"\n")
            console.log(" Transaksi pada ".padStart(10,"=")+history[i].date+" ".padEnd(10,"="))
            console.log("\n")
            history[i].item.forEach((item,x)=>{
                const subTotal = item.price * item.quantity
                totalPrice += subTotal
                console.log(x+1+". "+item.name+" ("+item.quantity+" pcs) : Rp. "+item.price.toLocaleString("id-ID"))
                console.log("   Total Harga : Rp. "+ subTotal.toLocaleString("id-ID"))
            })
            console.log("Total Bayar : Rp. "+ totalPrice.toLocaleString("id-ID"))
            console.log("\n".padEnd(50,"=")+"\n")
            console.log("\nTekan ENTER untuk keluar dari menu")
            const nextTransaction = await userAnswer("Ketik Next/Prev untuk melihat History lain : ")
            console.log("\n".padEnd(50,"=")+"\n")
            switch (nextTransaction.trim().toLowerCase()) {
                case "next":
                    if(i === history.length-1){
                        console.clear()
                        console.log("Tidak ada transaksi lain")
                    }
                    else if(i<history.length){
                        console.clear()
                        i += 1
                    }else{
                        console.log("Sudah tidak ada transaksi lain")
                    }
                    break;
                case "prev":
                    if(i === 0){
                        console.clear()
                        console.log("Tidak ada transaksi lain")
                    }
                    else if(i<history.length){
                        console.clear()
                        i -= 1
                    }else{
                        console.log("Ini Transaksi terbaru")
                    }
                    break;
                default:
                    open=false
                    break;
            }
            
        }while(open)
        console.clear()
    } catch (e) {
        console.log(e)
    }
}

const mainMenuInterface = async () =>{
    try {
        let open = true

        while(open){
            show.menu()
            let answer = await userAnswer("Masukan pilihan menu 1 - 4 : ")

            switch (answer) {
                case "1":
                    console.clear()
                    await menuCategoriesInterface()
                    break;
                case "2" :
                    console.clear()
                    await cartInterface()
                    break;
                case "3" :
                    console.clear()
                    await historyInterface()
                    break;
                case "4"  :
                    console.clear()
                    open = false;
                    break;
                case "keluar" :
                    console.clear()
                    open = false;
                    break;
                default:
                    console.log("Pilihan Tidak ada!!")
                    break;
            }
        }
        console.log(" Terima kasih sudah memesan di Hokben ".padEnd(10,"=").padStart(10,"="))
        rl.close()
    } catch (e) {
        console.log(e)
    }
}

const menuCategoriesInterface = () =>{
    try {
        let open = true

        while (open) {
            show.category()
            return userAnswer("Masukan kategori menu pilihan anda : ")
            .then(answer =>{
                 if (answer === "keluar") {
                open = false;
                } else {
                    const selectedCategory = menuCategories[Number(answer) - 1];
                    if (selectedCategory) {
                        console.clear()
                        return menuItemInterface(selectedCategory)
                        .then(()=>menuCategoriesInterface());
                    } else {
                        console.log("\n! Kategori tidak tersedia.");
                    }
                }
            }).then(()=>{
                 console.clear()
            })
            .catch((e)=>{
                console.log("error : "+e)
            })
           
        }
    } catch (e) {
        console.log(e)
    }
}

const menuItemInterface = async (arr) =>{
    try {
        let open = true
        let str = 0
        let stp = 10
        
        while (open) {
            show.item(arr,str,stp)
            console.log(`[Info: Menampilkan ${str + 1}-${Math.min(stp, arr.item.length)} dari ${arr.item.length} item]`);
            let answer = (await userAnswer("Pilih menu pilihan anda : ")).trim().toLowerCase()
    
            if(answer == "keluar"){
                open = false
            }else if(answer=== "next" || answer === ">"){
                if(stp<arr.item.length){
                    console.clear()
                    str += 10
                    stp += 10
                }
            }else if(answer === "prev" || answer === "<"){
                if(str>=10){
                    console.clear()
                    str-=10
                    stp-=10
                }
            }else{
                const itemSelect = arr.item[Number(answer)-1]
                if(itemSelect){
                    const quan = parseInt(await userAnswer("Masukan jumlah item : "))
                    if(quan>0){
                        addToCart(itemSelect, quan)
                        console.log("Berhasil ditambahkan ke Keranjang")
                        const cont = (await userAnswer("Apakah ingin lanjut berbelanja ? (ya/tidak) : ")).trim().toLowerCase()
                        if(cont === "tidak"|| cont === 't'){
                            open = false
                        }
                    }else{
                        console.log("Jumlah tidak valid")
                    }
                }else{
                    console.log("Pilihan tidak ada!!")
                }
            }
            console.clear()
        }
    } catch (e) {
        console.log(e)
    }
}

mainMenuInterface()