export interface AddressData {
    [x: string]: any
    id : number,
    value0: string,
    value1: string,
    value2: string,
    value3: string,
    value4: string,
    value5: string
}

export const addressInfo: AddressData[] = [
    {
        id : 1,
        value0: "Option 1",
        value1: "",
        value2: "118/A",
        value3: "Sri Wimala MW",
        value4: "Panadura",
        value5: "Western"
    },
    {
        id : 2,
        value0: "Option 2",
        value1: "",
        value2: "No.253",
        value3: "Arawwala",
        value4: "Maharagama",
        value5: "Western"
    },
    {
        id : 3,
        value0: "Option 3",
        value1: "",
        value2: "120/B",
        value3: "Weeraman Rd",
        value4: "Panadura",
        value5: "Western"
    }
]