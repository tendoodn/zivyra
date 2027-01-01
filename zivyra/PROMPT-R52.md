# ZIVYRA · Prompt tiếp tục R52

Chỉ bắt đầu khi chủ dự án yêu cầu ở phiên sau. Kho https://github.com/tendoodn/zivyra, nhánh dev/zivyra-r01-foundation, thư mục zivyra/. Xác minh lịch sử từ mốc mã nguồn 8240635 và giữ các commit tài liệu tiếp theo.

## R51 · Quyết định dữ liệu có hiệu lực

Giữ nguyên mã nguồn và engine tại `8240635`, website R24, FREE ONLY. Quyết định này thay mọi hướng dẫn cũ về việc mang cả kho lên Cloud hoặc máy bàn.

- Giữ Ouranic 38,58 GB tại [GitHub nguồn · final-edition](https://github.com/Renhuai123/ziwei-doushu/releases/tag/final-edition). Chỉ lưu manifest, URL nguồn, kích thước và SHA-256 để đối chiếu. Không tải toàn bộ kho.
- Khi cần kiểm chứng trên máy bàn, chỉ tải từng shard đã duyệt. Kiểm kích thước và SHA-256 trước khi đọc. Dừng nếu sai. Đọc zstd theo luồng, không giải nén hàng loạt. Chỉ giữ kết quả kiểm chứng và thông tin đối chiếu, không lưu lại nội dung shard.
- Khách tra cứu bằng engine Zivyra hiện tại, không phụ thuộc GitHub. Không gọi nguồn khi khách tra cứu.
- **HOLD** quyền sử dụng từng trường nội dung bên ngoài, nhập liệu và công bố nội dung đó. Chưa duyệt shard cụ thể hay thực hiện kiểm chứng shard trong phiên này. Tiếp tục giữ các dị biệt trường phái chờ thẩm định. Chưa duyệt triển khai mới, merge main hay mở dịch vụ trả phí.

Đọc docs/MEMORY.md, HANDOFF.md, CHECKPOINT.md và SESSION-RECOVERY.md theo quyết định mới ở trên. Kiểm dung lượng trước khi làm. Ưu tiên biên tập ba sách bằng lời phổ thông, giữ tám mục và đối chiếu 12 vị trí trong qa/ra-soat.md của gói R51. Không tự mở quyền dữ liệu hay triển khai.
