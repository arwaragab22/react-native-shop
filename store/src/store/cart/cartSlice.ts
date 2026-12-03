import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'


// Define a type for the slice state
export interface CartState {
    productid: string,
    quantity: number,
    size: string,
    color: string
}

// Define the initial state using that type
const initialState: CartState[] = [];

export const cartSlice = createSlice({
    name: 'cart',
    // `createSlice` will infer the state type from the `initialState` argument
    initialState,
    reducers: {
        addToCart: (state, action: PayloadAction<CartState>) => {
            const ExistingItem = state.find((item) =>
                item.productid == action.payload.productid &&
                item.size == action.payload.size &&
                item.color == action.payload.color
            )
            console.log(ExistingItem);
            if (ExistingItem) {
                ExistingItem.quantity = action.payload.quantity;

            }
            else {
                state.push(action.payload)
            }
        },
        increaseCartLine: (state, action: PayloadAction<CartState>) => {
            const amount = action.payload.quantity;
            if (!Number.isFinite(amount) || amount <= 0) return;
            const existing = state.find((item) => sameCartLine(item, action.payload));
            if (existing) {
                existing.quantity += amount;
                return;
            }
            state.push({
                productid: action.payload.productid,
                quantity: amount,
                size: action.payload.size,
                color: action.payload.color,
            });
        },
        setCart: (_state, action: PayloadAction<CartState[]>) => {
            return action.payload
        },
        removeFromCart: (state, action: PayloadAction<Pick<CartState, "productid" | "size" | "color">>) => {
            return state.filter((item) => !sameCartLine(item, action.payload))
        },
        removeCart: () => {
               return [];
   }
    }
})

function sameCartLine(
    item: Pick<CartState, "productid" | "size" | "color">,
    target: Pick<CartState, "productid" | "size" | "color">,
) {
    return item.productid == target.productid && item.size == target.size && item.color == target.color
}

// Action creators are generated for each case reducer function
export const { addToCart, increaseCartLine, setCart, removeFromCart, removeCart } = cartSlice.actions



export default cartSlice.reducer