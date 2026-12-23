import assert from "assert";
import it from "../assertionHandler.mjs";
import TestRegister from "../../lib/TestRegister.mjs";
import ToHex from "../../../src/core/operations/ToHex.mjs";

TestRegister.addApiTests([
    it("To Hex: highlights the right hex when there are no lines", () => {
        const pos = new ToHex().highlight([{start: 2, end: 4}], ["Space", 0]);
        assert.deepStrictEqual(pos, [{start: 6, end: 11}]);
    }),

    it("To Hex: highlights the right hex with 4 bytes per line", () => {
        const pos = new ToHex().highlight([{start: 5, end: 6}], ["Space", 4]);
        assert.deepStrictEqual(pos, [{start: 16, end: 18}]);
    }),

    it("To Hex: highlights the right input when there are no lines", () => {
        const pos = new ToHex().highlightReverse([{start: 6, end: 11}], ["Space", 0]);
        assert.deepStrictEqual(pos, [{start: 2, end: 4}]);
    }),

    it("To Hex: highlights the right input with 4 bytes per line", () => {
        const pos = new ToHex().highlightReverse([{start: 16, end: 18}], ["Space", 4]);
        assert.deepStrictEqual(pos, [{start: 5, end: 6}]);
    }),
]);
