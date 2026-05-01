# Security Spec

## Data Invariants
1. Products can be read by anyone.
2. Products can only be created, updated, or deleted by an Admin.
3. Admins collection can only be read by admins.
4. Admins cannot be created or updated via client, only via server/console, to prevent privilege escalation.

## The Dirty Dozen Payloads
1. Create Product without being Admin: `setDoc` with random UID.
2. Update Product without being Admin: `updateDoc` with random UID.
3. Delete Product without being Admin: `deleteDoc` with random UID.
4. Create Product missing required fields: `nama`, `kategori`, `harga`, `gambar`, `stok`, `createdAt`.
5. Create Product with "Ghost Field": `isAdmin: true`.
6. Spoofer Attack: User email matches admin, but `email_verified` is false.
7. Denial of Wallet (Size constraint): Create product with `nama` > 200 chars.
8. Value Poisoning: Create product with `harga` as string instead of number.
9. Value Poisoning: Update product `harga` to string.
10. Temporal Integrity: Create product with `createdAt` not equal to `request.time`.
11. Privilege Escalation: Create an admin in `/admins/`.
12. Modify admin list: Update or delete existing `/admins/` document.

## The Test Runner
A test runner will verify all payloads.
