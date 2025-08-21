import React, { Component } from "react";

type Props = {
    name: string;
};

class bai4Child extends Component<Props> {
    render() {
        return (
            <h2>Họ và tên bên component con: {this.props.name}</h2>
        );
    }
}

export default bai4Child;