import Types "../types/contact";
import List "mo:core/List";
import Time "mo:core/Time";

module {
  public type Inquiry = Types.Inquiry;

  public func submit(
    inquiries : List.List<Inquiry>,
    nextId : { var val : Nat },
    name : Text,
    email : Text,
    phone : Text,
    service : Text,
    message : Text,
  ) : Nat {
    let id = nextId.val;
    nextId.val += 1;
    let inquiry : Inquiry = { id; name; email; phone; service; message; timestamp = Time.now() };
    inquiries.add(inquiry);
    id;
  };

  public func getAll(inquiries : List.List<Inquiry>) : [Inquiry] {
    inquiries.toArray();
  };
};
