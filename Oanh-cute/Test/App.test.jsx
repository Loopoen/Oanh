import "@testing-library/jest-dom";

beforEach(()=>{
    localStorage.clear()
    jest.clearAllMorcks()
})

global.fetch = jest.fn(()=>{
    Promise.resolve([
        {
            id:1,
            title:"cc",
            price:1000,
            category:"eletronics",
            image:""

        }
    ])
})