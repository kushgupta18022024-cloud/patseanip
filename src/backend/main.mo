import Types "types/contact";
import ContactMixin "mixins/contact-api";
import List "mo:core/List";

actor {
  let inquiries = List.empty<Types.Inquiry>();
  let nextId = { var val : Nat = 0 };
  include ContactMixin(inquiries, nextId);
};

