import { useState } from 'react';
import './CurrencyConverter.css';

// Фиктивные курсы (относительно USD)
const exchangeRates = {
    USD: 1,
    EUR: 0.93,
    RUB: 90,
    JPY: 150,
    GBP: 0.79,
    CNY: 7.2,
};

const currencies = Object.keys(exchangeRates);

export default function CurrencyConverter() {
    // Состояния
    const [amount, setAmount] = useState(1);
    const [fromCurrency, setFromCurrency] = useState('USD');
    const [toCurrency, setToCurrency] = useState('RUB');

    // Вычисление результата
    const convertedAmount = (amount * exchangeRates[toCurrency]) / exchangeRates[fromCurrency];

    // Обработка изменения суммы
    const handleAmountChange = (e) => {
        const value = parseFloat(e.target.value);
        setAmount(isNaN(value) ? 0 : value);
    };

    return (
        <div className="converter">
            <h1>Конвертер валют</h1>
            <div className="converter-hr"></div>
            <div className="input-group">
                <input
                    type="number"
                    value={amount}
                    onChange={handleAmountChange}
                    min="0"
                    step="0.01"
                />
                <select
                    value={fromCurrency}
                    onChange={(e) => setFromCurrency(e.target.value)}
                >
                    {currencies.map((currency) => (
                        <option key={currency} value={currency}>
                            {currency}
                        </option>
                    ))}
                </select>
            </div>

            <div className="equals">=</div>

            <div className="result-group">
                <span className="result">{convertedAmount.toFixed(2)}</span>
                <select
                    value={toCurrency}
                    onChange={(e) => setToCurrency(e.target.value)}
                >
                    {currencies.map((currency) => (
                        <option key={currency} value={currency}>
                            {currency}
                        </option>
                    ))}
                </select>
            </div>
        </div>
    );
}