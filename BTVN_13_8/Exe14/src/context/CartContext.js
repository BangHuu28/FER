// Bước 1: Import createContext, useState và useContext từ React
import React, { createContext, useState, useContext } from 'react';

// Bước 2: Dữ liệu mẫu dishes theo đúng đề bài yêu cầu
export const dishes = [
  {
    id: 0,
    name: "Uthappizza",
    image: "images/uthappizza.png",
    category: "mains",
    label: "Hot",
    price: "4.99",
    featured: true,
    description: "A unique combination of Indian Uthappam (pancake) and Italian pizza, topped with Cerignola olives, ripe vine cherry tomatoes, Vidalia onion, Guntur chillies and Buffalo Paneer."
  },
  {
    id: 1,
    name: "Zucchipakoda",
    image: "images/zucchipakoda.png",
    category: "appetizer",
    label: "",
    price: "1.99",
    featured: false,
    description: "Deep fried Zucchini coated with mildly spiced Chickpea flour batter accompanied with a sweet-tangy tamarind sauce"
  },
  {
    id: 2,
    name: "Vadonut",
    image: "images/vadonut.png",
    category: "appetizer",
    label: "New",
    price: "1.99",
    featured: false,
    description: "A quintessential ConFusion experience, is it a vada or is it a donut?"
  },
  {
    id: 3,
    name: "ElaiCheese Cake",
    image: "images/elaicheesecake.png",
    category: "dessert",
    label: "",
    price: "2.99",
    featured: false,
    description: "A delectable, semi-sweet New York Style Cheese Cake, with Graham cracker crust and spiced with Indian cardamoms"
  }
];

// Bước 3: Tạo CartContext
export const CartContext = createContext();

// Bước 4: Tạo CartProvider để quản lý state và các thao tác giỏ hàng
export const CartProvider = ({ children }) => {
  // State cartItems lưu mảng các mặt hàng trong giỏ { dish, quantity }
  const [cartItems, setCartItems] = useState([]);

  // Hàm thêm món ăn vào giỏ hàng
  const addToCart = (dish) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.dish.id === dish.id);
      if (existingItem) {
        // Nếu món đã có trong giỏ hàng, tăng số lượng thêm 1
        return prevItems.map((item) =>
          item.dish.id === dish.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      // Nếu món chưa có trong giỏ, thêm mới với quantity = 1
      return [...prevItems, { dish, quantity: 1 }];
    });
  };

  // Hàm xóa món ăn khỏi giỏ hàng theo id
  const removeFromCart = (dishId) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.dish.id !== dishId));
  };

  // Hàm làm rỗng giỏ hàng (Clear Cart)
  const clearCart = () => {
    setCartItems([]);
  };

  // Tính tổng số lượng sản phẩm (cart count) trong real-time
  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // Tính tổng giá trị tiền giỏ hàng (total value) trong real-time
  const totalValue = cartItems
    .reduce((sum, item) => sum + parseFloat(item.dish.price) * item.quantity, 0)
    .toFixed(2);

  return (
    // Cung cấp các giá trị cho toàn bộ ứng dụng
    <CartContext.Provider
      value={{
        dishes,
        cartItems,
        addToCart,
        removeFromCart,
        clearCart,
        totalCount,
        totalValue
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

// Bước 5: Custom hook useCart để dễ dàng truy cập giỏ hàng trong các component
export const useCart = () => {
  return useContext(CartContext);
};
