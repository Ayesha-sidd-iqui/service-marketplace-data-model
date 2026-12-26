
const Listing = require("./listingSchema");

// T01: Normal Input
const testNormalInput = async () => {
    try {
        const listing = new Listing({
            listing_id: "TEST-0001",
            provider: "Provider A",
            category: "Electronics",
            price: 1500,
            status: "open"
        });

        await listing.validate();

        console.log("T01 PASS: Normal input accepted");
    } catch (error) {
        console.log("T01 FAIL:", error.message);
    }
};

// T02: Missing or Empty Input
const testMissingInput = async () => {
    try {
        const listing = new Listing({
            listing_id: "TEST-0002",
            category: "Electronics",
            price: 1500,
            status: "open"
        });

        await listing.validate();

        console.log("T02 FAIL: Missing provider was accepted");
    } catch (error) {
        console.log("T02 PASS: Missing provider rejected");
        console.log(error.message);
    }
};

// T03: Constraint Violation
const testInvalidPrice = async () => {
    try {
        const listing = new Listing({
            listing_id: "TEST-0003",
            provider: "Provider A",
            category: "Electronics",
            price: -500,
            status: "open"
        });

        await listing.validate();

        console.log("T03 FAIL: Negative price was accepted");
    } catch (error) {
        console.log("T03 PASS: Negative price rejected");
        console.log(error.message);
    }
};

const runTests = async () => {
    await testNormalInput();
    await testMissingInput();
    await testInvalidPrice();
};

runTests();
