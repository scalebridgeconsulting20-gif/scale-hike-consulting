import Array "mo:core/Array";
import Map "mo:core/Map";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";

actor {
  module ContactFormSubmission {
    public type T = {
      name : Text;
      phone : Text;
      email : Text;
      message : Text;
      serviceInterest : Text;
      timestamp : Int;
    };
  };

  let contactFormSubmissions = Map.empty<Principal, ContactFormSubmission.T>();

  public shared ({ caller }) func submitContactForm(name : Text, phone : Text, email : Text, message : Text, serviceInterest : Text) : async () {
    if (contactFormSubmissions.containsKey(caller)) { Runtime.trap("This user has already submitted a contact form") };
    let submission : ContactFormSubmission.T = {
      name;
      phone;
      email;
      message;
      serviceInterest;
      timestamp = Time.now();
    };
    contactFormSubmissions.add(caller, submission);
  };

  public query ({ caller }) func getAllContactFormSubmissions() : async [ContactFormSubmission.T] {
    contactFormSubmissions.toArray().map(func((_, submission)) { submission });
  };

  public query ({ caller }) func getSubmissionCount() : async Nat {
    contactFormSubmissions.size();
  };
};
