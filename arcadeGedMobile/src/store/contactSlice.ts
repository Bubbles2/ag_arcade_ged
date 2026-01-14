import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Contact {
    id: string;
    name: string;
    email: string;
    phone: string;
}

interface ContactsState {
    list: Contact[];
}

const initialState: ContactsState = {
    list: [],
};

const contactSlice = createSlice({
    name: 'contacts',
    initialState,
    reducers: {
        addContact: (state, action: PayloadAction<Contact>) => {
            state.list.push(action.payload);
        },
        editContact: (state, action: PayloadAction<Contact>) => {
            const index = state.list.findIndex(c => c.id === action.payload.id);
            if (index !== -1) {
                state.list[index] = action.payload;
            }
        },
        deleteContact: (state, action: PayloadAction<string>) => {
            state.list = state.list.filter(c => c.id !== action.payload);
        }
    },
});

export const { addContact, editContact, deleteContact } = contactSlice.actions;
export default contactSlice.reducer;
