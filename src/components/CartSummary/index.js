import Popup from 'reactjs-popup'
import Payment from '../Payment'
import CartContext from '../../context/CartContext'

import './index.css'

const CartSummary = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList} = value
      let total = 0
      cartList.forEach(eachCartItem => {
        total += eachCartItem.price * eachCartItem.quantity
      })

      return (
        <>
          <div className='cart-summary-container'>
            <div className='order-total-value'>
              <h1 className='order-total-label'>
                Order Total:<span> RS {total}/- </span>
              </h1>
              <p className='total-items'>{cartList.length} Items in cart</p>
              <Popup
                modal
                trigger={
                  <button type='button' className='checkout-button d-sm-none'>
                    Checkout
                  </button>
                }
                position='top left'
              >
                {close => <Payment close={close} />}
              </Popup>
            </div>
          </div>
        </>
      )
    }}
  </CartContext.Consumer>
)

export default CartSummary
