# Bàn giao quyết định dữ liệu R51

## R51 · Quyết định dữ liệu có hiệu lực

Giữ nguyên mã nguồn và engine tại `8240635`, website R24, FREE ONLY. Quyết định này thay mọi hướng dẫn cũ về việc mang cả kho lên Cloud hoặc máy bàn.

- Giữ Ouranic 38,58 GB tại [GitHub nguồn · final-edition](https://github.com/Renhuai123/ziwei-doushu/releases/tag/final-edition). Chỉ lưu manifest, URL nguồn, kích thước và SHA-256 để đối chiếu. Không tải toàn bộ kho.
- Khi cần kiểm chứng trên máy bàn, chỉ tải từng shard đã duyệt. Kiểm kích thước và SHA-256 trước khi đọc. Dừng nếu sai. Đọc zstd theo luồng, không giải nén hàng loạt. Chỉ giữ kết quả kiểm chứng và thông tin đối chiếu, không lưu lại nội dung shard.
- Khách tra cứu bằng engine Zivyra hiện tại, không phụ thuộc GitHub. Không gọi nguồn khi khách tra cứu.
- **HOLD** quyền sử dụng từng trường nội dung bên ngoài, nhập liệu và công bố nội dung đó. Chưa duyệt shard cụ thể hay thực hiện kiểm chứng shard trong phiên này. Tiếp tục giữ các dị biệt trường phái chờ thẩm định. Chưa duyệt triển khai mới, merge main hay mở dịch vụ trả phí.

Chỉ cập nhật tài liệu. Không chạy R52, QA nặng, tải shard, triển khai hay thay giá. Kết quả 357/357 là của R51 trước đó.

[Bộ nhớ](docs/MEMORY.md) · [Mốc](CHECKPOINT.md) · [Tiếp tục](PROMPT-R52.md)
