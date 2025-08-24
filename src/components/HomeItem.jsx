import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { bagActions } from '../store/bagSlice';
import { IoMdAddCircleOutline, IoMdRemoveCircleOutline } from "react-icons/io";



function HomeItem({ item }) {

  const dispatch = useDispatch();
  const bag = useSelector(store => store.bag)

  function handleAddToBag() {
    dispatch(bagActions.addToBag(item.id))
  }

  function handleRemoveFromBag() {
    dispatch(bagActions.removeFromBag(item.id))
  }

  return (
    <div className="item-container">
      <img className="item-image" src={item.image} alt="item image" />
      <div className="rating">
        {item.rating.stars} ⭐ | {item.rating.count}
      </div>
      <div className="company-name">{item.company}</div>
      <div className="item-name">{item.item_name}</div>
      <div className="price">
        <span className="current-price">Rs {item.current_price}</span>
        <span className="original-price">Rs {item.original_price}</span>
        <span className="discount">({item.discount_percentage}% OFF)</span>
      </div>
      {/* <button className="btn-add-bag" onClick={handleClick}>Add to Bag</button> */}
      {bag.includes(item.id) ? (
        <button
          type="button"
          className="btn-add-bag btn btn-danger"
          onClick={handleRemoveFromBag}
        >
          <IoMdRemoveCircleOutline /> &nbsp; Remove from Bag
        </button>
      ) : (
        <button
          type="button"
          className="btn-add-bag btn btn-success"
          onClick={handleAddToBag}
        >
          <IoMdAddCircleOutline /> &nbsp; Add to Bag
        </button>
      )}
    </div>
  )
}

export default HomeItem
