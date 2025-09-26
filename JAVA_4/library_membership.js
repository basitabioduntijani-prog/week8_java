const member = {
  name: "Alice",
  membershipType: "basic",  // or "premium"
  borrowedBooks: [],

  borrowBook(book) {
    this.borrowedBooks.push(book);
  },

  getBorrowedCount() {
    return this.borrowedBooks.length;
  },

  getMembershipInfo() {
    if (this.membershipType === "premium") {
      return `${this.name} is a Premium member. They can borrow up to 10 books at a time.`;
    } else if (this.membershipType === "basic") {
      return `${this.name} is a Basic member. They can borrow up to 3 books at a time.`;
    } else {
      return `${this.name} has an unknown membership type.`;
    }
  }
};

// Example usage:
member.borrowBook("1984 by George Orwell");
member.borrowBook("To Kill a Mockingbird");
console.log(member.getBorrowedCount());        // → 2
console.log(member.getMembershipInfo());
// → "Alice is a Basic member. They can borrow up to 3 books at a time."
