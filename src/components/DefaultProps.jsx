import { Component } from "react";
export default class DefaultProps extends Component{
    constructor(props){
        super(props)
    }
    static defaultProps={
        email:"Tharunkumar@gmail.com",
        gender:"M"
    }
    render(){
        console.log(this.props);
        return <div>{this.props.gender}</div>
    }
}