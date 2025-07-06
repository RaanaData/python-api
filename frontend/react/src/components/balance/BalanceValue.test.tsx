import { render, screen, fireEvent } from '@testing-library/react';
import BalanceValue from "./BalanceValue";
import { Provider } from "react-redux";
import configureStore from 'redux-mock-store';
import { thunk } from 'redux-thunk';

const mockStore = configureStore([thunk]);

describe('BalanceValue', () => {
    it('render balance and post redeem action', async () => {
        const store = mockStore({
            balance: {
            list: 1.5,
            loading: false,
            error: null
            },
            bottles: {
            list: [],
            loading: false,
            error: null
            }
        })
        render(
            <Provider store={store}>
                <BalanceValue></BalanceValue>
            </Provider>
        );

          const redeemButton = screen.getByText('Redeem');
          fireEvent.click(redeemButton);
    })
})