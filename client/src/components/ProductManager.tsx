import React, { useState } from "react";

interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
}

export default function ProductManager() {
  const [products, setProducts] = useState<Product[]>([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  const handleAddProduct = () => {
    if (!name || !price || !description || !imageUrl) {
      alert("Điền đủ thông tin");
      return;
    }
    const newProduct: Product = {
      id: Date.now(),
      name,
      price: parseFloat(price),
      description,
      imageUrl,
    };
    setProducts([...products, newProduct]);
    setName("");
    setPrice("");
    setDescription("");
    setImageUrl("");
  };

  const handleDelete = (id: number) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow">
      <h2 className="text-xl font-bold mb-4">Quản lý sản phẩm</h2>

      <label className="block mb-1 font-medium text-gray-700">
        Tên sản phẩm <span className="text-red-500">*</span>
      </label>
      <input
        className="w-full p-2 mb-4 border border-gray-300 rounded"
        type="text"
        placeholder="Nhập tên sản phẩm"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <label className="block mb-1 font-medium text-gray-700">
        Giá <span className="text-red-500">*</span>
      </label>
      <input
        className="w-full p-2 mb-4 border border-gray-300 rounded"
        type="number"
        placeholder="Nhập giá sản phẩm"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <label className="block mb-1 font-medium text-gray-700">Mô tả</label>
      <textarea
        className="w-full p-2 mb-4 border border-gray-300 rounded"
        placeholder="Nhập mô tả sản phẩm"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <label className="block mb-1 font-medium text-gray-700">
        Ảnh sản phẩm <span className="text-red-500">*</span>
      </label>
      <div className="flex items-center gap-3 mb-4">
        {imageUrl && (
          <img
            src={imageUrl}
            alt="Preview"
            className="w-20 h-20 object-cover rounded border"
          />
        )}

        <label className="w-20 h-20 flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded cursor-pointer hover:bg-gray-50">
          <span className="text-2xl font-bold text-gray-400">+</span>
          <span className="text-xs text-gray-500">Upload</span>
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                const objectUrl = URL.createObjectURL(file);
                setImageUrl(objectUrl);
              }
            }}
          />
        </label>
      </div>

      <button
        onClick={handleAddProduct}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Thêm sản phẩm
      </button>

      <hr className="my-6" />

      <div className="flex flex-wrap gap-4">
        {products.map((product) => (
          <div
            key={product.id}
            className="w-44 border border-gray-200 p-3 rounded shadow-sm"
          >
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-full h-28 object-cover rounded"
            />
            <h4 className="text-lg font-semibold mt-2">{product.name}</h4>
            <p className="text-sm text-gray-700">{product.price} đ</p>
            <p className="text-xs text-gray-500">{product.description}</p>
            <div className="text-center mt-2">
              <button
                onClick={() => handleDelete(product.id)}
                className="text-red-500 hover:underline text-sm"
              >
                Xoá
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
