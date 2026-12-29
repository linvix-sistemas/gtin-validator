import { errorsList } from "./errorsList";
import prefixList from "./prefixList";

/**
 * @description Determines whether the GTIN's prefix region is valid.
 * @param productCode 8 or 12-14 digit GTIN including check digit
 * @param [returnBooleanOrThrowError] default = 'boolean'
 * @returns true if productCode has a valid region prefix.
 */

export function isValidPrefixOfGTIN(productCode: string, returnBooleanOrThrowError: "boolean" | "error" = "boolean") {
    // GTIN-12 has an implied leading zero. GTIN-14 starts with an indicator or a padding zero.
    let gtinPrefix = productCode.slice(0, 3);
    if (productCode.length === 12) {
        gtinPrefix = "0" + productCode.slice(0, 2);
    } else if (productCode.length === 14) {
        gtinPrefix = productCode.slice(1, 4);
    }
    let isValid = false;

    for (let i = 0; i < prefixList.length; i++) {
        const prefix = prefixList[i];

        const nIni = prefix.nIni;
        const nFim = prefix.nFim;

        if (gtinPrefix >= nIni && gtinPrefix <= nFim) {
            isValid = true;
        }
    }

    if (!isValid) {
        if (returnBooleanOrThrowError === "error") {
            throw new Error(errorsList.invalidRegionPrefixForGTIN);
        }
        return false;
    } else {
        return true;
    }
}
