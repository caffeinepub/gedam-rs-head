import Text "mo:core/Text";
import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Nat "mo:core/Nat";

actor {
  type HeadshotConfig = {
    name : Text;
    version : Text;
    fileSizeKB : Nat;
    downloadCount : Nat;
    releaseDate : Text;
    downloadUrl : Text;
    description : Text;
  };

  func compareByName(a : HeadshotConfig, b : HeadshotConfig) : Order.Order {
    Text.compare(a.name, b.name);
  };

  let headshotFiles = Map.empty<Text, HeadshotConfig>();

  var initialized = false;

  public query ({ caller }) func getHeadshotConfig(id : Text) : async HeadshotConfig {
    switch (headshotFiles.get(id)) {
      case (?config) { config };
      case (null) { Runtime.trap("Headshot config not found") };
    };
  };

  public shared ({ caller }) func incrementDownloadCount(id : Text) : async () {
    switch (headshotFiles.get(id)) {
      case (?config) {
        let updatedConfig : HeadshotConfig = {
          name = config.name;
          version = config.version;
          fileSizeKB = config.fileSizeKB;
          downloadCount = config.downloadCount + 1 : Nat;
          releaseDate = config.releaseDate;
          downloadUrl = config.downloadUrl;
          description = config.description;
        };
        headshotFiles.add(id, updatedConfig);
      };
      case (null) { Runtime.trap("Headshot config not found") };
    };
  };

  public query ({ caller }) func getConfigsSortedBySize() : async [HeadshotConfig] {
    headshotFiles.values().toArray().sort(func(a, b) { Nat.compare(a.fileSizeKB, b.fileSizeKB) });
  };

  public query ({ caller }) func getConfigsSortedByDownloads() : async [HeadshotConfig] {
    headshotFiles.values().toArray().sort(func(a, b) { Nat.compare(b.downloadCount, a.downloadCount) });
  };

  public query ({ caller }) func getConfigsSortedByName() : async [HeadshotConfig] {
    headshotFiles.values().toArray().sort(compareByName);
  };

  system func preupgrade() {
    assert initialized;
  };

  system func postupgrade() {
    if (initialized) { return };
    let initialConfigs : [(Text, HeadshotConfig)] = [
      (
        "001",
        {
          name = "Ultra Aim Assist";
          version = "1.0.0";
          fileSizeKB = 210;
          downloadCount = 0;
          releaseDate = "2023-11-12";
          downloadUrl = "ipfs://bafy1234567890";
          description = "Enhanced headshot accuracy with ultra aim assist and optimized sensitivity settings.";
        },
      ),
      (
        "002",
        {
          name = "Clean Shot Config";
          version = "2.1.0";
          fileSizeKB = 185;
          downloadCount = 0;
          releaseDate = "2024-01-19";
          downloadUrl = "ipfs://bafy0987654321";
          description = "Balanced config for smooth gameplay and increased headshot precision.";
        },
      ),
      (
        "003",
        {
          name = "Rush Pro Player";
          version = "1.0.8";
          fileSizeKB = 150;
          downloadCount = 0;
          releaseDate = "2023-08-04";
          downloadUrl = "ipfs://bafy1122334455";
          description = "Perfect for aggressive rush players looking to maximize kill rate.";
        },
      ),
      (
        "004",
        {
          name = "Sniper Legends";
          version = "3.0.0";
          fileSizeKB = 230;
          downloadCount = 0;
          releaseDate = "2024-03-28";
          downloadUrl = "ipfs://bafy2233445566";
          description = "Long-range config file for sniper main players focused on headshots.";
        },
      ),
      (
        "005",
        {
          name = "Minimal Default Settings";
          version = "1.1.1";
          fileSizeKB = 95;
          downloadCount = 0;
          releaseDate = "2022-12-20";
          downloadUrl = "ipfs://bafy3344556677";
          description = "Simple default config for brand new users or factory resets.";
        },
      ),
    ];

    for ((id, config) in initialConfigs.values()) {
      headshotFiles.add(id, config);
    };
    initialized := true;
  };
};
