import { useEffect } from "react";
import { useSelector } from "react-redux";
import { fetchBottle } from "../../slices/bottleSlice";
import "./BottleTable.scss";
import BalanceValue from "../balance/BalanceValue";
import { useAppDispatch } from '../../store/hooks';

const BottlesList = () => {
    const dispatch = useAppDispatch();

    const { list: bottles, loading, error } = useSelector((state) => state.bottles);


    useEffect(() => {
        dispatch(fetchBottle())
    }, [dispatch])

    if (loading) <p>Loding Bottles ....</p>
    if (error) <p className="bottle-form__error">Oops something goes wrong, {error}</p>
    return (
            <div className="bottles-table">
            <h2 className="bottles-table__title">Returned Bottles</h2>
            <table className="bottles-table__table">
                <thead className="bottles-table__header">
                    <tr className="bottles-table__row">
                        <th className="bottles-table__cell">Brand</th>
                        <th className="bottles-table__cell">Type</th>
                        <th className="bottles-table__cell">Deposit</th>
                        <th className="bottles-table__cell">Timestamp</th>
                        <th className="bottles-table__cell">Barcode</th>
                    </tr>
                </thead>
                <tbody className="bottles-table__body">
                    {bottles.map((bottle: any) => (
                        <tr key={bottle.id} className="bottles-table__row">
                            <td className="bottles-table__cell">{bottle.brand}</td>
                            <td className="bottles-table__cell">{bottle.type}</td>
                            <td className="bottles-table__cell">{bottle.deposit_value}</td>
                            <td className="bottles-table__cell">{new Date(bottle.timestamp).toLocaleString()}</td>
                            <td className="bottles-table__cell">{bottle.barcode}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <div>
               <BalanceValue></BalanceValue>
            </div>
        </div>
    )
}

export default BottlesList;