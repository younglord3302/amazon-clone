import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const AdminOrderList = () => {
  const { userInfo } = useContext(AuthContext);
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userInfo || !userInfo.isAdmin) {
      navigate('/');
      return;
    }

    const fetchOrders = async () => {
      try {
        const config = {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        };
        const { data } = await api.get('/orders', config);
        setOrders(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [userInfo, navigate]);

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Orders</h1>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white shadow-md rounded">
          <thead>
            <tr className="bg-gray-200">
              <th className="px-6 py-3 text-left">ID</th>
              <th className="px-6 py-3 text-left">USER</th>
              <th className="px-6 py-3 text-left">DATE</th>
              <th className="px-6 py-3 text-left">TOTAL</th>
              <th className="px-6 py-3 text-left">PAID</th>
              <th className="px-6 py-3 text-left">DELIVERED</th>
              <th className="px-6 py-3 text-center">ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order._id} className="border-b">
                <td className="px-6 py-4">{order._id}</td>
                <td className="px-6 py-4">{order.user.name}</td>
                <td className="px-6 py-4">{order.createdAt.substring(0, 10)}</td>
                <td className="px-6 py-4">${order.totalPrice}</td>
                <td className="px-6 py-4">
                  {order.isPaid ? (
                    <span className="text-green-600 font-bold">Paid</span>
                  ) : (
                    <span className="text-red-600">Not Paid</span>
                  )}
                </td>
                <td className="px-6 py-4">
                  {order.isDelivered ? (
                    <span className="text-green-600 font-bold">Delivered</span>
                  ) : (
                    <span className="text-red-600">Not Delivered</span>
                  )}
                </td>
                <td className="px-6 py-4 text-center">
                  <button
                    onClick={() => navigate(`/order/${order._id}`)}
                    className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                  >
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminOrderList;
