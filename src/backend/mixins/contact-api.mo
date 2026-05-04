import Types "../types/contact";
import ContactLib "../lib/contact";
import List "mo:core/List";

mixin (inquiries : List.List<Types.Inquiry>, nextId : { var val : Nat }) {

  public shared func submitInquiry(
    name : Text,
    email : Text,
    phone : Text,
    service : Text,
    message : Text,
  ) : async Types.SubmitResult {
    if (name == "" or email == "") {
      return #err("Name and email are required");
    };
    let id = ContactLib.submit(inquiries, nextId, name, email, phone, service, message);
    #ok(id);
  };

  public query func getInquiries() : async [Types.Inquiry] {
    ContactLib.getAll(inquiries);
  };

};
