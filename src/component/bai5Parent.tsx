import React, { Component } from "react";
import Bai5Child from "./bai5Child";

type Product = {
    id: number;
    name: string;
    price: number;
    quantity: number;
};

type State = {
    product: Product;
};

class Bai5Parent extends Component<{}, State> {
    constructor(props: {}) {
        super(props);
        this.state = {
            product: {
                id: 1,
                name: "Bưởi ba roi",
                price: 12000,
                quantity: 6
            }
        };
    }

    render() {
        return (
            <div>
                <Bai5Child product={this.state.product} />
            </div>
        );
    }
}

export default Bai5Parent;