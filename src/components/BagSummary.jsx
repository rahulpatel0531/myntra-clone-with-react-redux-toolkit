import React from 'react'
import { useSelector } from 'react-redux'

function BagSummary() {

    const bagItems = useSelector(store => store.bag)
    const items = useSelector(store => store.items)
    const finalItems = items.filter(item => bagItems.includes(item.id))


    const CONVENIENCE_FEES = 99;
    console.log('bagItems', bagItems)

    let totalItem = bagItems.length;
    let totalMRP = 0;
    let totalDiscount = 0;

    finalItems.forEach(bagItem => {
        totalMRP += bagItem.original_price;
        totalDiscount += bagItem.original_price - bagItem.current_price;
    });

    let finalPayment = totalMRP - totalDiscount + CONVENIENCE_FEES;

    // const summary = {
    //     totalItem: bagItems.length,
    //     totalMRP: bagItems.reduce((acc, curr) => acc + Number(curr.original_price), 0),
    //     totalDiscount: 0.4,
    //     finalPayment: 4
    // }

    return (
        <div className="bag-summary">
            <div className="bag-details-container">
                <div className="price-header">PRICE DETAILS ({totalItem} Items) </div>
                <div className="price-item">
                    <span className="price-item-tag">Total MRP</span>
                    <span className="price-item-value">₹{totalMRP}</span>
                </div>
                <div className="price-item">
                    <span className="price-item-tag">Discount on MRP</span>
                    <span className="price-item-value priceDetail-base-discount">-₹{totalDiscount}</span>
                </div>
                <div className="price-item">
                    <span className="price-item-tag">Convenience Fee</span>
                    <span className="price-item-value">₹99</span>
                </div>
                <hr />
                <div className="price-footer">
                    <span className="price-item-tag">Total Amount</span>
                    <span className="price-item-value">₹{finalPayment}</span>
                </div>
            </div>
            <button className="btn-place-order">
                <div className="css-xjhrni">PLACE ORDER</div>
            </button>
        </div>
    )
}

export default BagSummary
