/**
 * @author zhzy0077 [zhzy0077@hotmail.com]
 * @copyright Crown Copyright 2023
 * @license Apache-2.0
 */

import Operation from "../Operation.mjs";
import OperationError from "../errors/OperationError.mjs";
import jqInit from "jq-web";

/**
 * jq operation
 */
class Jq extends Operation {

    /**
     * Jq constructor
     */
    constructor() {
        super();

        this.name = "Jq";
        this.module = "Jq";
        this.description = "jq is a lightweight and flexible command-line JSON processor.";
        this.infoURL = "https://github.com/jqlang/jq";
        this.inputType = "JSON";
        this.outputType = "string";
        this.args = [
            {
                name: "Query",
                type: "string",
                value: ""
            },
            {
                name: "Raw",
                type: "boolean",
                value: false
            },
        ];
    }

    /**
     * @param {JSON} input
     * @param {Object[]} args
     * @returns {string}
     */
    async run(input, args) {
        const [query, raw] = args;
        let result;

        try {
            const jq = await jqInit;
            result = await jq.json(input, query);
        } catch (err) {
            throw new OperationError(`Invalid jq expression: ${err.message}`);
        }
        if (raw && typeof result === "string") {
            return result;
        } else {
            return JSON.stringify(result);
        }
    }

}

export default Jq;
