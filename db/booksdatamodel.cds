
namespace db.books;

entity Books {
    key ID : UUID;
    Title : String(255);
    author : String(255);
    price : Decimal(10,2);
    publishedDate : DateTime;
    digitalcopy : Boolean;

}