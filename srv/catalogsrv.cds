    using { db.books.Books as mybook } from '../db/booksdatamodel';

    service BookSrv {

        entity Bookset as projection on mybook;

    }
