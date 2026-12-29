import { errorsList } from "../modules/errorsList";
import { isValidGTIN } from "../modules/isValidGTIN";

test.each([
    "722510035005",
    "194252056639",
    "05901234123457",
    "15901234123454",
    "95901234123450",
    "710882350628",
    "00614141453245",
    "078000053401",
    "00012345678905",
    "5901234123457",
    "000012341238",
    "0000012341238",
    "00000012341238",
])("isValidGTIN valid tests", (productCode) => {
    expect(isValidGTIN(productCode)).toBe(true);
    expect(isValidGTIN(productCode, "error")).toBe(true);
});
test.each([
    ["", errorsList.emptyString],
    ["6", errorsList.invalidStringLengthForGTIN],
    ["86", errorsList.invalidStringLengthForGTIN],
    ["84656", errorsList.invalidStringLengthForGTIN],
    ["846546", errorsList.invalidStringLengthForGTIN],
    ["84654855681", errorsList.invalidStringLengthForGTIN],
    ["846548556815868", errorsList.invalidStringLengthForGTIN],
    ["078000053404", errorsList.invalidCheckDigit],
    ["00614131453245", errorsList.invalidCheckDigit],
    ["792510035005", errorsList.invalidCheckDigit],
    ["710882350626", errorsList.invalidCheckDigit],
    ["01012345678905", errorsList.invalidCheckDigit],
    ["5901230123457", errorsList.invalidCheckDigit],
    // Both check digits are valid, but prefix 150 is unassigned.
    ["01501234123453", errorsList.invalidRegionPrefixForGTIN],
    ["31501234123454", errorsList.invalidRegionPrefixForGTIN],
    [5901234123457, errorsList.notString],
])("isValidGTIN invalid tests", (productCode, expectedError) => {
    expect(() => {
        //@ts-ignore
        isValidGTIN(productCode, "error");
    }).toThrowError(expectedError);
    //@ts-ignore
    expect(isValidGTIN(productCode)).toBe(false);
    //@ts-ignore
    expect(isValidGTIN(productCode, "boolean")).toBe(false);
});
