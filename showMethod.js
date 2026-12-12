import { menuCategories } from "./fetchData.js"

const mainMenu = [
   "Pilih Menu",
   "Keranjang",
   "Struk Pembelian",
   "Keluar"
]

export const show = {
    menu : ()=>{
        const welcomeTop = "Selamat Datang"
        const welcomeBot = "Di Hokben"
        console.log(`${welcomeTop.padStart(30,"=")+"".padEnd(20,"=")}\n`)
        for (let i=0;i<mainMenu.length;i++) {
            console.log(`${i+1}. ${mainMenu[i]}`);
        }
        console.log(`\n${welcomeBot.padStart(30,"=")}${"".padEnd(20,"=")}\n`)
    },
    category :()=>{
        console.log("=======Kategori Menu=======\n")
        for (let i=0;i<menuCategories.length;i++) {
            console.log(`${i+1}. ${menuCategories[i].name}`);
        }
        console.log("\nKetik Keluar untuk keluar dari menu")
        console.log("\n===========================\n")
    }, 
    item : (arr,str,stp)=>{
        const {name, item}=arr

        console.log("\n".padEnd(20,"=")+name+"\n".padStart(20,"="))
        // for (let i=0;i<menuCategories[c].item.length;i++) {
        //     console.log(i+1+". "+menuCategories[c].item[i].name+" : "+menuCategories[c].item[i].price);
        // }
        const start = str
        if(item.length<stp){
            stp = item.length
        }
        while (str<stp) {
            console.log(`${str+1}. ${item[str].name} : ${item[str].price.toLocaleString("id-ID")}`);
            str++
        }
        if(stp === item.length && start === 0){
            console.log("\n".padEnd(50,"="))
        }else if(stp<item.length && start>0){
            console.log(`${"\n<<prev ".padEnd(40,"=")} next>>`)
        }else if(stp === item.length){
            console.log("\n<<prev ".padEnd(50,"="))
        }else{
            console.log(`\n${" next>>".padStart(50,"=")}`)
        }
        console.log("Ketik 'keluar' untuk keluar dari menu ini")
        console.log("Ketik next/prev untuk membuka menu lain\n")
        console.log("".padEnd(50,"="))
    }
}