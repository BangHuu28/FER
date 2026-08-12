import React, { useState, useMemo } from "react";

// Dữ liệu đầu vào theo đề bài (đặt bên ngoài component)
const products = [
  { id: 1, name: "Laptop ASUS", inputPrice: 15000, outPrice: 18500, stock: 5 },
  { id: 2, name: "Chuột", inputPrice: 300, outPrice: 450, stock: 0 },
  { id: 3, name: "Bàn phím", inputPrice: 800, outPrice: 1200, stock: 10 },
  { id: 4, name: "Màn hình Dell", inputPrice: 3500, outPrice: 4200, stock: 2 }
];

function Content() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortOption, setSortOption] = useState("profit_desc");

  // Helper format tiền tệ
  const formatCurrency = (amount) => {
    return Number(amount).toLocaleString("vi-VN") + " đ";
  };

  // 1. Tìm sản phẩm có giá bán lớn nhất và nhỏ nhất (Đầu ra 2)
  const maxPriceProduct = useMemo(() => {
    return products.reduce((max, item) =>
      item.outPrice > max.outPrice ? item : max, products[0]
    );
  }, []);

  const minPriceProduct = useMemo(() => {
    return products.reduce((min, item) =>
      item.outPrice < min.outPrice ? item : min, products[0]
    );
  }, []);

  // 2. Lọc & Sắp xếp danh sách sản phẩm (Đầu ra 1 & 3)
  const processedProducts = useMemo(() => {
    let result = products.map((item) => ({
      ...item,
      profit: item.outPrice - item.inputPrice,
    }));

    // Tìm kiếm theo tên sản phẩm
    if (searchTerm.trim() !== "") {
      result = result.filter((item) =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Lọc theo trạng thái còn hàng / hết hàng
    if (statusFilter === "in_stock") {
      result = result.filter((item) => item.stock > 0);
    } else if (statusFilter === "out_of_stock") {
      result = result.filter((item) => item.stock === 0);
    }

    // Sắp xếp
    result.sort((a, b) => {
      if (sortOption === "price_desc") {
        return b.outPrice - a.outPrice; // Giá bán giảm dần
      } else if (sortOption === "price_asc") {
        return a.outPrice - b.outPrice; // Giá bán tăng dần
      } else if (sortOption === "id_asc") {
        return a.id - b.id; // Theo ID gốc
      }
      return 0;
    });

    return result;
  }, [searchTerm, statusFilter, sortOption]);

  return (
    <div style={{ maxWidth: "900px", margin: "20px auto", padding: "20px", fontFamily: "Arial, sans-serif" }}>
      {/* Tiêu đề */}
      <h2 style={{ textAlign: "center", color: "#0d6efd", marginBottom: "20px" }}>
        QUẢN LÝ BẢNG DỮ LIỆU SẢN PHẨM
      </h2>

      {/* Card Giá Bán Lớn Nhất & Nhỏ Nhất (Đầu ra 2) */}
      <div style={{ display: "flex", gap: "15px", marginBottom: "20px" }}>
        <div style={{ flex: 1, padding: "15px", border: "1px solid #198754", borderRadius: "8px", backgroundColor: "#f8fff9" }}>
          <h5 style={{ margin: "0 0 5px 0", color: "#198754" }}>Giá Bán Lớn Nhất (Max)</h5>
          <div style={{ fontSize: "20px", fontWeight: "bold", color: "#198754" }}>
            {formatCurrency(maxPriceProduct.outPrice)}
          </div>
          <div style={{ color: "#6c757d", marginTop: "5px" }}>
            Sản phẩm: <strong>{maxPriceProduct.name}</strong>
          </div>
        </div>

        <div style={{ flex: 1, padding: "15px", border: "1px solid #0d6efd", borderRadius: "8px", backgroundColor: "#f8faff" }}>
          <h5 style={{ margin: "0 0 5px 0", color: "#0d6efd" }}>Giá Bán Nhỏ Nhất (Min)</h5>
          <div style={{ fontSize: "20px", fontWeight: "bold", color: "#0d6efd" }}>
            {formatCurrency(minPriceProduct.outPrice)}
          </div>
          <div style={{ color: "#6c757d", marginTop: "5px" }}>
            Sản phẩm: <strong>{minPriceProduct.name}</strong>
          </div>
        </div>
      </div>

      {/* Thông tin công thức */}
      <div style={{ padding: "10px 15px", backgroundColor: "#cff4fc", border: "1px solid #b6effb", borderRadius: "6px", color: "#055160", marginBottom: "20px" }}>
        <strong>Công thức lợi nhuận:</strong> Lợi nhuận = Giá bán (outPrice) - Giá nhập (inputPrice)
      </div>

      {/* Bộ lọc & Sắp xếp (Đầu ra 3) */}
      <div style={{ padding: "15px", backgroundColor: "#f8f9fa", border: "1px solid #dee2e6", borderRadius: "8px", marginBottom: "20px" }}>
        <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
          <div style={{ flex: 1, minWidth: "200px" }}>
            <label style={{ fontWeight: "bold", display: "block", marginBottom: "5px" }}>Tìm kiếm tên sản phẩm</label>
            <input
              type="text"
              style={{ width: "100%", padding: "8px", borderRadius: "4px", border: "1px solid #ccc", boxSizing: "border-box" }}
              placeholder="Nhập tên sản phẩm..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div style={{ flex: 1, minWidth: "200px" }}>
            <label style={{ fontWeight: "bold", display: "block", marginBottom: "5px" }}>Lọc theo trạng thái</label>
            <select
              style={{ width: "100%", padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">Tất cả sản phẩm</option>
              <option value="in_stock">Còn hàng (stock &gt; 0)</option>
              <option value="out_of_stock">Hết hàng (stock = 0)</option>
            </select>
          </div>

          <div style={{ flex: 1, minWidth: "200px" }}>
            <label style={{ fontWeight: "bold", display: "block", marginBottom: "5px" }}>Sắp xếp danh sách</label>
            <select
              style={{ width: "100%", padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
            >
              <option value="price_desc">Giá bán giảm dần (Cao ➔ Thấp)</option>
              <option value="price_asc">Giá bán tăng dần (Thấp ➔ Cao)</option>
              <option value="id_asc">Mặc định (Theo ID)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Bảng dữ liệu sản phẩm (Đầu ra 1, 2, 3) */}
      <table style={{ width: "100%", borderCollapse: "collapse", border: "1px solid #dee2e6" }}>
        <thead>
          <tr style={{ backgroundColor: "#212529", color: "#fff" }}>
            <th style={{ padding: "10px", border: "1px solid #373b3e", textAlign: "left" }}>ID</th>
            <th style={{ padding: "10px", border: "1px solid #373b3e", textAlign: "left" }}>Tên Sản Phẩm</th>
            <th style={{ padding: "10px", border: "1px solid #373b3e", textAlign: "right" }}>Giá Nhập</th>
            <th style={{ padding: "10px", border: "1px solid #373b3e", textAlign: "right" }}>Giá Bán</th>
            <th style={{ padding: "10px", border: "1px solid #373b3e", textAlign: "right" }}>Lợi Nhuận</th>
            <th style={{ padding: "10px", border: "1px solid #373b3e", textAlign: "center" }}>Tồn Kho</th>
            <th style={{ padding: "10px", border: "1px solid #373b3e", textAlign: "center" }}>Trạng Thái</th>
          </tr>
        </thead>
        <tbody>
          {processedProducts.length > 0 ? (
            processedProducts.map((item) => {
              const isMax = item.id === maxPriceProduct.id;
              const isMin = item.id === minPriceProduct.id;

              return (
                <tr key={item.id} style={{ borderBottom: "1px solid #dee2e6" }}>
                  <td style={{ padding: "10px" }}><strong>#{item.id}</strong></td>
                  <td style={{ padding: "10px" }}>
                    {item.name}
                    {isMax && <span style={{ marginLeft: "8px", padding: "2px 6px", backgroundColor: "#198754", color: "#fff", borderRadius: "4px", fontSize: "12px" }}>MAX GIÁ</span>}
                    {isMin && <span style={{ marginLeft: "8px", padding: "2px 6px", backgroundColor: "#0dcaf0", color: "#000", borderRadius: "4px", fontSize: "12px" }}>MIN GIÁ</span>}
                  </td>
                  <td style={{ padding: "10px", textAlign: "right" }}>{formatCurrency(item.inputPrice)}</td>
                  <td style={{ padding: "10px", textAlign: "right", fontWeight: "bold" }}>{formatCurrency(item.outPrice)}</td>
                  <td style={{ padding: "10px", textAlign: "right", color: "#198754", fontWeight: "bold" }}>
                    +{formatCurrency(item.profit)}
                  </td>
                  <td style={{ padding: "10px", textAlign: "center" }}>{item.stock}</td>
                  <td style={{ padding: "10px", textAlign: "center" }}>
                    {item.stock > 0 ? (
                      <span style={{ padding: "4px 8px", backgroundColor: "#198754", color: "#fff", borderRadius: "4px", fontSize: "13px" }}>Còn hàng</span>
                    ) : (
                      <span style={{ padding: "4px 8px", backgroundColor: "#dc3545", color: "#fff", borderRadius: "4px", fontSize: "13px" }}>Hết hàng</span>
                    )}
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan="7" style={{ padding: "20px", textAlign: "center", color: "#6c757d" }}>
                Không tìm thấy sản phẩm nào!
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Footer số lượng */}
      <div style={{ marginTop: "10px", textAlign: "right", color: "#6c757d", fontSize: "14px" }}>
        Hiển thị <strong>{processedProducts.length}</strong> / <strong>{products.length}</strong> sản phẩm
      </div>
    </div>
  );
}

export default Content;
