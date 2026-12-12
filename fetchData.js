const link = "https://raw.githubusercontent.com/Hamzobie/koda-b11-weekly1/refs/heads/main/menu.json"

const fetchData = async(links) =>{
    try {
        const res = await fetch(links)
        if(!res.ok){
            throw new Error(`HTTP ${res.status}`)
        }
        const data = await res.json()
        if(!Array.isArray(data)){
            throw new TypeError("Format data invalid")
        }
        return data
    } catch (err) {
        return `Error ini bang!${err}`
    }
} 

const menuCategories = await fetchData(link)

export {menuCategories}