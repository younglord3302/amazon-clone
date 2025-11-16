import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useParams } from 'react-router-dom';
import api from '../services/api';

const OrderDetail = () => {
  const { userInfo } = useContext(AuthContext);
  const { id } = useParams();
  const [order, setOrder] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const config = {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        };
        const { data } = await api.get(`/orders/${id}`, config);
        setOrder(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    if (userInfo && id) {
      fetchOrder();
    }
  }, [userInfo, id]);

  if (loading) return <div className="text-center py-10">Loading...</div>;

  if (!order._id) return <div className="text-center py-10">Order not found</div>;

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Order #{order._id}</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Order Items */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-md p-4 mb-4">
            <h3 className="text-xl font-semibold mb-4">Items</h3>
            <div className="space-y-4">
              {order.orderItems.map((item) => (
                <div key={item._id} className="flex items-center">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded-md"
                  />
                  <div className="ml-4 flex-1">
                    <h4 className="font-semibold">{item.name}</h4>
                    <p className="text-gray-600">Qty: {item.qty}</p>
                    <p className="text-green-600 font-bold">${item.price * item.qty}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Order Details */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-4 mb-4">
            <h3 className="text-xl font-semibold mb-4">Shipping</h3>
            <p><strong>Name:</strong> {order.shippingAddress.fullName}</p>
            <p><strong>Address:</strong> {order.shippingAddress.address}</p>
            <p><strong>City:</strong> {order.shippingAddress.city}</p>
            <p><strong>Postal Code:</strong> {order.shippingAddress.postalCode}</p>
            <p><strong>Country:</strong> {order.shippingAddress.country}</p>
            {order.isDelivered ? (
              <p className="text-green-600 font-semibold mt-2">Delivered on {order.deliveredAt.substring(0, 10)}</p>
            ) : (
              <p className="text-red-600 font-semibold">Not Delivered</p>
            )}
          </div>

          <div className="bg-white rounded-lg shadow-md p-4 mb-4">
            <h3 className="text-xl font-semibold mb-4">Payment</h3>
            <p><strong>Method:</strong> {order.paymentMethod}</p>
            {order.isPaid ? (
              <p className="text-green-600 font-semibold mt-2">Paid on {order.paidAt.substring(0, 10)}</p>
            ) : (
              <p className="text-red-600 font-semibold">Not Paid</p>
            )}
          </div>

          <div className="bg-white rounded-lg shadow-md p-4">
            <h3 className="text-xl font-semibold mb-4">Order Summary</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <p>Items:</p>
                <p>${order.itemsPrice}</p>
              </div>
              <div className="flex justify-between">
                <p>Shipping:</p>
                <p>${order.shippingPrice}</p>
              </div>
              <div className="flex justify-between">
                <p>Tax:</p>
                <p>${order.taxPrice}</p>
              </div>
              <div className="flex justify-between font-bold text-lg border-t pt-2">
                <p>Total:</p>
                <p>${order.totalPrice}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;
