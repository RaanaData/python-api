import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { fetchBalance, redeemBalance } from "../../slices/balanceSlice";
import './BalanceValue.scss';
import { useAppDispatch } from '../../store/hooks';

const BalanceValue = () => {
    const dispatch = useAppDispatch();
    const { list, loading, error } = useSelector((state) => state.balance);
    const [isRedeemed, setIsRedeemed] = useState(false);
    const [showMessage, setShowMessage] = useState(false)

    useEffect(() => {
        if (list > 0) {
            setIsRedeemed(false);
            setShowMessage(false);
        }
    }, [list]);

    useEffect(() => {
    if (showMessage) {
        const timer = setTimeout(() => {
            setShowMessage(false);
        }, 5000);
        return () => clearTimeout(timer);
    }
    }, [showMessage]);

   const setRedemption = () => {
        const user_id = localStorage.getItem('user_id');
        dispatch(redeemBalance(user_id)).then(() => {
            dispatch(fetchBalance(user_id));
            setIsRedeemed(true);
            setShowMessage(true)
        });
       

    }

    if (loading) return <p>Loading balance ...</p>;
    if (error) return <p>{error}</p>
    
    return (
        <div className="redeem-container">
            <h3>Refundable balance: {list.toFixed(2)} €</h3>
            <button disabled={isRedeemed || list <= 0} onClick={setRedemption}>Redeem</button>
             {showMessage && (
                <p className="green-msg">
                    Redemption was successful!
                </p>
            )}
        </div>
    )
}

export default BalanceValue;