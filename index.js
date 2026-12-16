import { menuCategories } from './fetchData.js';
import { show } from './showMethod.js';
import * as readline from 'node:readline';
import moment from 'moment'
const today = moment.format('L')

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const cart = []
const history = []


//add the explicit type checks
const addToCart = (obj,quantity)=>{
    if(Number.isInteger(quantity)){
        const exist = cart.find((item => item.name === obj.name))
        if(exist){
            exist.quantity += quantity
        }else {
            cart.push({...obj,quantity})
        }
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

    console.log(`${"Keranjang".padStart(30,"=")+"".padEnd(20,"=")}\n`)
    if(cart.length === 0 ){
        console.log("\nKeranjang Masih Kosong!!\n")
        console.log(`${"".padEnd(50,"=")}\n`)
        const back = await userAnswer("Tekan ENTER untuk kembali")
        console.clear()
        return back;
    }
    cart.forEach((item, i)=>{
        const {name,price,quantity} = item
        const total = price*quantity
        totalPrice += total
        console.log(`${i+1}. ${name} : Rp. ${price.toLocaleString("id-ID")}`)
        console.log(`  Jumlah : ${quantity}`)
        console.log(`  Harga Total : Rp. ${total.toLocaleString("id-ID")}`)
    })
    console.log(`Total Bayar : ${totalPrice.toLocaleString("id-ID")}`)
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
            console.log(`${"Histori Pembelian".padStart(30,"=")+"".padEnd(20,"=")}\n`)
            console.log("Belum ada riwayat pembelian\n")
            console.log(`${"".padEnd(50,"=")}\n`)
            const back = await userAnswer("Tekan ENTER untuk kembali")
            console.clear()
            return back;
        }
        do{
            let totalPrice = 0
            console.log(`${"Histori Pembelian".padStart(30,"=")+"".padEnd(20,"=")}\n`)
            console.log(" Transaksi pada ".padStart(10,"=")+history[i].date+" ".padEnd(10,"="))
            console.log("\n")
            history[i].item.forEach((item,x)=>{
                const subTotal = item.price * item.quantity
                totalPrice += subTotal
                console.log(`${x+1}. ${item.name} (${item.quantity} pcs) : Rp. ${item.price.toLocaleString("id-ID")}`)
                console.log(`   Total Harga : Rp. ${ subTotal.toLocaleString("id-ID")}`)
            })
            console.log(`Total Bayar : Rp. ${ totalPrice.toLocaleString("id-ID")}`)
            console.log(`${"\n".padEnd(50,"=")}\n`)
            console.log("\nTekan ENTER untuk keluar dari menu")
            const nextTransaction = await userAnswer("Ketik Next/Prev untuk melihat History lain : ")
            console.log(`${"\n".padEnd(50,"=")}\n`)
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

const mainMenuInterface = async (showing) =>{
    try {
        let open = true

        while(open){
            showing.menu()
            const answer = await userAnswer("Masukan pilihan menu 1 - 4 : ")
            if(typeof answer !== "string"){
                console.log("inputan salah")
            }
            switch (answer) {
                case "1":
                    console.clear()
                    await menuCategoriesInterface(show)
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
//change the return into await to ensure loop work properly
const menuCategoriesInterface = async(showCategory) =>{
    try {
        let open = true

        while (open) {
            showCategory.category()
            await userAnswer("Masukan kategori menu pilihan anda : ")
            .then(async answer =>{
                 if (answer === "keluar") {
                    open = false;
                } else {
                    const selectedCategory = menuCategories[Number(answer) - 1];
                    if (selectedCategory) {
                        console.clear()
                        await menuItemInterface(showCategory.item,selectedCategory)
                        .then(()=>menuCategoriesInterface());
                    } else {
                        console.log("\n! Kategori tidak tersedia.");
                    }
                }
            }).then(()=>{
                 console.clear()
            })
            .catch((e)=>{
                console.log(`error : ${e}`)
            })
           
        }
    } catch (e) {
        console.log(e)
    }
}

const menuItemInterface = async (showItem,arr) =>{
    try {
        let open = true
        let str = 0
        let stp = 10
        
        while (open) {
            showItem(arr,str,stp)
            console.log(`[Info: Menampilkan ${str + 1}-${Math.min(stp, arr.item.length)} dari ${arr.item.length} item]`);
            const answer = (await userAnswer("Pilih menu pilihan anda : ")).trim().toLowerCase()
    
            if(answer === "keluar"){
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
                    if(quan>0 && typeof quan === "number"){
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

mainMenuInterface(show)