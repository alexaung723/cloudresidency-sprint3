import React, { Component } from 'react'

export default class TableClaims extends Component {

    constructor(props) {
        // console.log("Lost: ", props)
        super(props);
        this.getHeader = this.getHeader.bind(this)
        this.getRowsData = this.getRowsData.bind(this)
        this.getKeys = this.getKeys.bind(this)
    }

    getHeader = () => {
        var keys = this.getKeys();
        return keys.map((key, ind) => {
            return <th key={key}>{key.toUpperCase().split("_").join(" ")}</th>
        })
    }

    getRowsData = () => {
        var items = this.props.data;
        var keys = this.getKeys();

        return items.map((row, ind) => {
            return <tr key={ind}><RenderRow key={ind} data={row} keys={keys} /></tr>
        })

    }

    getKeys = () => {
        return Object.keys(this.props.data[0]);
    }

    render() {
        return (
            <div>
                <table>
                    <thead>
                        <tr>{this.getHeader()}</tr>
                    </thead>

                    <tbody>
                        {this.getRowsData()}
                    </tbody>

                </table>
            </div>
        );
    }
}

const RenderRow = (props) => {

    return props.keys.map((key, ind) => {
        return <td key={props.data[key]}>{props.data[key]}</td>
    })

}
