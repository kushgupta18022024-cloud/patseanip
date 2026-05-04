module {
  public type Inquiry = {
    id : Nat;
    name : Text;
    email : Text;
    phone : Text;
    service : Text;
    message : Text;
    timestamp : Int;
  };

  public type SubmitResult = {
    #ok : Nat;
    #err : Text;
  };
};
