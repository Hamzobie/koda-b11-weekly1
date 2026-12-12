# CLI App for ordering menu from Hokben 

## About this App

This app is a CLI app that simulate ordering menu from Hokben. This app using scraped data from Hokben that include most of the category and item that showed in Hokben Website. 

### Feature
In this app using CLI where the user could browse through the category and menu item. Then doing a transaction by choosing menu item and quantity. There is cart feature that show choosed item, quantity, subtotal and total pay then user could choose to checkout or back to menu. and then there is history where user could see the transaction that have been made. For user to exit the CLI program user could choose option 4.

## Flowchart of the APP
```mermaid
flowchart TD
str@{shape: sm-circ, label: start}
fetch@{label: Fetch menuCategories from menu.json}
mainS@{label: show mainMenuInterface}
categS@{label: Show categoryMenuInterface}
itemS@{label: show menuItemInterface}
cartS@{label: show cartInterface}
histS@{label: show historyInterface}
mCat@{label: input handling to process menuCategory}
mItem@{label: input handling to process menuItem}
mHist@{label: input handling to show next/prev history}
mCart@{label: Handling pembayaran}
addItem@{label: adding item to cart}
mainI@{shape: lean-r, label: Choose mainMenu 1-4}
categI@{shape: lean-r, label: Choose category}
itemI@{shape: lean-r, label: Choose menu item}
itemQuanI@{shape: lean-r, label: input item quantity}
cartI@{shape: lean-r, label: Choose bayar or back to mainMenu}
histI@{shape: lean-r, label: Choose next/prev or back to mainMenu}
cont@{shape: lean-r, label: Lanjut belanja}
m1@{shape: diamond, label: "input === 1"}
m2@{shape: diamond, label: "input === 2"}
m3@{shape: diamond, label: "input === 3"}
m4@{shape: diamond, label: "input === 4"}
categV@{shape: diamond, label: menuCategory === true}
itemV@{shape: diamond, label: menuItem === true}
quanV@{shape: diamond, label: quantity === true}
contV@{shape: diamond, label: Lanjut === true}
stp@{shape: framed-circle}


str--->fetch--->mainS--->mainI--->m1-- false -->m2-- false -->m3-- false -->m4-- true -->stp
m1-- true -->categS--->categI--->mCat--->categV-- true -->itemS--->itemI--->mItem--->itemV-- false -->itemS
itemV-- true -->itemQuanI--->quanV-- false -->itemS
quanV-- true -->addItem--->cont--->contV-- true -->itemS
m2-- true -->cartS--->cartI--->mCart--->mainS
m3-- true -->histS--->histI--->mHist--->mainS
m4-- false -->mainS
categV-- false -->mainS
contV-- false -->categS
```
Weekly 1 Task Revise : 
- Javascript 6 :add let into counter to prevent leaks into global scope
- Javascript 6 : fix the manual function to alter the goods array, because last time the manual func just return container without changging the goods array
- Weekly 1 : fix the category menu loop to remove the return statement
- Weekly 1 : add flowchart and program intro in readme.md into repo
- Weekly 1 : add explicit type check on add to cart and fetch function