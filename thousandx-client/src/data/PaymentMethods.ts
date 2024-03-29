export interface PaymentMethods {
    [x: string]: any
    id : number,
    value0: string,
    value1: string,
    value2: string,
    value3: string,
    value4: string,
    value5: string
}

export const paymentMethodInfo: PaymentMethods[] = [
    {
        id : 1,
        value0: "Option 1",
        value1: "Payment option 1",
        value2: "",
        value3: "",
        value4: "",
        value5: ""
    },
    {
        id : 2,
        value0: "Option 2",
        value1: "Payment option 2",
        value2: "",
        value3: "",
        value4: "",
        value5: ""
    },
    {
        id : 3,
        value0: "Option 3",
        value1: "Payment option 3",
        value2: "",
        value3: "",
        value4: "",
        value5: ""
    }
]