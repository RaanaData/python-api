import React, { useEffect, useState } from "react";
import { addBottle } from "../../slices/bottleSlice";
import './BottleForm.scss';
import BottlesList from "../BottleTable/BottleTable";
import { fetchBalance } from "../../slices/balanceSlice";
import { useAppDispatch } from '../../store/hooks';

const AddNewBottle = () => {
    const dispatch = useAppDispatch();
    

    // TypeState
    const [types, setTypes] = useState([]);

    useEffect(() => {
        fetch("http://localhost:8000/bottletypes")
            .then((res) => res.json())
            .then((data) => setTypes(data))
            .catch((err) => console.log("Failed to catch types:", err))
    }, [])

    const [brand, setBrand] = useState('');
    const [type, setType] = useState('');
    const [deposit_value, setDeposit] = useState('');
    const [barcode, setBarcode] = useState('');
    const [error, setError] = useState('');


    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        const timestamp = new Date().toISOString();
        const user_id = localStorage.getItem('user_id');
        const newBottle = { user_id, brand, type: type.toLowerCase(), deposit_value: parseFloat(deposit_value), barcode, timestamp };
       
        try {
          await dispatch(addBottle(newBottle)).unwrap()
            dispatch(fetchBalance(user_id))
            setBrand('');
            setType('');
            setDeposit('');
            setBarcode('');
        } catch (err) {
            setError(String(err));
        }
      
    }

    return (
        <div className="bottle-form">
      <h2 className="bottle-form__title">Return a Bottle</h2>
      <form onSubmit={handleSubmit} className="bottle-form__form">
    
        <div className="bottle-form__field">
          <label className="bottle-form__label">Brand</label>
          <input
            className="bottle-form__input"
            type="text"
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            required
          />
        </div>

        <div className="bottle-form__field">
          <label className="bottle-form__label">Type</label>
          <select
            className="bottle-form__input"
            value={type}
            onChange={(e) => setType(e.target.value)}
            required
          >
            <option value="">Select type</option>
            {types.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div className="bottle-form__field">
          <label className="bottle-form__label">Deposit Value (€)</label>
          <input
            className="bottle-form__input"
            type="number"
            value={deposit_value}
            onChange={(e) => setDeposit(e.target.value)}
            required
            step="0.01"
          />
        </div>

        <div className="bottle-form__field">
          <label className="bottle-form__label">Barcode</label>
          <input
            className="bottle-form__input"
            type="text"
            value={barcode}
            onChange={(e) => setBarcode(e.target.value)}
            required
          />
        </div>

        <button className="bottle-form__button" type="submit">
          Submit
        </button>
          {error && <p className="bottle-form__error">{error}</p>}
    </form>
    <BottlesList></BottlesList>
    </div>
    )

}

export default AddNewBottle;