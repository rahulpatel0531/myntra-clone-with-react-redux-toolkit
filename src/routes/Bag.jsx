import { useSelector } from "react-redux"
import BagItem from "../components/BagItem"
import BagSummary from "../components/BagSummary"


function Bag() {
    const bagItem = useSelector(store => store.bag)
    const items = useSelector(store => store.items)
    const finalItems = items.filter(item => bagItem.includes(item.id))
    console.log('finalItems', finalItems)

    return (
        <main>
            <div className="bag-page">
                <div className="bag-items-container">
                {
                    finalItems.map(item => <BagItem item={item} /> )
                }
                </div>
                <BagSummary />
            </div>
        </main>
    )
}

export default Bag
